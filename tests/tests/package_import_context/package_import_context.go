package main

import (
	"context"
	"errors"
	"time"
)

func run(ctx context.Context) {
	sctx, sctxCancel := context.WithCancel(ctx)
	defer sctxCancel()

	myCh := make(chan struct{})

	go func() {
		<-sctx.Done()
		myCh <- struct{}{}
	}()

	// Check that myCh is not readable yet
	select {
	case <-myCh:
		println("myCh should not be readable yet")
	default:
		println("myCh is not be readable yet")
	}

	// Cancel context which should trigger the goroutine
	sctxCancel()

	// Now myCh should become readable
	<-myCh

	println("read successfully")
}

func main() {
	ctx := context.Background()
	run(ctx)

	deadlineCtx, cancel := context.WithDeadline(ctx, time.Now().Add(time.Hour))
	defer cancel()
	deadline, ok := deadlineCtx.Deadline()
	println("deadline ok:", ok)
	println("deadline zero:", deadline.IsZero())

	// A deadline is an absolute lower bound, including fractional milliseconds.
	cause := errors.New("deadline cause")
	for range 8 {
		end := time.Now().Add(10*time.Millisecond + 250*time.Microsecond)
		child, stop := context.WithDeadlineCause(ctx, end, cause)
		<-child.Done()
		if time.Now().Before(end) || child.Err() != context.DeadlineExceeded || context.Cause(child) != cause {
			panic("deadline fired early or lost its cause")
		}
		stop()
	}
	println("deadline timing and cause: true")

	// Manual cancellation keeps its own cause and stops the pending timer.
	manual, stop := context.WithDeadlineCause(ctx, time.Now().Add(time.Hour), cause)
	stop()
	if manual.Err() != context.Canceled || context.Cause(manual) != context.Canceled {
		panic("manual cancellation used the deadline cause")
	}
	child, stop := context.WithDeadlineCause(manual, time.Now().Add(time.Hour), cause)
	defer stop()
	if child.Err() != context.Canceled || context.Cause(child) != context.Canceled {
		panic("canceled parent did not cancel its deadline child")
	}
	println("deadline cancellation: true")

	// A context held as any asserts back to the interface, for each kind of
	// context, and another value does not.
	for _, held := range []any{ctx, deadlineCtx, context.WithValue(ctx, key{}, 1), context.WithoutCancel(ctx)} {
		if got, ok := held.(context.Context); !ok || got.Err() != nil {
			panic("a context is not a context.Context")
		}
	}
	_, ok = any(cause).(context.Context)
	println("error is a context:", ok)

	describe()
	misuse()
	println("test finished")
}

type key struct{}
type name string

// wrapped is a context of another type around one of the package.
type wrapped struct{ context.Context }

type described interface{ String() string }

// describe prints how contexts were derived.
func describe() {
	ctx, cancel := context.WithCancelCause(context.Background())
	val := context.WithValue(ctx, key{}, "val")
	println(context.TODO().(described).String())
	println(val.(described).String())
	println(context.WithValue(ctx, name("k"), 5).(described).String())
	println(context.WithoutCancel(val).(described).String())
	child, stop := context.WithCancel(wrapped{val})
	defer stop()
	println(child.(described).String())

	// The cause is found through contexts of other types.
	cancel(errors.New("why"))
	println(child.Err().Error(), context.Cause(child).Error(), context.Cause(wrapped{val}).Error())
	println(child.Value(key{}).(string), context.WithoutCancel(child).Err() == nil)

	// A value in an interface can be asserted to a Context.
	asserted, ok := any(child).(context.Context)
	println(ok, asserted.Err() == context.Canceled)
	_, ok = any(wrapped{val}).(context.Context)
	_, not := any(key{}).(context.Context)
	println(ok, not)
	var timeout interface{ Timeout() bool }
	println(errors.As(context.DeadlineExceeded, &timeout) && timeout.Timeout())
}

// misuse prints the panics for arguments that no context can have.
func misuse() {
	try := func(f func()) {
		defer func() { println(recover().(string)) }()
		f()
	}
	try(func() { context.WithValue(context.Background(), nil, 1) })
	try(func() { context.WithValue(context.Background(), []int{}, 1) })
	try(func() { context.WithCancel(nil) })
}
