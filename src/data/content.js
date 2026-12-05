/**
 * CONTEÚDO DAS SEÇÕES — textos, listas, imagens e vídeos.
 * Edite aqui para mudar o que aparece no site. Caminhos de imagem/vídeo
 * apontam para a pasta /public (ex.: '/img/arquivo.webp').
 */

/** Links de navegação (cabeçalho, menu do celular e rodapé). */
export const NAV = [
  { texto: 'Início', href: '#inicio' },
  { texto: 'Categorias', href: '#categorias' },
  { texto: 'Variedade', href: '#variedade' },
  { texto: 'Quem Somos', href: '#quem-somos' },
  { texto: 'FAQ', href: '#faq' },
  { texto: 'Contato', href: '#contato' },
];

/** Palavras da esteira animada (ticker). A animação duplica a lista sozinha. */
export const TICKER = [
  'Sofás', 'Guarda-roupas', 'Racks', 'Camas', 'Fogões',
  'Geladeiras', 'Colchões', 'Panelas', 'Aparadores', 'Cooktops',
];

/** Carrossel do topo (hero). A 1ª imagem é o LCP (carrega primeiro). */
export const CARROSSEL = [
  { src: '/img/fachada-crediario-uniao-pajucara-natal.webp', w: 874, h: 672, alt: 'Fachada da loja Crediário União em Pajuçara, Natal' },
  { src: '/img/sofa-retratil-cinza.webp', w: 671, h: 869, alt: 'Sofá retrátil e mesa de centro na loja' },
  { src: '/img/moveis-para-sala-sofa.webp', w: 711, h: 553, alt: 'Sofá de canto azul na loja' },
  { src: '/img/moveis-para-quarto-guarda-roupas.webp', w: 550, h: 360, alt: 'Guarda-roupas expostos na loja' },
  { src: '/img/painel-com-rack-para-tv.webp', w: 720, h: 900, alt: 'Painel com rack para TV' },
  { src: '/img/eletrodomesticos-fogao.webp', w: 720, h: 900, alt: 'Fogão de 4 bocas com tampo de vidro' },
];

/** Categorias (grade). A classe controla o tamanho de cada card na grade. */
export const CATEGORIAS = [
  { classe: 'c-a', titulo: 'Móveis para quarto', texto: 'Guarda-roupas, camas e peças para um quarto organizado e aconchegante.', wa: 'quarto', img: { src: '/img/moveis-para-quarto-guarda-roupas.webp', w: 550, h: 360, alt: 'Guarda-roupas expostos na loja Crediário União em Natal' } },
  { classe: 'c-b', titulo: 'Móveis para sala', texto: 'Sofás e móveis para receber bem e descansar melhor.', wa: 'sala', img: { src: '/img/moveis-para-sala-sofa.webp', w: 711, h: 553, alt: 'Sofá de canto azul e mesa de centro no Crediário União' } },
  { classe: 'c-c', titulo: 'Móveis para cozinha', texto: 'Armários e mesas para o coração da casa.', wa: 'cozinha', img: { src: '/img/moveis-para-cozinha.webp', w: 720, h: 470, alt: 'Armários de cozinha e utensílios no Crediário União' } },
  { classe: 'c-d', titulo: 'Eletrodomésticos', texto: 'Geladeiras, fogões, máquinas de lavar e mais.', wa: 'eletro', img: { src: '/img/eletrodomesticos-fogao.webp', w: 720, h: 900, alt: 'Fogão de 4 bocas com tampo de vidro no Crediário União' } },
  { classe: 'c-e', titulo: 'Colchões', texto: 'Para noites mais confortáveis para toda a família.', wa: 'colchoes', img: { src: '/img/colchoes-cama-box.webp', w: 720, h: 430, alt: 'Cama box com colchão no Crediário União' } },
  { classe: 'c-f', titulo: 'Outros móveis e utilidades', texto: 'Itens que completam cada cantinho do seu lar.', wa: 'outros', img: { src: '/img/cadeiras-e-utilidades.webp', w: 720, h: 500, alt: 'Cadeiras e utilidades para casa na entrada do Crediário União' } },
];

/** "Passeio pela loja": duas esteiras de fotos (a animação duplica cada lista). */
export const PASSEIO = {
  laneEsquerda: [
    { src: '/img/equipe-na-fachada-crediario-uniao.webp', w: 676, h: 890, alt: 'Equipe na fachada da loja' },
    { src: '/img/sofa-e-painel-de-tv.webp', w: 701, h: 851, alt: 'Sofá e painel de TV' },
    { src: '/img/moveis-para-sala-sofa.webp', w: 711, h: 553, alt: 'Sofá de canto azul' },
    { src: '/img/painel-com-rack-para-tv.webp', w: 720, h: 900, alt: 'Painel com rack' },
    { src: '/img/sofa-retratil-cinza.webp', w: 671, h: 869, alt: 'Sofá retrátil' },
    { src: '/img/atendimento-na-loja.webp', w: 720, h: 760, alt: 'Atendimento da loja' },
  ],
  laneDireita: [
    { src: '/img/moveis-para-quarto-guarda-roupas.webp', w: 550, h: 360, alt: 'Guarda-roupas' },
    { src: '/img/moveis-para-cozinha.webp', w: 720, h: 470, alt: 'Armários de cozinha' },
    { src: '/img/eletrodomesticos-fogao.webp', w: 720, h: 900, alt: 'Fogão' },
    { src: '/img/colchoes-cama-box.webp', w: 720, h: 430, alt: 'Cama box com colchão' },
    { src: '/img/cadeiras-e-utilidades.webp', w: 720, h: 500, alt: 'Cadeiras e utilidades' },
    { src: '/img/fachada-crediario-uniao-pajucara-natal.webp', w: 874, h: 672, alt: 'Fachada da loja' },
  ],
};

/** Grupos da seção "Na loja" (variedade). Cada item vira botão de WhatsApp. */
export const VARIEDADE = [
  { grupo: 'Sala', itens: [
    { nome: 'Sofás', wa: 'i1' },
    { nome: 'Racks', wa: 'i2' },
    { nome: 'Painéis para TV', wa: 'i3' },
    { nome: 'Aparadores', wa: 'i4' },
    { nome: 'Mesas de centro', wa: 'i5' },
    { nome: 'Aparelhos de som', wa: 'i6' },
  ] },
  { grupo: 'Quarto', itens: [
    { nome: 'Guarda-roupas', wa: 'i7' },
    { nome: 'Camas', wa: 'i8' },
    { nome: 'Colchões', wa: 'i9' },
  ] },
  { grupo: 'Cozinha e jantar', itens: [
    { nome: 'Armários de cozinha', wa: 'i10' },
    { nome: 'Mesas e cadeiras', wa: 'i11' },
    { nome: 'Fogões', wa: 'i12' },
    { nome: 'Cooktops', wa: 'i13' },
    { nome: 'Panelas', wa: 'i14' },
    { nome: 'Potes', wa: 'i15' },
    { nome: 'Sanduicheiras', wa: 'i16' },
  ] },
  { grupo: 'Eletros', itens: [
    { nome: 'Geladeiras', wa: 'i17' },
    { nome: 'Máquinas de lavar', wa: 'i18' },
    { nome: 'Ventiladores', wa: 'i19' },
  ] },
];

/** Vídeos (seção @crediariouniao). Carregam só quando o visitante toca. */
export const VIDEOS = [
  { src: '/video/sofas.mp4', poster: '/video/sofas-capa.webp', titulo: 'Vídeo de sofás disponíveis na loja' },
  { src: '/video/loja.mp4', poster: '/video/loja-capa.webp', titulo: 'Vídeo de apresentação da loja' },
  { src: '/video/rack.mp4', poster: '/video/rack-capa.webp', titulo: 'Vídeo de um painel com rack para sala' },
  { src: '/video/fogao.mp4', poster: '/video/fogao-capa.webp', titulo: 'Vídeo de um fogão de 4 bocas' },
];

/**
 * FAQ — perguntas e respostas. A seção mostra em 2 colunas:
 * as 7 primeiras na coluna da esquerda, as seguintes na direita.
 */
export const FAQ = [
  { p: 'Quais produtos encontro no Crediário União?', r: 'Móveis para sala, quarto e cozinha, colchões, eletrodomésticos e utilidades para casa, como racks, aparadores, cooktops, som, panelas, potes e sanduicheiras. Pergunte pelo WhatsApp o que está disponível.' },
  { p: 'Quais são as formas de pagamento?', r: 'Pix, transferência, crediário próprio, cartão de crédito em até 10x sem juros e cartão de débito.' },
  { p: 'A loja trabalha com crediário próprio?', r: 'Sim. É o crediário da casa, feito direto com a loja.' },
  { p: 'Que documentos preciso para comprar no crediário?', r: 'Identidade, comprovante de residência fixa, 2 números para contato e o valor da entrada.' },
  { p: 'Precisa dar entrada?', r: 'Sim. Para comprar no crediário da casa é necessário dar entrada, e o valor depende do móvel escolhido.' },
  { p: 'Vocês consultam o CPF?', r: 'Sim, fazemos a consulta do CPF. Caso conste alguma pendência, analisamos para ver se é possível liberar.' },
  { p: 'Preciso ir até a loja para comprar no crediário?', r: 'Sim. Na primeira compra no crediário da casa é necessário ir até a loja para fazer o cadastro.' },
  { p: 'Posso parcelar no cartão?', r: 'Sim, no cartão de crédito em até 10x sem juros, conforme condições da loja.' },
  { p: 'A entrega é grátis?', r: 'Sim, a entrega é grátis conforme condições da loja. Consulte pelo WhatsApp se o seu endereço é atendido.' },
  { p: 'A montagem dos móveis é gratuita?', r: 'Sim, a montagem é grátis conforme condições da loja. Confirme os detalhes do produto escolhido com a equipe.' },
  { p: 'Como faço para solicitar o catálogo?', r: 'Toque em qualquer botão de WhatsApp deste site e peça o catálogo do ambiente ou produto que você procura.' },
  { p: 'Como posso consultar a disponibilidade de um produto?', r: 'Na seção “Na loja”, toque no item que você procura e pergunte à equipe pelo WhatsApp.' },
  { p: 'Onde fica a loja?', r: 'Na Av. Moema Tinoco da Cunha Lima, 3175, Pajuçara, Zona Norte de Natal – RN, CEP 59133-090.' },
  { p: 'Como faço para entrar em contato?', r: 'Pelo WhatsApp, pelo Instagram @crediariouniao ou visitando a loja no endereço acima.' },
];
