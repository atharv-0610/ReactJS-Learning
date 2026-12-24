import { useEffect, useState } from 'react'

const sources = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
  'https://latest.currency-api.pages.dev/v1/currencies/usd.json',
]
const cacheKey = 'currency-converter-usd-v1'

function readTable(data) {
  if (data?.usd?.usd !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new Error('Invalid exchange-rate table')
  }
  const rates = Object.fromEntries(
    Object.entries(data.usd).filter(([, rate]) => Number.isFinite(rate) && rate > 0)
  )
  if (!rates.inr) throw new Error('Incomplete exchange-rate table')
  return { rates, date: data.date }
}

function readCache() {
  try {
    return readTable(JSON.parse(localStorage.getItem(cacheKey)))
  } catch {
    return null
  }
}

export default function useCurrencyInfo() {
  const [table, setTable] = useState(readCache)
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      for (const url of sources) {
        try {
          const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)])
          const response = await fetch(url, { signal })
          if (!response.ok) continue
          const data = await response.json()
          const latest = readTable(data)
          if (controller.signal.aborted) return
          setTable(latest)
          setStatus('ready')
          try {
            localStorage.setItem(cacheKey, JSON.stringify(data))
          } catch {
            // Rates still work for this session when browser storage is unavailable.
          }
          return
        } catch {
          if (controller.signal.aborted) return
        }
      }
      setStatus('error')
    }
    load()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setStatus('loading')
    setAttempt(previous => previous + 1)
  }
  return { table, status, retry }
}
