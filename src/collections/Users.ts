import type { CollectionConfig } from 'payload'
import { adminOnly } from '../access/editorial'
export const Users: CollectionConfig = {
  slug: 'users', admin: { useAsTitle: 'email', group: 'Administration' }, auth: true,
  access: { create: adminOnly, delete: adminOnly, read: ({req}) => (req.user as {role?:string}|null)?.role === 'admin' ? true : req.user ? {id:{equals:req.user.id}} : false, update: ({req}) => (req.user as {role?:string}|null)?.role === 'admin' ? true : req.user ? {id:{equals:req.user.id}} : false },
  fields: [{name:'role',type:'select',required:true,defaultValue:'reviewer',options:['admin','editor','reviewer'],access:{create:({req}) => (req.user as {role?:string}|null)?.role === 'admin',update:({req}) => (req.user as {role?:string}|null)?.role === 'admin'}}],
}
