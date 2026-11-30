import { notFound, permanentRedirect } from 'next/navigation'
import { payload } from '@/lib/payload'

/**
 * Eski sitelerden gelen adresler: Yönlendirmeler tablosunda karşılığı varsa kalıcı yönlendirme yapılır,
 * yoksa 404 döner.
 */
export default async function Legacy({ params }: { params: Promise<{ legacy: string[] }> }) {
  const { legacy } = await params
  const path = '/' + legacy.map((s) => decodeURIComponent(s)).join('/')
  const p = await payload()
  const res = await p.find({ collection: 'redirects', where: { from: { in: [path, path.replace(/\/$/, '')] } }, limit: 1 })
  const r = res.docs[0]
  if (r && r.code === '301' && r.to) permanentRedirect(r.to)
  notFound()
}
