import { getPayload } from 'payload'
import config from '@payload-config'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const CATEGORIES = [
  { name: 'Cozinha', order: 1 },
  { name: 'Sala', order: 2 },
  { name: 'Quarto', order: 3 },
]

const PRODUCTS = [
  { name: 'Armário de cozinha branco', cat: 'Cozinha', desc: 'Kit de cozinha branco, com portas e amplo espaço para organizar tudo.', order: 1, top: false },
  { name: 'Armário de cozinha ripado', cat: 'Cozinha', desc: 'Acabamento ripado moderno, com nichos e muito espaço de armazenamento.', order: 2, top: false },
  { name: 'Cozinha modulada completa', cat: 'Cozinha', desc: 'Cozinha modulada completa, com portas de vidro e puxadores dourados.', order: 3, top: true },
  { name: 'Armário de cozinha Silva', cat: 'Cozinha', desc: 'Armário amplo com adega e nichos para deixar tudo à mão.', order: 4, top: false },
  { name: 'Armário de cozinha com micro-ondas', cat: 'Cozinha', desc: 'Com nicho para o micro-ondas e bastante espaço para organizar.', order: 5, top: false },
  { name: 'Cozinha completa branco e preto', cat: 'Cozinha', desc: 'Cozinha completa em branco e preto, com portas de vidro e puxadores.', order: 6, top: true },
  { name: 'Cozinha modulada grafite', cat: 'Cozinha', desc: 'Tom grafite moderno, com espaço planejado para a geladeira.', order: 7, top: false },
  { name: 'Armário de cozinha com adega', cat: 'Cozinha', desc: 'Com adega e prateleiras, prático para o dia a dia da cozinha.', order: 8, top: false },
  { name: 'Home para TV com rack', cat: 'Sala', desc: 'Painel e rack com rodízios, prático para montar a sala da TV.', order: 9, top: true },
  { name: 'Home theater com painel ripado', cat: 'Sala', desc: 'Painel ripado com nichos para a TV ficar em destaque.', order: 10, top: false },
  { name: 'Painel suspenso para TV', cat: 'Sala', desc: 'Painel suspenso com bancada, visual leve e moderno para a sala.', order: 11, top: false },
  { name: 'Guarda-roupa de casal com espelho', cat: 'Quarto', desc: 'Guarda-roupa espaçoso, com espelho e muitas divisórias.', order: 12, top: true },
  { name: 'Cômoda com espelho e guarda-roupa', cat: 'Quarto', desc: 'Conjunto de cômoda com espelho e guarda-roupa para o quarto.', order: 13, top: false },
  { name: 'Cômoda com 5 gavetas', cat: 'Quarto', desc: 'Cômoda ampla com 5 gavetas e portas, para organizar o quarto todo.', order: 14, top: false },
  { name: 'Cômoda com 4 gavetas', cat: 'Quarto', desc: 'Cômoda com 4 gavetas e porta, acabamento brilhante e elegante.', order: 15, top: true },
]

const FAQ_ITEMS = [
  { question: 'Quais produtos encontro no Crediário União?', answer: 'Móveis para sala, quarto e cozinha, colchões, eletrodomésticos e utilidades para casa, como racks, aparadores, cooktops, som, panelas, potes e sanduicheiras. Pergunte pelo WhatsApp o que está disponível.', order: 1 },
  { question: 'Quais são as formas de pagamento?', answer: 'Pix, transferência, crediário próprio, cartão de crédito em até 10x sem juros e cartão de débito.', order: 2 },
  { question: 'A loja trabalha com crediário próprio?', answer: 'Sim. É o crediário da casa, feito direto com a loja.', order: 3 },
  { question: 'Que documentos preciso para comprar no crediário?', answer: 'Identidade, comprovante de residência fixa, 2 números para contato e o valor da entrada.', order: 4 },
  { question: 'Precisa dar entrada?', answer: 'Sim. Para comprar no crediário da casa é necessário dar entrada, e o valor depende do móvel escolhido.', order: 5 },
  { question: 'Vocês consultam o CPF?', answer: 'Sim, fazemos a consulta do CPF. Caso conste alguma pendência, analisamos para ver se é possível liberar.', order: 6 },
  { question: 'Preciso ir até a loja para comprar no crediário?', answer: 'Sim. Na primeira compra no crediário da casa é necessário ir até a loja para fazer o cadastro.', order: 7 },
  { question: 'Posso parcelar no cartão?', answer: 'Sim, no cartão de crédito em até 10x sem juros, conforme condições da loja.', order: 8 },
  { question: 'A entrega é grátis?', answer: 'Sim, a entrega é grátis conforme condições da loja. Consulte pelo WhatsApp se o seu endereço é atendido.', order: 9 },
  { question: 'A montagem dos móveis é gratuita?', answer: 'Sim, a montagem é grátis conforme condições da loja. Confirme os detalhes do produto escolhido com a equipe.', order: 10 },
  { question: 'Como faço para solicitar o catálogo?', answer: 'Toque em qualquer botão de WhatsApp deste site e peça o catálogo do ambiente ou produto que você procura.', order: 11 },
  { question: 'Como posso consultar a disponibilidade de um produto?', answer: 'Nos produtos em destaque, toque no item que você quer e pergunte à equipe pelo WhatsApp.', order: 12 },
  { question: 'Onde fica a loja?', answer: 'Na Av. Moema Tinoco da Cunha Lima, 3175, Pajuçara, Zona Norte de Natal/RN, CEP 59133-090.', order: 13 },
  { question: 'Como faço para entrar em contato?', answer: 'Pelo WhatsApp, pelo Instagram @crediariouniao ou visitando a loja no endereço acima.', order: 14 },
]

export async function GET() {
  try {
    const payload = await getPayload({ config })
    const log: string[] = []

    // Categories
    const catMap: Record<string, number> = {}
    for (const cat of CATEGORIES) {
      const existing = await payload.find({ collection: 'categories', where: { name: { equals: cat.name } }, limit: 1 })
      if (existing.docs.length > 0) {
        catMap[cat.name] = existing.docs[0].id as number
        log.push(`Categoria já existe: ${cat.name}`)
      } else {
        const created = await payload.create({ collection: 'categories', data: { name: cat.name, order: cat.order } })
        catMap[cat.name] = created.id as number
        log.push(`Categoria criada: ${cat.name}`)
      }
    }

    // FAQ
    for (const faq of FAQ_ITEMS) {
      const existing = await payload.find({ collection: 'faq', where: { question: { equals: faq.question } }, limit: 1 })
      if (existing.docs.length > 0) {
        log.push(`FAQ já existe: ${faq.question.slice(0, 40)}...`)
      } else {
        await payload.create({ collection: 'faq', data: { question: faq.question, answer: faq.answer, order: faq.order, published: true } })
        log.push(`FAQ criada: ${faq.question.slice(0, 40)}...`)
      }
    }

    // Products (without images for now)
    for (const p of PRODUCTS) {
      const existing = await payload.find({ collection: 'products', where: { name: { equals: p.name } }, limit: 1 })
      if (existing.docs.length > 0) {
        log.push(`Produto já existe: ${p.name}`)
      } else {
        await payload.create({
          collection: 'products',
          data: {
            name: p.name,
            category: catMap[p.cat],
            whatsappMessage: `Olá! Tenho interesse em: ${p.name} (vi no site). Pode me passar mais detalhes?`,
            order: p.order,
            published: true,
          },
        })
        log.push(`Produto criado: ${p.name}`)
      }
    }

    // Store Info global
    await payload.updateGlobal({
      slug: 'store-info',
      data: {
        storeName: 'Crediário União Móveis e Eletros',
        slogan: 'Seu sonho mais perto de você!',
        whatsapp: '5584998420036',
        instagram: 'crediariouniao',
        phone: '(84) 99842-0036',
        address: {
          street: 'Av. Moema Tinoco da Cunha Lima, 3175',
          neighborhood: 'Pajuçara',
          city: 'Natal',
          state: 'RN',
          zip: '59133-090',
        },
        hours: [
          { days: 'Segunda a sexta', time: '08:00–12:00 e 14:00–17:20' },
          { days: 'Sábado', time: '08:00–12:00' },
          { days: 'Domingo e feriados', time: 'Fechado' },
        ],
        paymentMethods: [
          { method: 'Pix' },
          { method: 'Transferência bancária' },
          { method: 'Crediário próprio' },
          { method: 'Cartão de crédito até 10x sem juros' },
          { method: 'Cartão de débito' },
        ],
      },
    })
    log.push('Dados da loja atualizados')

    return NextResponse.json({ ok: true, log })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ ok: false, error: msg }, { status: 500 })
  }
}
