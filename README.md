# Novamix: ferramentas para clientes

Calculadoras que geram a lista de compras do cliente com produtos da Novamix. Cada ferramenta é uma página HTML única, sem servidor, e funciona aberta direto no navegador ou publicada no GitHub Pages.

| Ferramenta | Pasta | O que faz |
|---|---|---|
| Novamix Festas | `festas/` | Festa infantil, adulto, chá, batizado, casamento, confraternização e churrasco |
| Ceia de Natal | `natal/` | Ceia em casa: prato principal, acompanhamentos, panetones, bebidas, mesa |
| Réveillon em casa | `reveillon/` | Virada em casa: simpatias, petiscos, prato da virada, bebidas, decoração |

Todas permitem marcar e desmarcar itens, ajustar as quantidades no − e +, baixar PDF, copiar a lista e enviar pelo WhatsApp.

## Como editar

- O código-fonte de cada página fica em `src/<ferramenta>.html`.
- O que é igual entre as páginas fica em `_shared/`: `pdf.js` (gera o PDF), `lista.js` (motor da lista com marcar/desmarcar e − e +) e `lista.css` (estilo do formulário e da lista).
- Depois de editar, rode `python3 build.py`. Ele gera `festas/index.html`, `natal/index.html` e `reveillon/index.html` já com o código comum embutido.
- As quantidades por pessoa ficam na função `calc` de cada página.

## Publicar no GitHub Pages

Em Settings > Pages, escolha a branch `main` e a pasta raiz. Os links ficam assim:

- `https://pedrocbotelhobr.github.io/novamix_festa/festas/`
- `https://pedrocbotelhobr.github.io/novamix_festa/natal/`
- `https://pedrocbotelhobr.github.io/novamix_festa/reveillon/`

## Próximos passos

- Ligar cada item a um produto real do CISS (código, descrição, embalagem e preço) para a lista sair com preço e total.
