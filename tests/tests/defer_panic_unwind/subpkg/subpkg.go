// Package subpkg holds a deferred function that recovers.
package subpkg

import "fmt"

// Handle recovers the panic of the function that defers it.
func Handle() {
	if r := recover(); r != nil {
		fmt.Println("handled", r)
	}
}
