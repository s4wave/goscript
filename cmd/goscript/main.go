package main

import (
	"os"
	"runtime"

	"github.com/aperturerobotics/cli"
)

// version is set by goreleaser via ldflags
var version = "dev"

// startingHeapBytes is the size of the allocation that raises the heap size of
// the first garbage collection, as the Go compiler raises its own.
const startingHeapBytes = 128 << 20

func main() {
	// The collector runs when the heap has doubled, so a build, whose heap
	// starts near empty and mostly grows, would collect many times to free
	// little. These bytes count as live heap, but as nothing writes to them
	// they take address space and no memory.
	startingHeap := make([]byte, startingHeapBytes)

	app := newApp()
	err := app.Run(os.Args)
	runtime.KeepAlive(startingHeap)
	if err != nil {
		_, _ = os.Stderr.WriteString(err.Error() + "\n")
		os.Exit(1)
	}
}

func newApp() *cli.App {
	app := cli.NewApp()
	app.Version = version

	app.Authors = []*cli.Author{
		{Name: "Christian Stewart", Email: "christian@aperture.us"},
	}

	app.Usage = "GoScript compiles Go to Typescript."
	app.Commands = append(app.Commands, compileCommands()...)
	app.Commands = append(app.Commands, testCommands()...)

	return app
}
