import { Phone } from './Mosaed'

export function MosaedTour() {
  return (
    <section className="tour" aria-label="Mosaed customer view">
      <div>
        <h2>Two shops, one balance</h2>
        <p>
          A customer owes 9,500 rials at one shop and 3,000 at another. Mosaed
          shows the combined 12,500 rials and lets them check each shop’s
          entries separately.
        </p>
        <small>
          Demo data{' '}
          <span lang="ar" dir="rtl">
            بيانات تجريبية
          </span>
        </small>
      </div>
      <div className="tour-image">
        <Phone screen="customer" priority />
      </div>
    </section>
  )
}
