'use client'
import { useState } from 'react'

type Img = { url: string; thumb: string; alt: string }

export function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [i, setI] = useState(0)
  if (!images.length) {
    return <div className="gallery-main"><div className="placeholder-art">{title}<br />görselleri eklenecek</div></div>
  }
  const cur = images[i]
  return (
    <div>
      <div className="gallery-main"><img src={cur.url} alt={cur.alt || title} /></div>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.slice(0, 10).map((im, idx) => (
            <button key={im.url} type="button" aria-current={idx === i} onClick={() => setI(idx)} aria-label={`Görsel ${idx + 1}`}>
              <img src={im.thumb} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
