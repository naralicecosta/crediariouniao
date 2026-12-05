# Como usar este pacote

## 1. Criar as pastas
Você só precisa criar **uma** pasta. O resto já vem pronto no zip.

1. Em Documentos, crie a pasta `Projetos`.
2. Copie o zip para dentro dela e extraia (Windows: botão direito, "Extrair tudo"; Mac: dois cliques).
3. Fica assim:

    Documentos/
    └── Projetos/
        └── crediario-uniao/        <- é esta pasta que você abre no Claude Code
            ├── CLAUDE.md           instruções que o Claude Code lê sozinho
            ├── LEIA-ME.md
            ├── docs/
            │   ├── SEO.md
            │   ├── PENDENCIAS.md
            │   └── referencia/     capturas de como o site deve ficar
            └── site/               <- só isto vai para a internet
                ├── index.html
                ├── css/  js/  img/  video/  fonts/
                └── favicon.svg  robots.txt  sitemap.xml

No Windows, se aparecer `crediario-uniao` dentro de outra `crediario-uniao`, use a de dentro (a que tem o CLAUDE.md).

## 2. Ver o site no seu computador
Dê dois cliques em `site/index.html`. Para o teste completo, peça ao Claude Code: "abra o site localmente".

## 3. Abrir no Claude Code
Opção sem terminal: baixe o aplicativo do Claude para computador, abra a parte de Código (Code),
escolha a pasta `crediario-uniao` e cole a mensagem abaixo.

Opção pelo terminal:
- Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`
- Mac ou Linux: `curl -fsSL https://claude.ai/install.sh | bash`

Depois, entre na pasta e inicie:

    cd Documents/Projetos/crediario-uniao
    claude

Guia oficial: https://code.claude.com/docs/en/setup

## 4. Primeira mensagem (copie e cole)

    Leia o CLAUDE.md, o docs/SEO.md e o docs/PENDENCIAS.md. O site já está pronto em site/.
    Não redesenhe. Primeiro abra localmente, teste no celular e no computador e me diga
    o que encontrou. Depois me pergunte o domínio, o número do WhatsApp e os dados que
    faltam confirmar. Siga as tarefas do CLAUDE.md na ordem e não publique nada sem eu aprovar.

## 5. Pedidos úteis depois
- "Troque as fotos do carrossel por estas que coloquei em site/img."
- "Prepare o site para publicar e me explique passo a passo."
- "Rode o Lighthouse no celular e corrija o que estiver abaixo de 90."
