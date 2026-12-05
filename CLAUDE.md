# Site do Crediário União

Site institucional de uma página para o **Crediário União**, loja de móveis e eletrodomésticos em Natal/RN.
Objetivo: aparecer no Google e levar o visitante ao WhatsApp. **Não é e-commerce** (sem preço, carrinho ou estoque).

## Estrutura
- `site/` é a única pasta que vai para a internet.
  - `index.html`, `css/styles.css`, `js/main.js` (HTML, CSS e JavaScript puros, sem build)
  - `img/`, `video/`, `fonts/`, `robots.txt`, `sitemap.xml`, `favicon.svg`
- `docs/` guias e capturas de referência (`docs/referencia/desktop.jpg` e `celular.jpg`).

Para ver localmente: `python3 -m http.server 8000 -d site` e abrir http://localhost:8000
(no Windows o comando pode ser `python` ou `py`).

## Regras (pedidas pelo dono do projeto)
- Responder e escrever em português do Brasil.
- A marca é masculina: "**o** Crediário União". Já "a loja Crediário União" está certo.
- Cores: `#033D1D` (escuro), `#1D6233` (botões e títulos), `#00BF62` (destaque), `#89B93A` e `#90AD5C` (detalhes).
- Fontes: Sora (títulos) e DM Sans (texto), já hospedadas em `site/fonts/`.
- Sem fundo de bolinhas ou listras. Sem cara de template.
- Sem página de política de privacidade. Não adicionar analytics, pixel ou cookies sem perguntar.
- Não inventar fundação, número de clientes, avaliações, prêmios, preços, descontos, estoque ou horários.
- Manter o logotipo com a chaminé.
- Manter a estrutura visual atual. Antes de mudar o design, perguntar.

## Dados da loja (confirmar antes de publicar)
- Av. Moema Tinoco da Cunha Lima, 3175, Pajuçara, Natal - RN, CEP 59133-090
- Segunda a sexta 08:00-12:00 e 14:00-17:20; sábado 08:00-12:00; domingo e feriados fechado
- Instagram: https://www.instagram.com/crediariouniao/
- WhatsApp (link oficial): https://wa.me/message/QMUXVLACPPN7P1
- Pagamento: Pix, transferência, crediário próprio, crédito até 10x sem juros, débito
- Entrega e montagem grátis, conforme condições da loja

Ao mudar endereço ou horário, atualizar em todos os lugares: seção de contato, rodapé, FAQ e o JSON-LD no `<head>`.

## Tarefas, nesta ordem
1. Abrir o site localmente e comparar com `docs/referencia/`. Testar em 360, 390, 768 e 1440 px:
   menu do celular, carrossel, botão Pausar, vídeos, FAQ, mapa e todos os botões de WhatsApp.
2. Perguntar o **domínio** e trocar `https://SEU-DOMINIO.com.br` em `index.html`, `robots.txt` e `sitemap.xml`.
3. Perguntar o **número do WhatsApp** (com DDD) e preencher `NUMERO_WHATSAPP` em `js/main.js`.
   Com o número, cada botão abre uma mensagem diferente. Os `href` do HTML continuam com o link oficial.
4. Confirmar dados da loja e o mapa. Se houver o código "Incorporar um mapa" do Perfil da Empresa, usar no lugar do iframe atual.
5. Desempenho e acessibilidade: gerar versões menores das imagens com `srcset`, comprimir vídeos se valer a pena,
   rodar o Lighthouse no celular. Metas: LCP até 2,5 s, CLS até 0,1, acessibilidade e SEO acima de 90.
6. Seguir `docs/SEO.md`.
7. Publicar **somente depois de eu aprovar** a versão local.

## Ajustes opcionais (perguntar antes)
O design no celular foi enxugado para caber no quadro de apresentação. No site real dá para reexibir:
lista de vantagens no topo, frase do bloco "10x", caixa de endereço em "Quem Somos" e links de navegação
e categorias no rodapé. Estão ocultos nas regras `@container site (max-width:700px)` com `display:none`.

## Observação sobre o CSS
Os pontos de quebra usam *container queries* na classe `.site` (1080 px e 700 px). Regras posteriores no arquivo
sobrescrevem as anteriores. Se organizar o CSS, conferir que o visual não mudou.
