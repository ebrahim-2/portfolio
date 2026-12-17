import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Star } from 'lucide-react'

export const screens = {
  home: 'Seller dashboard showing outstanding balances and recent payments in Arabic',
  charts: 'Collection rates and a breakdown of outstanding balances',
  customer: 'A customer’s read-only view of balances at two shops',
}

export function Phone({
  screen,
  priority = false,
}: {
  screen: keyof typeof screens
  priority?: boolean
}) {
  return (
    <div className={`phone phone-${screen}`}>
      <div className="glass">
        <Image
          src={`/projects/mosaed/${screen}.webp`}
          width={760}
          height={1652}
          priority={priority}
          alt={screens[screen]}
        />
      </div>
    </div>
  )
}

export function MosaedFeature({ priority = false }: { priority?: boolean }) {
  return (
    <Link className="feature" href="/projects/mosaed">
      <div className="feature-copy">
        <span className="featured-label">
          <Star size={15} fill="currentColor" /> Featured project
        </span>
        <h2>
          <Image
            src="/projects/mosaed/mark.svg"
            alt=""
            width={58}
            height={48}
          />{' '}
          Mosaed
        </h2>
        <p>
          An offline-first ledger for people who sell on credit. Track sales,
          payments, and what’s still owed.
        </p>
        <span className="pill">
          View case study <ArrowUpRight />
        </span>
      </div>
      <div className="devices" aria-hidden="true">
        <Phone screen="charts" priority={priority} />
        <Phone screen="home" priority={priority} />
      </div>
    </Link>
  )
}
