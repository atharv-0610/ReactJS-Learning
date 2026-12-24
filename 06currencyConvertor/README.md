# Convert currencies as you type

*Custom React hook · Exchange-rate API · Browser storage*

The converter opens with **1 USD → INR**. Enter a decimal amount or select another currency to update the result immediately. **Swap currencies** reverses the pair and moves the converted value into the editable field.

## Run locally

With Node.js and npm installed, run these commands inside `06currencyConvertor`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## How one table supports many pairs

[useCurrencyInfo.js](./src/hooks/useCurrencyInfo.js) retrieves a dated table of rates relative to USD. [App.jsx](./src/App.jsx) divides the target rate by the source rate, then multiplies by the entered amount.

For example, **if** a sample table contains 80 INR and 0.8 EUR per USD, then 2.5 EUR converts to `2.5 × (80 / 0.8) = 250 INR`. Changing the amount or currency reuses the loaded table.

## What happens offline?

The hook tries jsDelivr first, then a backup host. It saves a successful response in browser storage when available and displays the rate date. If both requests fail, it can reuse that saved table. On a first visit with no saved rates, a cross-currency conversion needs a successful fetch. **Retry** starts another attempt.

**Try it.** Enter `2.5`, swap the currencies, then clear the From field. The result should clear too. Both amount fields and currency selectors are rendered by [InputBox](./src/components/inputBox.jsx).

---

[← Generate and copy a sample password](../05passwordGenerator/README.md)
