'use client'
import { useState } from 'react'
import { ArrowRight, RotateCcw, Wifi, WifiOff } from 'lucide-react'
const actions = [
  'Record a 12,000 YER sale',
  'Collect 4,000 YER',
  'Go offline',
  'Sell another 1,500 YER',
  'Reconnect and sync',
]
const entries = [
  ['Sale on credit', '+12,000'],
  ['Payment', '−4,000'],
  ['Offline sale', '+1,500'],
]
const notes = [
  'A customer takes goods home and agrees to pay later. Record the sale in the shop’s ledger.',
  'The customer pays part of the bill. Record the payment to update both balances.',
  'The connection drops just as the customer returns. Try switching the shop’s phone offline.',
  'The customer buys more on credit. The phone can save the sale locally.',
  'The seller sees the new balance. The customer still sees the last synced amount.',
  'Both balances now include the offline sale. The seller only had to record it once.',
]
export default function LedgerDemo() {
  const [step, set] = useState(0)
  const offline = step === 3 || step === 4
  const balance = ['0', '12,000', '8,000', '8,000', '9,500', '9,500'][step]
  return (
    <section id="demo" className="demo">
      <div>
        <h2>What if the shop goes offline?</h2>
        <p>
          Try Mosaed with a simulated sale. All amounts are in Yemeni rials.
        </p>
        <p aria-live="polite">{notes[step]}</p>
        <div className="demo-buttons">
          <button className="pill" onClick={() => set((step + 1) % 6)}>
            {actions[step] ?? 'Try again'}
            {step === 5 ? <RotateCcw /> : <ArrowRight />}
          </button>
          {step > 0 && step < 5 && (
            <button aria-label="Reset demo" onClick={() => set(0)}>
              <RotateCcw size={18} />
            </button>
          )}
        </div>
      </div>
      <div className="receipt">
        <div>
          <strong>Demo ledger</strong>
          <span>
            {offline ? <WifiOff /> : <Wifi />}
            {offline ? 'Offline' : 'Synced'}
          </span>
        </div>
        <div className="totals" aria-live="polite">
          <span>
            Seller sees<b key={step}>{balance}</b>
          </span>
          <span>
            Customer sees<b>{step === 4 ? '8,000' : balance}</b>
          </span>
        </div>
        {step === 0 && <p>No entries yet</p>}
        {entries
          .slice(0, step >= 4 ? 3 : Math.min(2, step))
          .map(([name, value], i) => (
            <div key={name}>
              {name}
              {i === 2 && offline ? ' (pending)' : ''}
              <strong>{value}</strong>
            </div>
          ))}
      </div>
    </section>
  )
}
