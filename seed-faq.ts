import { getPayload } from 'payload'
import config from './src/payload.config'

async function seedFAQ() {
  const payload = await getPayload({ config })

  const faqs = [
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

  for (const faq of faqs) {
    const existing = await payload.find({ collection: 'faq', where: { question: { equals: faq.question } } })
    if (existing.docs.length > 0) {
      console.log(`"${faq.question}" já existe, pulando.`)
      continue
    }
    await payload.create({ collection: 'faq', data: { ...faq, published: true } })
    console.log(`Cadastrada: "${faq.question}"`)
  }

  console.log('\nFAQ concluído!')
  process.exit(0)
}

seedFAQ().catch((err) => {
  console.error('Erro:', err)
  process.exit(1)
})
