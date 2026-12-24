import { useId } from 'react'

export default function InputBox({
  label, amount, onAmountChange, onCurrencyChange, currencyOptions, selectCurrency, amountDisable,
}) {
  const id = useId()
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block text-sm text-slate-600">{label}</label>
        <input id={id} className="w-full bg-transparent py-1 text-xl"
          type={amountDisable ? 'text' : 'number'} step="any" min="0" placeholder={amountDisable ? '—' : 'Amount'}
          readOnly={amountDisable} value={amount} onChange={e => onAmountChange?.(e.target.value)} />
      </div>
      <select aria-label={label + ' currency'} className="rounded-lg bg-white border px-2 py-2"
        value={selectCurrency} onChange={e => onCurrencyChange(e.target.value)}>
        {currencyOptions.map(code => <option key={code} value={code}>{code.toUpperCase()}</option>)}
      </select>
    </div>
  )
}
