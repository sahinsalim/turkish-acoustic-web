import type { Partner } from '@/payload-types'
import { mediaUrl } from '@/lib/payload'

/** Sonsuz kayan iş ortağı şeridi. Saf CSS, JavaScript yok. */
export function Marquee({ partners }: { partners: Partner[] }) {
  if (!partners.length) return null
  const items = [...partners, ...partners]
  return (
    <div className="marquee" aria-label="İş ortaklarımız ve referanslarımız">
      <div className="marquee-track">
        {items.map((p, i) => {
          const logo = mediaUrl(p.logo, 'thumb')
          return (
            <span className="marquee-item" key={`${p.id}-${i}`} aria-hidden={i >= partners.length}>
              {logo ? <img src={logo} alt={p.name} loading="lazy" /> : (<><span className="dot">{p.name.slice(0, 1)}</span>{p.name}</>)}
            </span>
          )
        })}
      </div>
    </div>
  )
}
