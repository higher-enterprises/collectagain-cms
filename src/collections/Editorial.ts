import type { CollectionConfig, Field } from 'payload'
import { editorOnly, staff, publishedRead } from '../access/editorial'
const title: Field = { name: 'title', type: 'text', required: true }
const slug: Field = { name: 'slug', type: 'text', required: true, unique: true, index: true }
const description: Field = { name: 'description', type: 'textarea' }
const access = { read: staff, create: editorOnly, update: editorOnly, delete: editorOnly }
const reference = (name: string, relationTo: string, hasMany = false): Field => ({ name, type: 'relationship', relationTo, hasMany } as Field)
export const Categories: CollectionConfig = { slug: 'categories', admin: { group: 'Taxonomy', useAsTitle: 'title' }, access, fields: [title, slug, description] }
export const Eras: CollectionConfig = { slug: 'eras', admin: { group: 'Taxonomy', useAsTitle: 'title' }, access, fields: [title, slug, {name:'startYear',type:'number'}, {name:'endYear',type:'number'}, description] }
export const Authors: CollectionConfig = { slug: 'authors', admin: { group: 'Editorial', useAsTitle: 'name' }, access, fields: [{name:'name',type:'text',required:true},slug,{name:'bio',type:'textarea'}, {name:'portrait',type:'upload',relationTo:'media'}] }
export const EditorialSeries: CollectionConfig = { slug: 'editorial-series', admin: { group: 'Editorial', useAsTitle: 'title' }, access, fields: [title,slug,description,{name:'image',type:'upload',relationTo:'media'}] }
const contentFields: Field[] = [title,slug,{name:'excerpt',type:'textarea'}, {name:'body',type:'richText',required:true}, {name:'heroImage',type:'upload',relationTo:'media'}, {name:'publishedAt',type:'date'}, {name:'seoTitle',type:'text'}, {name:'seoDescription',type:'textarea'}]
export const Articles: CollectionConfig = { slug:'articles', admin:{group:'Editorial',useAsTitle:'title',defaultColumns:['title','_status','publishedAt','updatedAt']}, access:{...access,read:publishedRead}, versions:{drafts:true}, fields:[...contentFields,reference('author','authors'),reference('series','editorial-series'),reference('categories','categories',true),reference('eras','eras',true),{name:'catalogReferences',type:'array',fields:[{name:'catalogId',type:'text',required:true},{name:'label',type:'text'}]}] }
export const Pages: CollectionConfig = {slug:'pages',admin:{group:'Content',useAsTitle:'title'},access:{...access,read:publishedRead},versions:{drafts:true},fields:contentFields}
export const FeaturedContent: CollectionConfig = {slug:'featured-content',admin:{group:'Editorial',useAsTitle:'title'},access,fields:[title,reference('article','articles'),{name:'placement',type:'select',required:true,options:['hero','featured-news','beyond-the-collection']},{name:'position',type:'number',required:true,defaultValue:0},{name:'active',type:'checkbox',defaultValue:false},{name:'startsAt',type:'date'},{name:'endsAt',type:'date'}]}
