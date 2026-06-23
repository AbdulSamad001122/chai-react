import { useEffect, useState } from "react"
import axios from "axios"

const API_URL =
  "https://latest.currency-api.pages.dev/v1/currencies/usd.json"

function App() {
  const [rates, setRates] = useState({})
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("pkr")
  const [result, setResult] = useState(0)

  useEffect(() => {
    fetchRates()
  }, [])

  async function fetchRates() {
    const res = await axios.get(API_URL)
    setRates(res.data.usd)
  }

  function convert(a = amount, f = from, t = to, r = rates) {
    if (!r[f] || !r[t]) return

    const usdValue = a / r[f]
    const converted = usdValue * r[t]

    setResult(converted)
  }

  function handleSwap() {
    const newFrom = to
    const newTo = from

    setFrom(newFrom)
    setTo(newTo)

    convert(amount, newFrom, newTo)
  }

  function handleAmountChange(e) {
    const val = e.target.value
    setAmount(val)
    convert(val, from, to)
  }

  function handleFromChange(e) {
    const val = e.target.value
    setFrom(val)
    convert(amount, val, to)
  }

  function handleToChange(e) {
    const val = e.target.value
    setTo(val)
    convert(amount, from, val)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-2xl shadow-lg space-y-5">

        <h1 className="text-2xl font-bold text-center">
          Currency Converter
        </h1>

        {/* Amount */}
        <input
          type="number"
          value={amount}
          onChange={handleAmountChange}
          className="w-full p-3 rounded-lg bg-gray-700 outline-none"
        />

        {/* From / Swap / To */}
        <div className="flex items-center gap-3">

          <select
            value={from}
            onChange={handleFromChange}
            className="flex-1 p-3 rounded-lg bg-gray-700"
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur} value={cur}>
                {cur.toUpperCase()}
              </option>
            ))}
          </select>

          <button
            onClick={handleSwap}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-lg"
          >
            ⇄
          </button>

          <select
            value={to}
            onChange={handleToChange}
            className="flex-1 p-3 rounded-lg bg-gray-700"
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur} value={cur}>
                {cur.toUpperCase()}
              </option>
            ))}
          </select>

        </div>

        {/* Result */}
        <div className="text-center bg-gray-700 p-4 rounded-xl">
          <p className="text-gray-300 text-sm">Converted Amount</p>
          <h2 className="text-3xl font-bold mt-1">
            {result.toFixed(2)}
          </h2>
        </div>

      </div>
    </div>
  )
}

export default App