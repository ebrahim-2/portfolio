// Run with Node against the local production build only.
import { setTimeout as sleep } from 'node:timers/promises'
const origin = 'http://127.0.0.1:3387'
const paths = [
  '/',
  '/',
  '/',
  '/',
  '/',
  '/projects/mosaed',
  '/about',
  '/projects',
  '/uses',
  '/terminal-2026.webp',
]
async function sample(rate, seconds) {
  const start = performance.now()
  const times = []
  let errors = 0
  async function get(i) {
    const before = performance.now()
    try {
      const response = await fetch(origin + paths[i % paths.length], {
        redirect: 'error',
        signal: AbortSignal.timeout(3000),
      })
      const body = await response.arrayBuffer()
      if (!response.ok || !body.byteLength) throw Error('Unexpected response')
      times.push(performance.now() - before)
    } catch {
      errors++
    }
  }
  const jobs = []
  for (let i = 0; i < seconds * rate; i++) {
    await sleep(Math.max(0, start + (i * 1000) / rate - performance.now()))
    jobs.push(get(i))
  }
  await Promise.all(jobs)
  times.sort((a, b) => a - b)
  const percentile = (p) => Math.round(times[Math.floor(times.length * p)] ?? 0)
  console.log({
    rate,
    seconds,
    ok: times.length,
    errors,
    p50ms: percentile(0.5),
    p95ms: percentile(0.95),
    p99ms: percentile(0.99),
  })
  if (errors) process.exitCode = 1
}
await sample(10, 10)
await sample(100, 10)
