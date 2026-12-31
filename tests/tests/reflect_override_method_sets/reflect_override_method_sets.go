package main

import (
	"bytes"
	"embed"
	"encoding/json"
	"fmt"
	"io/fs"
	"math/big"
	"reflect"
	"strings"
	"time"
)

type payment struct {
	Amount *big.Int
}

func main() {
	// Reading just a field type must expose its pointer methods before any
	// explicit conversion of the underlying value to an interface.
	var row payment
	typ := reflect.TypeOf(row).Field(0).Type
	_, ptrMethod := typ.MethodByName("UnmarshalJSON")
	_, valueMethod := typ.Elem().MethodByName("UnmarshalJSON")
	fmt.Println("field methods", ptrMethod, valueMethod)
	if err := json.Unmarshal([]byte(`{"Amount":9007199254740993}`), &row); err != nil {
		fmt.Println("amount error", err)
	} else {
		fmt.Println("amount", row.Amount.String())
	}

	// The fs.FS parameter of fs.ReadFile, registered by hand, takes an
	// embed.FS.
	var readFS embed.FS
	fmt.Println("readfile param", reflect.TypeOf(readFS).Implements(reflect.TypeOf(fs.ReadFile).In(0)))

	// Struct types of override packages have the methods of their Go types.
	format, ok := reflect.TypeOf(time.Time{}).MethodByName("Format")
	fmt.Println("time Format", ok, format.Type.NumIn(), format.Type.Out(0).Kind())
	fmt.Println("time pointer methods", reflect.TypeOf(&time.Time{}).NumMethod())
	var efs embed.FS
	fsType := reflect.TypeOf((*fs.FS)(nil)).Elem()
	fmt.Println("embed FS", reflect.TypeOf(efs).Implements(fsType), reflect.TypeOf(&efs).Implements(fsType))

	// Pointers to override struct types, reached only by reflection, have
	// the methods of their Go types.
	for _, v := range []reflect.Value{reflect.ValueOf((*strings.Builder)(nil)), reflect.ValueOf((*bytes.Buffer)(nil)), reflect.ValueOf((*strings.Reader)(nil))} {
		_, ok := v.Type().MethodByName("Len")
		fmt.Println("methods", v.Type(), v.Type().NumMethod() > 0, ok)
	}
}
