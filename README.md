# Site do Crediário União — Astro + Tailwind

Site institucional de uma página, agora em **Astro** (estático, zero JS por padrão),
**Tailwind v4** (cores e fontes como tokens) e **Motion** (animações de entrada).
Saída estática em `dist/`, pronta para o **Cloudflare Pages**.

> O design é idêntico ao da versão anterior. A pasta `site/` foi mantida só como
> referência da versão em HTML puro; o que vai para o ar agora é o conteúdo de `dist/`.

## Rodar no computador
```bash
npm install          # só na primeira vez
npm run dev          # desenvolvimento com recarga automática (http://localhost:4321)
npm run build        # gera o site final em dist/
npm run preview      # serve o dist/ já construído, igual ao que o Cloudflare serve
```
(No Windows, use o PowerShell ou o Git Bash.)

## Onde editar (manutenção)
Quase tudo que muda no dia a dia está em **`src/data/`**:
- `site.js` — domínio, WhatsApp, endereço, horários, Instagram, pagamento. **Fonte única.**
- `content.js` — categorias, carrossel, "passeio", variedade (Na loja), FAQ, vídeos, menu.
- `whatsapp.js` — mensagens de cada botão e o gerador de links.

Mudou o endereço ou o horário em `site.js`? Ele atualiza sozinho no contato, rodapé,
FAQ e no JSON-LD do `<head>`.

Estrutura visual: `src/components/*.astro` (uma seção por arquivo) e o CSS em
`src/styles/global.css` (o CSS original preservado + tokens do Tailwind no topo).

## Antes de publicar
1. **Domínio:** trocar `url` em `src/data/site.js` (vale para canonical, Open Graph,
   sitemap e robots de uma vez).
2. **WhatsApp:** preencher `WHATSAPP.numero` em `src/data/site.js` (DDI+DDD, só dígitos).
   Com o número, cada botão abre a mensagem certa; vazio, todos usam o link oficial.
3. `npm run build` e conferir o `dist/`.

## Publicar no Cloudflare Pages
- Conectar o repositório no Cloudflare Pages.
- **Build command:** `npm run build`
- **Output directory:** `dist`
- Sem variáveis de ambiente obrigatórias.

## CMS no futuro
Os textos e listas estão centralizados em `src/data/`, prontos para plugar um CMS
Git (ex.: Keystatic ou Decap) sem reescrever os componentes.
