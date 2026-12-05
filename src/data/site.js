/**
 * DADOS DA LOJA — edite só aqui.
 * Este arquivo é a fonte única de verdade: domínio, WhatsApp, endereço,
 * horários e textos principais. Mudou aqui, muda no site inteiro
 * (cabeçalho, rodapé, FAQ, contato e o JSON-LD do <head>).
 */

export const SITE = {
  /**
   * Domínio oficial, com https e SEM barra no final.
   * Trocar quando o domínio for definido. Também vale para o canonical,
   * Open Graph, sitemap.xml e robots.txt (tudo lê daqui).
   */
  url: 'https://SEU-DOMINIO.com.br',

  nome: 'Crediário União',
  // A marca é masculina: "o Crediário União".
  titulo: 'Móveis e Eletrodomésticos em Natal/RN | Crediário União',
  descricao:
    'Loja de móveis e eletrodomésticos em Natal/RN. Crediário próprio, 10x sem juros no cartão, entrega e montagem grátis (ver condições). WhatsApp.',
  // Imagem de compartilhamento (1200x630), dentro de /public.
  ogImagem: '/img/og-crediario-uniao.jpg',
  temaCor: '#033D1D',
  idioma: 'pt-BR',
};

/**
 * WHATSAPP
 * - numero: DDI + DDD, só dígitos (ex.: '5584999999999'). Vazio = usa o link oficial.
 * - linkOficial: link fixo da loja (mensagem padrão). Serve de fallback.
 * Quando "numero" estiver preenchido, cada botão abre uma mensagem própria
 * (ver src/data/whatsapp.js). Enquanto estiver vazio, todos usam o link oficial.
 */
export const WHATSAPP = {
  numero: '5584998420036',
  // Como o número aparece escrito nos pontos de contato (contato, rodapé).
  numeroExibicao: '(84) 99842-0036',
  linkOficial: 'https://wa.me/message/QMUXVLACPPN7P1',
};

/** Endereço da loja (confirmar antes de publicar). */
export const ENDERECO = {
  rua: 'Av. Moema Tinoco da Cunha Lima, 3175',
  bairro: 'Pajuçara',
  cidade: 'Natal',
  uf: 'RN',
  cep: '59133-090',
  // Texto pronto para links do Google Maps.
  buscaMaps: 'Av. Moema Tinoco da Cunha Lima, 3175, Pajuçara, Natal - RN, 59133-090',
};

/** Redes e contatos. */
export const REDES = {
  instagram: 'https://www.instagram.com/crediariouniao/',
  instagramUsuario: '@crediariouniao',
};

/**
 * Horário de funcionamento.
 * Cada faixa também vira openingHoursSpecification no JSON-LD.
 * dias: lista em inglês (schema.org): Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.
 */
export const HORARIOS = [
  { rotulo: 'Segunda a sexta', faixas: ['08:00–12:00', '14:00–17:20'], dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { rotulo: 'Sábado', faixas: ['08:00–12:00'], dias: ['Saturday'] },
  { rotulo: 'Domingo e feriados', faixas: ['Fechado'], dias: [] },
];

/** Formas de pagamento (texto livre, usado no FAQ). */
export const PAGAMENTO = 'Pix, transferência, crediário próprio, cartão de crédito em até 10x sem juros e cartão de débito.';
