import type { CollectionConfig } from 'payload'

export const FAQ: CollectionConfig = {
  slug: 'faq',
  labels: { singular: 'Pergunta', plural: 'Perguntas frequentes' },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'order', 'published'],
  },
  fields: [
    {
      name: 'question',
      label: 'Pergunta',
      type: 'text',
      required: true,
    },
    {
      name: 'answer',
      label: 'Resposta',
      type: 'textarea',
      required: true,
    },
    {
      name: 'order',
      label: 'Ordem',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'published',
      label: 'Publicado',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
