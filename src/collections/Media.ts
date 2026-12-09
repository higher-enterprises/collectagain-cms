import type { CollectionConfig } from 'payload'
import { editorOnly } from '../access/editorial'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content' },
  access: {
    read: () => true,
    create: editorOnly, update: editorOnly, delete: editorOnly,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
