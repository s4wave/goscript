package compiler

import (
	goversion "go/version"
	"io"
	"io/fs"
	"path"
	"strings"
	"sync"

	jsoniter "github.com/aperturerobotics/json-iterator-lite"
	"github.com/pkg/errors"
	gs "github.com/s4wave/goscript"
)

type overrideParityStatus string

const (
	overrideParityStatusReal     overrideParityStatus = "real"
	overrideParityStatusBlocked  overrideParityStatus = "blocked"
	overrideParityStatusDeferred overrideParityStatus = "deferred"
)

type overrideParityLedger struct {
	SchemaVersion int
	Strict        bool
	Symbols       map[string]overrideParityEntry
}

type overrideParityEntry struct {
	Status overrideParityStatus
	Reason string
	Since  string
}

type cachedOverrideParityLedger struct {
	ledger overrideParityLedger
	err    error
}

// embeddedOverrideParityCache caches parsed parity ledgers for the immutable
// embedded gs.GsOverrides filesystem, keyed by package directory. Callers only
// read ledger.Symbols.
var embeddedOverrideParityCache sync.Map

func newOverrideParityLedger() overrideParityLedger {
	return overrideParityLedger{
		Symbols: make(map[string]overrideParityEntry),
	}
}

func loadOverrideParityLedger(root overridePackageRoot) (overrideParityLedger, error) {
	if root.fsys == gs.GsOverrides {
		if cached, ok := embeddedOverrideParityCache.Load(root.dir); ok {
			entry := cached.(cachedOverrideParityLedger)
			return entry.ledger, entry.err
		}
		ledger, err := parseOverrideParityLedger(root)
		embeddedOverrideParityCache.Store(root.dir, cachedOverrideParityLedger{
			ledger: ledger,
			err:    err,
		})
		return ledger, err
	}
	return parseOverrideParityLedger(root)
}

func parseOverrideParityLedger(root overridePackageRoot) (overrideParityLedger, error) {
	parityPath := "parity.json"
	if root.dir != "" {
		if strings.HasPrefix(root.dir, "/") || strings.Contains(root.dir, "..") || strings.HasSuffix(root.dir, "/") {
			parityPath = path.Join(root.dir, "parity.json")
		} else {
			parityPath = root.dir + "/parity.json"
		}
	}
	data, err := fs.ReadFile(root.fsys, parityPath)
	if err != nil {
		if errors.Is(err, fs.ErrNotExist) {
			return overrideParityLedger{}, nil
		}
		return overrideParityLedger{}, err
	}
	var ledger overrideParityLedger
	iter := jsoniter.ParseBytes(data)
	for field := iter.ReadObject(); field != ""; field = iter.ReadObject() {
		switch field {
		case "schemaVersion":
			ledger.SchemaVersion = iter.ReadInt()
		case "strict":
			ledger.Strict = iter.ReadBool()
		case "symbols":
			if ledger.Symbols == nil {
				ledger.Symbols = make(map[string]overrideParityEntry)
			}
			for symbol := iter.ReadObject(); symbol != ""; symbol = iter.ReadObject() {
				entry := overrideParityEntry{}
				for entryField := iter.ReadObject(); entryField != ""; entryField = iter.ReadObject() {
					switch entryField {
					case "status":
						entry.Status = overrideParityStatus(iter.ReadString())
					case "reason":
						entry.Reason = iter.ReadString()
					case "since":
						entry.Since = iter.ReadString()
					default:
						iter.Skip()
					}
				}
				ledger.Symbols[symbol] = entry
			}
		default:
			iter.Skip()
		}
	}
	if iter.Error != nil && !errors.Is(iter.Error, io.EOF) {
		return overrideParityLedger{}, iter.Error
	}
	if ledger.SchemaVersion != 1 {
		return overrideParityLedger{}, errors.New("parity.json schemaVersion must be 1")
	}
	for symbol, entry := range ledger.Symbols {
		if symbol == "" {
			return overrideParityLedger{}, errors.New("parity.json symbol names must not be empty")
		}
		if !entry.Status.valid() {
			return overrideParityLedger{}, errors.New("parity.json contains an unknown status")
		}
		if entry.Status == overrideParityStatusBlocked && strings.TrimSpace(entry.Reason) == "" {
			return overrideParityLedger{}, errors.New("parity.json blocked symbols must include a reason")
		}
		if entry.Since != "" && entry.Status != overrideParityStatusReal {
			return overrideParityLedger{}, errors.New("parity.json since requires real status")
		}
		if entry.Since != "" && !goversion.IsValid(entry.Since) {
			return overrideParityLedger{}, errors.New("parity.json since must be a valid Go version")
		}
	}
	return ledger, nil
}

func (s overrideParityStatus) valid() bool {
	switch s {
	case overrideParityStatusReal,
		overrideParityStatusBlocked,
		overrideParityStatusDeferred:
		return true
	default:
		return false
	}
}

func (s overrideParityStatus) requiresExport() bool {
	return s == overrideParityStatusReal
}

func (s overrideParityStatus) forbidsExport() bool {
	return s == overrideParityStatusBlocked
}
