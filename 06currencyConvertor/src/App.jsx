import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

const format = new Intl.NumberFormat('en', { maximumSignificantDigits: 10, useGrouping: false })

export default function App() {
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const { table, status, retry } = useCurrencyInfo()
  const options = table ? Object.keys(table.rates).sort() : ['inr', 'usd']
  // Both rates use USD as their base, so their ratio converts directly between currencies.
  const rate = from === to ? 1 : table?.rates[to] / table?.rates[from]
  const result = amount !== '' && Number(amount) >= 0 ? Number(amount) * rate : NaN
  const converted = Number.isFinite(result) ? format.format(result) : ''

  function swap() {
    setFrom(to)
    setTo(from)
    if (converted !== '') setAmount(converted)
  }

  return (
    <main className="min-h-screen bg-slate-100 grid place-items-center p-4 text-slate-900">
      <section className="w-full max-w-md rounded-2xl bg-white shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-5">Currency converter</h1>
        <InputBox label="From" amount={amount} onAmountChange={setAmount}
          currencyOptions={options} selectCurrency={from} onCurrencyChange={setFrom} />
        <button type="button" onClick={swap}
          className="my-3 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          Swap currencies
        </button>
        <InputBox label="To" amount={converted} amountDisable
          currencyOptions={options} selectCurrency={to} onCurrencyChange={setTo} />
        <p className="mt-4 text-sm" role="status">
          {Number(amount) < 0 ? 'Enter a positive amount or zero.' :
            Number.isFinite(rate) && `1 ${from.toUpperCase()} = ${format.format(rate)} ${to.toUpperCase()}`}
        </p>
        <div className="mt-2 text-sm text-slate-600" aria-live="polite">
          {table && <p>Rates dated {table.date}</p>}
          {status === 'loading' && <p>Loading latest rates…</p>}
          {status === 'error' && <p>{table ? 'Using saved rates.' : 'Unable to load exchange rates.'}{' '}
            <button type="button" onClick={retry} className="text-blue-700 underline">Retry</button>
          </p>}
        </div>
      </section>
    </main>
  )
}
