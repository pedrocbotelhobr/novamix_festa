# Novamix: ferramentas para clientes

Calculadoras que geram a lista de compras do cliente com produtos da Novamix. Cada ferramenta é uma página HTML única, sem servidor, e funciona aberta direto no navegador ou publicada no GitHub Pages.

| Ferramenta | Pasta | O que faz |
|---|---|---|
| Novamix Festas | `festas/` | Festa infantil, adulto, chá, batizado, casamento, confraternização e churrasco |
| Ceia de Natal | `natal/` | Ceia em casa: prato principal, acompanhamentos, panetones, bebidas, mesa |
| Réveillon em casa | `reveillon/` | Virada em casa: simpatias, petiscos, prato da virada, bebidas, decoração |

Todas começam em **Fazer as receitas**: a pessoa escolhe as receitas do cardápio, vê ingredientes e modo de preparo de cada uma, e os ingredientes entram somados na lista de compras. No topo aparece o resumo do banquete. Também há a opção **Comprar pronto**. Em todas dá para marcar e desmarcar itens, ajustar as quantidades no − e +, baixar PDF (com cardápio e receitas), copiar a lista e enviar pelo WhatsApp.

## Como editar

- O código-fonte de cada página fica em `src/<ferramenta>.html`.
- O que é igual entre as páginas fica em `_shared/`: `pdf.js` (gera o PDF), `lista.js` (motor da lista com marcar/desmarcar e − e +), `receitas.js` (receitas, rendimento, modo de preparo e catálogo de ingredientes com embalagem) e `lista.css` (estilo do formulário, das receitas e da lista).
- Para incluir uma receita nova, cadastre em `RECEITAS` (e os ingredientes que faltarem em `INGR`) e coloque o id dela em `CURSOS` na página da ferramenta.
- Depois de editar, rode `python3 build.py`. Ele gera `festas/index.html`, `natal/index.html` e `reveillon/index.html` já com o código comum embutido.
- As quantidades por pessoa ficam na função `calc` de cada página.

## Publicar no GitHub Pages

Em Settings > Pages, escolha a branch `main` e a pasta raiz. Os links ficam assim:

- `https://pedrocbotelhobr.github.io/novamix_festa/festas/`
- `https://pedrocbotelhobr.github.io/novamix_festa/natal/`
- `https://pedrocbotelhobr.github.io/novamix_festa/reveillon/`

## Próximos passos

- Ligar cada item a um produto real do CISS (código, descrição, embalagem e preço) para a lista sair com preço e total.

## Uso interno: pedido CCN

A pasta `pedido-ccn/` não é ferramenta de cliente e não aparece na página inicial. É a página de validação do pedido de compra ao fornecedor CCN, por loja: mostra venda semanal, estoque, dias de estoque e sugestão (mínimo de 10 dias, máximo de 20). A loja preenche a quantidade e baixa a planilha e o arquivo de importação. Os dados ficam em `pedido-ccn/dados.json`, sem custo, e são trocados a cada rodada.

- `https://pedrocbotelhobr.github.io/novamix_festa/pedido-ccn/`
- Link de cada supervisor, que abre só a loja dele: acrescente `#loja1`, `#loja2`, `#loja3` ou `#loja4` ao endereço.
- O arquivo de importação segue o layout CCN_CSV do CISS: código; descrição; quantidade; valor unitário (sempre 0,00, porque o CISS aplica o custo da última entrada).
