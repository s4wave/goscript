import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import {
  Background,
  DeadlineExceeded,
  WithTimeout,
} from '@goscript/context/index.js'
import { Mutex, NewCond, WaitGroup } from '@goscript/sync/index.js'
import { T } from '@goscript/testing/index.js'
import * as time from '@goscript/time/index.js'
import { Sleep, Test, Wait } from './index.js'

const start = 946684800000000000n
const run = (f: (t: T) => Promise<void>) => Test(new T('bubble'), f)

describe('testing/synctest', () => {
  it('keeps concurrent clocks and the ambient clock separate', async () => {
    const clocks = [5n, 86400n * time.Second + 1n].map((d) =>
      run(async () => {
        expect(time.Now().UnixNano()).toBe(start)
        await time.Sleep(d)
        expect(time.Now().UnixNano()).toBe(start + d)
      }),
    )
    expect($.currentBubble()).toBeUndefined()
    await Promise.all(clocks)
    expect($.currentBubble()).toBeUndefined()
  })

  it('runs queued goroutines to a durable wait before moving time', async () => {
    await run(async () => {
      const ch = $.makeChannel(0, 0)
      const events: number[] = []
      $.go(async () => {
        // This chain must drain before Wait returns.
        for (let n = 0; n < 20; n++) await Promise.resolve()
        events.push(1)
        await ch.send(2)
        events.push(3)
      })
      await Wait()
      expect(events).toEqual([1])
      events.push(await ch.receive())
      await Wait()
      expect(events).toEqual([1, 2, 3])
      expect(time.Now().UnixNano()).toBe(start)
    })
  })

  it('settles equal deadlines, cancellation, reset and stop', async () => {
    await run(async () => {
      const [ctx, cancel] = WithTimeout(Background(), 40n)
      let flag = 0
      const timer = time.AfterFunc(9n, () => {
        flag++
      })
      expect(timer.Reset(40n)).toBe(true)
      const skipped = time.AfterFunc(1n, () => {
        flag = 99
      })
      expect(skipped.Stop()).toBe(true)
      await Wait()
      expect(ctx!.Err()).toBeNull()
      expect(flag).toBe(0)
      await Sleep(40n)
      expect(ctx!.Err()).toBe(DeadlineExceeded)
      expect(flag).toBe(1)
      expect(time.Now().UnixNano()).toBe(start + 40n)
      expect(timer.Stop()).toBe(false)
      cancel!()
    })
  })

  it('tracks channel selects once, waits for callbacks, and wakes a Cond', async () => {
    await run(async () => {
      const lock = new Mutex()
      const cond = NewCond(lock)
      const group = new WaitGroup()
      let finished = false
      group.Go(async () => {
        await lock.Lock()
        await cond.Wait()
        lock.Unlock()
        finished = true
      })
      await Wait()
      expect(finished).toBe(false)
      time.AfterFunc(4n, async () => {
        await time.Sleep(2n)
        cond.Signal()
      })
      await group.Wait()
      expect(finished).toBe(true)
      expect(time.Now().UnixNano()).toBe(start + 6n)
      const ticker = time.NewTicker(9n)
      const result = await $.selectStatement([
        [time.After(10n)],
        [ticker.C],
        [null],
      ])
      expect(result.id).toBe(1)
      ticker.Stop()
      expect(time.Now().UnixNano()).toBe(start + 15n)
    })
  })

  it('keeps a ticker on its period after a late read', async () => {
    await run(async () => {
      const ticker = time.NewTicker(10n)
      await time.Sleep(25n)
      const first = await $.chanRecv(ticker.C)
      const second = await $.chanRecv(ticker.C)
      expect(first.UnixNano()).toBe(start + 10n)
      expect(second.UnixNano()).toBe(start + 30n)
      expect(time.Now().UnixNano()).toBe(start + 30n)
      ticker.Stop()
    })
  })

  it('does not advance through I/O or waits on a channel created outside', async () => {
    const external = $.makeChannel(0, 0)
    await run(async () => {
      let value = -1
      $.go(async () => {
        value = await external.receive()
      })
      const ready = new Promise<void>((resolve) => setTimeout(resolve, 10))
      void ready.then(() => external.send(7))
      await Wait()
      expect(value).toBe(7)
      expect(time.Now().UnixNano()).toBe(start)
    })
  })

  it('keeps cleanup and the test context in the bubble', async () => {
    const marks: bigint[] = []
    await run(async (t) => {
      const ctx = t.Context()
      t.Cleanup(async () => {
        expect(ctx!.Err()).not.toBeNull()
        await time.Sleep(2n)
        marks.push(time.Now().UnixNano())
      })
      await time.Sleep(14n)
    })
    expect(marks).toEqual([start + 16n])
  })

  it('reports failure after cleanup outside the clock and keeps skips local', async () => {
    const parent = new T('parent')
    await Test(parent, (t) => t.SkipNow())
    expect(parent.Skipped()).toBe(false)
    const order: string[] = []
    await expect(
      Test(parent, (t) => {
        t.Cleanup(() => {
          order.push('cleaned')
        })
        t.Fail()
        order.push('returning')
      }),
    ).rejects.toThrow(/test failed/)
    expect(parent.Failed()).toBe(true)
    expect(order).toEqual(['returning', 'cleaned'])
    expect($.currentBubble()).toBeUndefined()
  })

  it('wakes a Cond even when Unlock signals before returning', async () => {
    await run(async () => {
      const cond = NewCond({
        Lock() {},
        Unlock() {
          cond.Signal()
        },
      })
      await cond.Wait()
      expect(time.Now().UnixNano()).toBe(start)
    })
  })

  it('reports deadlock, a leaked sleeper, and out-of-bubble access', async () => {
    await expect(
      run(async () => {
        time.NewTicker(1n)
        await $.chanRecv(null)
      }),
    ).rejects.toThrow(/deadlock/)
    await expect(
      run(async () => {
        $.go(() => time.Sleep(10n))
        await Wait()
      }),
    ).rejects.toThrow(/deadlock/)
    let leaked: $.Channel<number> | null = null
    let timer: time.Timer | undefined
    await run(async () => {
      leaked = $.makeChannel(1, 0)
      timer = time.NewTimer(1n)
      await expect(run(async () => {})).rejects.toThrow(/inside a bubble/)
    })
    expect(() => $.closeChannel(leaked)).toThrow(/outside bubble/)
    expect(() => timer!.Stop()).toThrow(/outside bubble/)
    expect(() => Wait()).toThrow(/not in a bubble/)
  })
})
