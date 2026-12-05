# SEO e implementação

## O que já está no site
- `<title>`: Móveis e Eletrodomésticos em Natal/RN | Crediário União
- Meta description, canonical, Open Graph e imagem de compartilhamento 1200x630
- Um único H1 e um H2 por seção; textos alternativos nas imagens
- Dados estruturados `FurnitureStore` (subtipo de LocalBusiness) com endereço e horários
- `robots.txt`, `sitemap.xml`, favicon (provisório), fontes locais, imagens WebP
- Vídeos só carregam quando o visitante toca

## 1. Domínio e hospedagem
1. Registrar um domínio `.com.br` no https://registro.br (ex.: crediariouniao..., se estiver livre), no nome da empresa.
2. Hospedar a pasta `site/` em um serviço de site estático (Netlify, Cloudflare Pages ou a hospedagem que a loja já tenha).
3. Ligar o domínio e ativar HTTPS.
4. Escolher um endereço principal (com ou sem www) e redirecionar o outro. Usar o mesmo no canonical e no sitemap.
5. Trocar `https://SEU-DOMINIO.com.br` em `index.html`, `robots.txt` e `sitemap.xml`.

## 2. Perfil da Empresa no Google (o mais importante para busca local)
1. Em https://business.google.com, reivindicar ou criar o perfil da loja e fazer a verificação.
2. Nome, endereço e telefone iguais aos do site.
3. Categorias "Loja de móveis" e "Loja de eletrodomésticos".
4. Horários (inclusive feriados), link do site e fotos reais da fachada e do interior.
5. Pedir avaliações a clientes reais e responder a todas. Nunca criar avaliações.
6. Publicar novidades com fotos com regularidade.

## 3. Google Search Console
1. Em https://search.google.com/search-console, adicionar o domínio e verificar.
2. Enviar `sitemap.xml`.
3. Usar "Inspeção de URL" na página inicial e pedir a indexação.
A indexação pode levar de dias a semanas. Nenhum ajuste garante primeira posição.

## 4. Palavras-chave
loja de móveis em Natal, móveis e eletrodomésticos em Natal, crediário próprio em Natal,
móveis Pajuçara, móveis Zona Norte de Natal, sofá, rack, guarda-roupa, fogão, colchão.
Usar de forma natural, sem repetir à força.

## 5. Depois do lançamento (2ª fase)
Uma página só disputa poucas buscas. Criar páginas próprias com fotos e textos reais:
`/moveis-para-quarto`, `/moveis-para-sala`, `/moveis-para-cozinha`, `/colchoes`, `/eletrodomesticos`.
Cada uma com título, descrição, H1 e botão de WhatsApp, incluída no sitemap.

## 6. Conferências antes e depois de publicar
- PageSpeed Insights (celular): https://pagespeed.web.dev  (LCP até 2,5 s, INP até 200 ms, CLS até 0,1)
- Dados estruturados: https://search.google.com/test/rich-results ou https://validator.schema.org
- Colocar o link do site na bio do Instagram e no WhatsApp Business.
- Incluir telefone e coordenadas no JSON-LD somente depois de confirmados.
- Marcação FAQPage não é necessária: o Google deixou de mostrar esse destaque.
