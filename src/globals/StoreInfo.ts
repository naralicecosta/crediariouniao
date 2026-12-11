import type { GlobalConfig } from 'payload'

export const StoreInfo: GlobalConfig = {
  slug: 'store-info',
  label: 'Dados da loja',
  fields: [
    {
      name: 'storeName',
      label: 'Nome da loja',
      type: 'text',
      defaultValue: 'Crediário União Móveis e Eletros',
    },
    {
      name: 'slogan',
      label: 'Slogan',
      type: 'text',
      defaultValue: 'Seu sonho mais perto de você!',
    },
    {
      name: 'whatsapp',
      label: 'WhatsApp (com DDD, só números)',
      type: 'text',
      defaultValue: '5584998420036',
    },
    {
      name: 'instagram',
      label: 'Instagram (sem @)',
      type: 'text',
      defaultValue: 'crediariouniao',
    },
    {
      name: 'phone',
      label: 'Telefone',
      type: 'text',
      defaultValue: '(84) 99842-0036',
    },
    {
      type: 'group',
      name: 'address',
      label: 'Endereço',
      fields: [
        { name: 'street', label: 'Logradouro', type: 'text', defaultValue: 'Av. Moema Tinoco da Cunha Lima, 3175' },
        { name: 'neighborhood', label: 'Bairro', type: 'text', defaultValue: 'Pajuçara' },
        { name: 'city', label: 'Cidade', type: 'text', defaultValue: 'Natal' },
        { name: 'state', label: 'UF', type: 'text', defaultValue: 'RN' },
        { name: 'zip', label: 'CEP', type: 'text', defaultValue: '59133-090' },
      ],
    },
    {
      name: 'hours',
      label: 'Horários',
      type: 'array',
      fields: [
        { name: 'days', label: 'Dias', type: 'text', required: true },
        { name: 'time', label: 'Horário', type: 'text', required: true },
      ],
      defaultValue: [
        { days: 'Segunda a sexta', time: '08:00–12:00 e 14:00–17:20' },
        { days: 'Sábado', time: '08:00–12:00' },
        { days: 'Domingo e feriados', time: 'Fechado' },
      ],
    },
    {
      name: 'paymentMethods',
      label: 'Formas de pagamento',
      type: 'array',
      fields: [
        { name: 'method', label: 'Forma', type: 'text', required: true },
      ],
      defaultValue: [
        { method: 'Pix' },
        { method: 'Transferência bancária' },
        { method: 'Crediário próprio' },
        { method: 'Cartão de crédito até 10x sem juros' },
        { method: 'Cartão de débito' },
      ],
    },
  ],
}
