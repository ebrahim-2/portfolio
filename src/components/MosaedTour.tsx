'use client'

import { useState } from 'react'
import { Phone } from './Mosaed'

const views = [
  {
    name: 'Seller',
    screen: 'home',
    heading: 'What’s still owed?',
    text: 'A seller needs a number they can check between customers. The home screen puts the outstanding balance first, with the latest sales and payments directly below it.',
  },
  {
    name: 'Customer',
    screen: 'customer',
    heading: 'Did my payment count?',
    text: 'Once a seller approves access, a customer can check their own entries. In this example, 9,500 rials at one shop and 3,000 at another add up to the 12,500 shown here.',
  },
  {
    name: 'Reports',
    screen: 'charts',
    heading: 'How much came back?',
    text: 'In this sample ledger, customers paid 4,000 of the 17,000 rials they owed. The collection chart shows that share at a glance and breaks down how they paid.',
  },
] as const

export function MosaedTour() {
  const [active, setActive] = useState(0)
  const view = views[active]
  return (
    <section className="tour" aria-label="Explore Mosaed">
      <div>
        <div role="group" aria-label="App screens" className="switcher">
          {views.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{view.heading}</h2>
          <p>{view.text}</p>
        </div>
        <small>
          Demo data{' '}
          <span lang="ar" dir="rtl">
            بيانات تجريبية
          </span>
        </small>
      </div>
      <div className="tour-image">
        <Phone key={view.screen} screen={view.screen} priority />
      </div>
    </section>
  )
}
