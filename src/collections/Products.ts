import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produto', plural: 'Produtos' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'published', 'order'],
  },
  fields: [
    {
      name: 'name',
      label: 'Nome do produto',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      label: 'Foto do produto',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'category',
      label: 'Categoria',
      type: 'relationship',
      relationTo: 'categories',
    },
    {
      name: 'whatsappMessage',
      label: 'Mensagem do WhatsApp',
      type: 'text',
      admin: {
        description: 'Texto que vai no botão "Tenho interesse". Se vazio, usa o nome do produto.',
      },
    },
    {
      name: 'order',
      label: 'Ordem',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Menor número aparece primeiro.' },
    },
    {
      name: 'published',
      label: 'Publicado',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
