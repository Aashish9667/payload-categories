import type { CollectionConfig } from 'payload'

export const Product: CollectionConfig = {
  slug: 'product',

  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'button2',
      type: 'text',
    },
    {
      name: 'button3',
      type: 'text',
    },

    /* 🔴 NEW FIELD */
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Clothes', value: 'clothes' },
        { label: 'Food', value: 'food' },
        { label: 'Fruit', value: 'fruit' },
      ],
    },
  ],
}
