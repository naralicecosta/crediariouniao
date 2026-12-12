import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produto', plural: 'Produtos' },
  access: { read: () => true },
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
    },
    {
      name: 'category',
      label: 'Categoria',
      type: 'relationship',
      relationTo: 'categories',
    },
    {
      name: 'shortDescription',
      label: 'Descrição curta',
      type: 'text',
      admin: {
        description: 'Texto que aparece no card do produto (1-2 frases).',
      },
    },
    {
      name: 'longDescription',
      label: 'Descrição longa',
      type: 'textarea',
      admin: {
        description: 'Texto que aparece no modal de detalhes.',
      },
    },
    {
      name: 'specs',
      label: 'Especificações',
      type: 'array',
      admin: {
        description: 'Ex: Largura → 1,05 m',
      },
      fields: [
        { name: 'label', label: 'Nome', type: 'text', required: true },
        { name: 'value', label: 'Valor', type: 'text', required: true },
      ],
    },
    {
      name: 'featured',
      label: 'Mais procurado',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Aparece no filtro "Mais procurados".' },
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
