import type { Access } from 'payload'
const role = (user: unknown) => (user as { role?: string } | null)?.role
export const adminOnly: Access = ({ req }) => role(req.user) === 'admin'
export const editorOnly: Access = ({ req }) => ['admin','editor'].includes(role(req.user) || '')
export const staff: Access = ({ req }) => !!req.user
export const publishedRead: Access = ({ req }) => req.user ? true : { _status: { equals: 'published' } }
