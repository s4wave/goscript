# Channel Type Implementation in GoScript

## Overview
This document outlines the design and implementation of channel types in GoScript, with a special focus on channel direction and type assertions.

## Channel Types in Go
In Go, channels can have one of three directions:
- Bidirectional: `chan T`
- Send-only: `chan<- T`
- Receive-only: `<-chan T`

A key feature of Go's type system is that a bidirectional channel can be used where a send-only or receive-only channel is expected, but not vice versa.

## Channel Direction in TypeScript
In the GoScript runtime, channel directions are represented by the `direction` property in `ChannelTypeInfo`:
- Bidirectional: `'both'`
- Send-only: `'send'`
- Receive-only: `'receive'`

## ChannelRef
A conversion to a channel type with a direction keeps the channel itself, and an
interface holding it carries the converted type. A channel made with a
direction, or given one by runtime code such as `time.Ticker`, is a `ChannelRef`
of `gs/builtin/channel.ts`, which holds the channel and its `direction` and passes
every operation on to the channel. The Go type checker already rejects
operations against the direction, so `ChannelRef` does not check them.
`matchesChannelType` reads the direction for type assertions.

## Waiting
A channel has one queue of waiting receivers and one of waiting senders. Each is
served in the order of arrival, whether the goroutine waits in a plain receive,
a receive with `ok`, a send or a `select` statement.

A blocked `select` statement joins the queue of every case with one shared
`SelectWait`. The first case that can proceed claims the wait, which withdraws
the other cases from their channels in the same turn, so a losing case never
takes or gives a value. Closing a channel removes its waiters from the queues
and resumes them on a later task, and another case of the same `select`
statement may still claim the wait before then. Runtime code that waits on a
channel until something else happens, such as `context.AfterFunc`, passes its own
`SelectWait` to `selectReceive` and cancels it.

## Type Assertion Rules
When performing type assertions on channels, the following rules apply:
1. A bidirectional channel can be asserted to be a bidirectional, send-only, or receive-only channel of the same element type
2. A send-only channel can only be asserted to be a send-only channel of the same element type
3. A receive-only channel can only be asserted to be a receive-only channel of the same element type
4. The element type must match exactly for the assertion to succeed
