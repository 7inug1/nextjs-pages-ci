import { describe, it, expect, vi } from 'vitest'
import { measure } from '../lib/measure'

// server-only는 서버 컴포넌트 빌드 밖에서 불리면 일부러 에러를 던진다.
// Vitest는 그 빌드 조건을 켜지 않아서, 테스트에서는 빈 모듈로 바꿔 끼운다.
vi.mock('server-only', () => ({}))

describe('measure', () => {
  it('원래의 반환값을 유지한다', async() => {
    const result = await measure('test', async () => {
      await new Promise(resolve => setTimeout(resolve, 100))
      return 'success'
    })
    expect(result).toBe('success')
  })

  it('이름표와 걸린 시간을 로그로 남긴다', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})

    await measure('slow', () => new Promise(resolve => setTimeout(resolve, 100)))

    const line = log.mock.calls.map((c) => String(c[0])).find((l) => l.startsWith('[slow]')) ?? '' // 예: "[slow] 101.23ms" (다른 로그가 먼저 찍혀도 찾음)
    expect(line).toContain('[slow]')
    expect(Number(line.match(/([\d.]+)ms/)?.[1])).toBeGreaterThanOrEqual(95)
    log.mockRestore()
  })

  it('작업이 실패해도 시간을 남기고 에러는 그대로 던진다', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})

    await expect(measure('fail', async () => { throw new Error('boom') })).rejects.toThrow('boom')
    expect(log.mock.calls.some((c) => String(c[0]).startsWith('[fail]'))).toBe(true)
    log.mockRestore()
  })
})
