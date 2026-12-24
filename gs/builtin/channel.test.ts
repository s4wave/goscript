import { describe, expect, it } from 'vitest'

import { makeChannel, selectStatement, SelectWait } from './channel.js'

describe('channel wait queues', () => {
  it('serves every kind of receiver in the order they arrived', async () => {
    const channel = makeChannel(0, 0)
    const got: string[] = []
    const waiters = [
      channel.receiveWithOk().then((r) => got.push('ok ' + r.value)),
      channel.receive().then((v) => got.push('plain ' + v)),
      selectStatement<number>([
        {
          id: 0,
          isSend: false,
          channel,
          onSelected: async (r) => got.push('select ' + r.value),
        },
      ]),
      channel.receive().then((v) => got.push('plain ' + v)),
    ]
    for (let i = 1; i <= waiters.length; i++) await channel.send(i)
    await Promise.all(waiters)
    expect(got.sort()).toEqual(['ok 1', 'plain 2', 'plain 4', 'select 3'])
  })

  it('serves senders in order, also through a full buffer', async () => {
    const channel = makeChannel(1, 0)
    const sends = [
      channel.send(1),
      channel.send(2),
      selectStatement([{ id: 0, isSend: true, channel, value: 3 }]),
      channel.send(4),
    ]
    const got: number[] = []
    for (let i = 0; i < sends.length; i++) got.push(await channel.receive())
    await Promise.all(sends)
    expect(got).toEqual([1, 2, 3, 4])
  })

  it('skips the cases of a wait that another channel ended', async () => {
    const first = makeChannel(0, 0)
    const second = makeChannel(0, 0)
    const selected = selectStatement<number, number>([
      { id: 0, isSend: false, channel: first, onSelected: async () => 0 },
      { id: 1, isSend: false, channel: second, onSelected: async () => 1 },
    ])
    const next = first.receive()
    await second.send(5)
    await first.send(6)
    expect(await selected).toEqual([true, 1])
    expect(await next).toBe(6)
  })

  it('lets a ready case win against a close that has not resumed yet', async () => {
    const closing = makeChannel(0, 0)
    const ready = makeChannel(0, 0)
    const selected = selectStatement<number, number>([
      { id: 0, isSend: false, channel: closing, onSelected: async () => 0 },
      { id: 1, isSend: false, channel: ready, onSelected: async () => 1 },
    ])
    closing.close()
    await ready.send(5)
    expect(await selected).toEqual([true, 1])
  })

  it('rejects waiting sends when the channel closes', async () => {
    const channel = makeChannel(0, 0)
    const sends = [
      channel.send(1),
      selectStatement([{ id: 0, isSend: true, channel, value: 2 }]),
    ]
    channel.close()
    for (const send of sends) {
      await expect(send).rejects.toThrow('send on closed channel')
    }
  })

  it('takes no value for a canceled wait', async () => {
    const channel = makeChannel(1, 0)
    let claims = 0
    const canceled = new SelectWait(() => claims++)
    void channel.selectReceive(0, canceled)
    canceled.cancel()
    await channel.send(1)
    void channel.selectReceive(0, canceled)
    expect(channel.len()).toBe(1)

    const wait = new SelectWait(() => claims++)
    expect(await channel.selectReceive(3, wait)).toEqual({
      value: 1,
      ok: true,
      id: 3,
    })
    expect(claims).toBe(1)
    expect(wait.claim()).toBe(false)
  })
})
