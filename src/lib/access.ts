import type { Access } from 'payload'

export const anyone: Access = () => true
export const loggedIn: Access = ({ req }) => Boolean(req.user)
/** Yayınlanmış içerik herkese, taslaklar sadece panel kullanıcılarına. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}
