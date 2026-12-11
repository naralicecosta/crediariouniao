import { getPayload } from 'payload'
import config from './src/payload.config'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function seed() {
  const payload = await getPayload({ config })

  // 1. Criar categorias
  const categoriesData = [
    { name: 'Cozinha', order: 1 },
    { name: 'Sala', order: 2 },
    { name: 'Quarto', order: 3 },
  ]

  const categories: Record<string, number> = {}
  for (const cat of categoriesData) {
    const existing = await payload.find({ collection: 'categories', where: { name: { equals: cat.name } } })
    if (existing.docs.length > 0) {
      categories[cat.name] = existing.docs[0].id as number
      console.log(`Categoria "${cat.name}" já existe (id: ${categories[cat.name]})`)
    } else {
      const created = await payload.create({ collection: 'categories', data: cat })
      categories[cat.name] = created.id as number
      console.log(`Categoria "${cat.name}" criada (id: ${categories[cat.name]})`)
    }
  }

  // 2. Produtos com imagens
  const products = [
    { name: 'Armário de cozinha branco', category: 'Cozinha', image: 'armario-cozinha-branco.webp', order: 1 },
    { name: 'Armário de cozinha ripado', category: 'Cozinha', image: 'armario-cozinha-ripado.webp', order: 2 },
    { name: 'Cozinha modulada completa', category: 'Cozinha', image: 'cozinha-modulada-completa.webp', order: 3 },
    { name: 'Armário de cozinha Silva', category: 'Cozinha', image: 'armario-cozinha-silva.webp', order: 4 },
    { name: 'Armário de cozinha com micro-ondas', category: 'Cozinha', image: 'armario-cozinha-microondas.webp', order: 5 },
    { name: 'Cozinha completa branco e preto', category: 'Cozinha', image: 'cozinha-completa-branco-preto.webp', order: 6 },
    { name: 'Cozinha modulada grafite', category: 'Cozinha', image: 'cozinha-modulada-grafite.webp', order: 7 },
    { name: 'Armário de cozinha com adega', category: 'Cozinha', image: 'armario-cozinha-adega.webp', order: 8 },
    { name: 'Home para TV com rack', category: 'Sala', image: 'home-tv-com-rack.webp', order: 9 },
    { name: 'Home theater com painel ripado', category: 'Sala', image: 'home-theater-ripado.webp', order: 10 },
    { name: 'Painel suspenso para TV', category: 'Sala', image: 'painel-suspenso-tv.webp', order: 11 },
    { name: 'Guarda-roupa de casal com espelho', category: 'Quarto', image: 'guarda-roupa-casal-espelho.webp', order: 12 },
    { name: 'Cômoda com espelho e guarda-roupa', category: 'Quarto', image: 'comoda-espelho-guarda-roupa.webp', order: 13 },
    { name: 'Cômoda com 5 gavetas', category: 'Quarto', image: 'comoda-5-gavetas.webp', order: 14 },
    { name: 'Cômoda com 4 gavetas', category: 'Quarto', image: 'comoda-4-gavetas.webp', order: 15 },
  ]

  for (const prod of products) {
    const existing = await payload.find({ collection: 'products', where: { name: { equals: prod.name } } })
    if (existing.docs.length > 0) {
      console.log(`Produto "${prod.name}" já existe, pulando.`)
      continue
    }

    // Upload da imagem
    const imagePath = path.resolve(__dirname, 'site', 'img', 'produtos', prod.image)
    if (!fs.existsSync(imagePath)) {
      console.log(`Imagem não encontrada: ${imagePath}, pulando "${prod.name}"`)
      continue
    }

    const imageBuffer = fs.readFileSync(imagePath)
    const altText = `${prod.name} à venda no Crediário União, Pajuçara, Natal/RN`

    let media
    try {
      media = await payload.create({
        collection: 'media',
        data: { alt: altText },
        file: {
          data: imageBuffer,
          name: prod.image,
          mimetype: 'image/webp',
          size: imageBuffer.length,
        },
      })
      console.log(`Imagem "${prod.image}" enviada (id: ${media.id})`)
    } catch (err: any) {
      console.error(`Erro ao enviar imagem "${prod.image}":`, err.message)
      continue
    }

    // Criar produto
    try {
      await payload.create({
        collection: 'products',
        data: {
          name: prod.name,
          image: media.id,
          category: categories[prod.category],
          order: prod.order,
          published: true,
        },
      })
      console.log(`Produto "${prod.name}" cadastrado!`)
    } catch (err: any) {
      console.error(`Erro ao cadastrar "${prod.name}":`, err.message)
    }
  }

  console.log('\nSeed concluído!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Erro no seed:', err)
  process.exit(1)
})
