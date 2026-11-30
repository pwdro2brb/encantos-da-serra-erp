# Informações oficiais incorporadas ao protótipo

Consulta em **03/11/2026**, a partir da loja indicada pelo usuário. Importação pontual, sem sincronização com Nuvemshop e sem acesso ao sistema interno da empresa.

## Empresa e canais

- Nome e apresentação: **Encantos da Serra - Empório delivery**.
- Site: [Encantos da Serra](https://encantosdaserra.lojavirtualnuvem.com.br/).
- Telefone no cabeçalho e na página de contato: **(31) 98302-9276**.
- Número do botão de WhatsApp: **(31) 98878-8769**, conforme [link publicado](https://wa.me/5531988788769).
- E-mail: **encantosdaserra2023@gmail.com**.
- Instagram: [@encantos.daserra](https://www.instagram.com/encantos.daserra/).
- O site anuncia envio nacional e pagamento com cartão de crédito ou à vista. Frete e disponibilidade não foram calculados.
- A apresentação do catálogo e descrições de produtos citam a Serra da Canastra. Não há confirmação de sede, endereço físico ou localização da operação.
- Fonte dos contatos: [página de contato](https://encantosdaserra.lojavirtualnuvem.com.br/contato/). Os dois telefones são diferentes e foram preservados, sem escolher um como mais correto.

## Catálogo

O protótipo exibe os 69 produtos publicados na loja, importados da API de catálogo da loja com a mesma data de referência (dados brutos em `database/products.json`). Os preços não incluem frete e não comprovam estoque disponível.

A tabela abaixo lista a primeira seleção de 13 produtos, consultada nas páginas individuais. Esses itens têm foto salva em `prototipo/dist/assets/official/` e apresentação e descrição revisadas manualmente.

| Produto / fonte | Apresentação verificada | Preço consultado |
| --- | --- | --- |
| [Provolone recheado com Picanha suína defumada 400g](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/provolone-recheado-com-picanha-suina-defumada-400g/) | Aproximadamente 400 g | R$ 42,90 |
| [Goiabada Cascão artesanal Serra da Canastra kg](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/goiabada-cascao-artesanal-serra-da-canastra-kg/) | 1 kg | R$ 35,00 |
| [Cachaça Vale da Canastra Ouro 670ML](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/cachaca-vale-da-canastra-ouro-670ml/) | 670 ml | R$ 49,00 |
| [Biscoito Nata Artesanal recheado com goiabada](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/biscoito-nata-artesanal-recheado-com-goiabada/) | Aproximadamente 400 g | R$ 30,00 |
| [Kit Provolone C/ Salame](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/kit-provolone-c-salame/) | Peso a confirmar | R$ 44,90 |
| [Mel silvestre orgânico 200ml](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/mel-silvestre-organico-200ml/) | 200 ml | R$ 19,90 |
| [Requeijão raspa 500g](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/requeijao-raspa-500g/) | 500 g | R$ 35,00 |
| [Queijo sem lactose - queijo minas padrão sem lactose vimilk](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/queijo-sem-lactose-queijo-minas-padrao-sem-lactose-vimilk/) | Peso a confirmar | R$ 42,00 |
| [Kit provoleto](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/kit-provoleto/) | Composição publicada | R$ 39,90 |
| [chips provolone recheado com goiabada](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/chips-provolone-recheado-com-goiabada/) | Peso não informado | R$ 30,00 |
| [Provolone quatro queijos - Napolitano](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/provolone-quatro-queijos-napolitano/) | 500 g | R$ 39,90 |
| [Muçarela Cabacinha Branca](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/mucarela-cabacinha-branca/) | Peso não informado | R$ 39,90 |
| [Muçarela branca com tomate seco](https://encantosdaserra.lojavirtualnuvem.com.br/produtos/mucarela-branca-com-tomate-seco/) | Aproximadamente 500 g | R$ 39,00 |

## Categorias publicadas

A API retornou nove categorias com produtos: Bebidas, Biscoitos e Desidratados, Carnes e Defumados, Doces, Geléias e Molhos, Kits, Mel, Muçarela e Queijos e Iguarias. Os links ficam em `official.js`. O menu consultado na primeira etapa listava as categorias abaixo; Zero-lactose e Farofas não aparecem nas categorias dos produtos retornados pela API.

- [Queijos e iguarias](https://encantosdaserra.lojavirtualnuvem.com.br/queijos-especiais/)
- [Muçarela](https://encantosdaserra.lojavirtualnuvem.com.br/mucarela/)
- [Zero-lactose](https://encantosdaserra.lojavirtualnuvem.com.br/zero-lactose/)
- [Biscoitos e desidratados](https://encantosdaserra.lojavirtualnuvem.com.br/biscoitos-e-chips/)
- [Geléias e molhos](https://encantosdaserra.lojavirtualnuvem.com.br/geleias-e-molhos/)
- [Doces](https://encantosdaserra.lojavirtualnuvem.com.br/doces/)
- [Bebidas](https://encantosdaserra.lojavirtualnuvem.com.br/bebidas/)
- [Carnes e defumados](https://encantosdaserra.lojavirtualnuvem.com.br/carnes-e-defumados/)
- [Farofas](https://encantosdaserra.lojavirtualnuvem.com.br/farofas/)
- [Mel](https://encantosdaserra.lojavirtualnuvem.com.br/mel/)
- [Kit](https://encantosdaserra.lojavirtualnuvem.com.br/kit/)

## Divergências e limites da informação

- **Kit Provolone C/ Salame:** a descrição menciona 650 g e aproximadamente 600 g. O protótipo mostra peso a confirmar, sem escolher um dos valores.
- **Goiabada e requeijão:** as páginas individuais consultadas não exibem categoria no caminho de navegação. Foram agrupados em Catálogo geral na seleção, sem atribuir uma categoria oficial não confirmada.
- **Cachaça Ouro 670 ml:** a descrição informa validade indeterminada. O novo cenário inicial usa lote de exemplo sem uma data de vencimento artificial. O tratamento do banco de produção para produtos sem validade ainda precisa ser ajustado no levantamento.
- **Queijo Vimilk:** a página informa preço promocional de R$ 42,00 e preço anterior de R$ 45,00. A expressão sem lactose vem do nome publicado; a informação não substitui rótulo ou orientação da empresa.
- Outros ícones sociais da loja apontam para o Instagram ou para endereços malformados. Somente o perfil de Instagram confirmado foi incluído.
- Não foram encontrados nas páginas consultadas CNPJ, horário, endereço físico, política real de fiado ou condições de atacado.

## Produção e marcas

- A página da Cachaça Ouro indica Vale da Canastra, em Piumhi, MG. A marca também aparece no nome das cachaças Prata, Imperial e Magnate.
- A descrição da Cachaça Mineira Engenho da Canastra informa produção em São Roque de Minas.
- As descrições dos três biscoitos de nata recheados indicam Canastra Rosquinhas e Casadinhos, em Piumhi, MG.
- As descrições do queijo Faz O Bem Orgânicos indicam Piumhi, MG, e citam o selo Orgânico Brasil.
- A marca Vimilk aparece no nome do queijo minas padrão sem lactose; a loja não descreve a produção.
- Nos demais produtos, o campo de produção fica como “Não informado no site”.
- A Família Oliveira é um produtor fictício, usado apenas para demonstrar o perfil Produtor. Não consta no site.
- Esses registros não comprovam contrato comercial vigente, capacidade mensal nem certificação sanitária.

## Identidade e mídia

- A versão inicial do protótipo usava o [logotipo da loja](https://dcdn-us.mitiendanube.com/stores/004/696/843/themes/common/logo-1394656686-1761403782-507596661cb864881b438d08f757d0da1761403782-480-0.webp), sem edição da arte.
- As treze fotos da primeira seleção foram obtidas nos endereços de mídia das páginas individuais. Originais mantidos em `prototipo/dist/assets/official/`, com URL de origem registrada em `official.js`.
- As fotos dos outros 56 produtos são carregadas dos endereços de mídia da loja. Sem conexão, a interface mostra a inicial do produto no lugar da foto.
- A interface atual usa a imagem de perfil do Instagram da marca, salva em formato WebP e exibida com enquadramento circular. A paleta combina creme (`#FAF3E4`), marrom madeira (`#523420`) e dourado (`#D5A347`). [Perfil oficial no Instagram](https://www.instagram.com/encantos.daserra/)

## Revisão dos dados importados

Revisão feita em 30/11/2026 sobre os dados já salvos no repositório, sem nova consulta à loja:

- O nome `Kit Provolone C\/ Salame`, que veio da API com a barra escapada, passou a ser exibido como `Kit Provolone C/ Salame`.
- O campo de produção deixou de atribuir “Produtor parceiro Canastra” a todos os produtos. Ele só traz marca ou local quando a página do produto os cita.
- As descrições passaram a ser geradas a partir do HTML completo da API, com quebras de linha. Quando o HTML veio incompleto, vale o resumo da API. Descrições que repetem apenas o nome ou o texto de SEO da loja ficam vazias.
- Os 13 produtos da primeira seleção voltaram a usar as fotos locais e as apresentações e observações revisadas manualmente.
- Os produtos marcados como não perecíveis aceitam lote sem data de validade.

## Dados que continuam simulados

Clientes, pedidos, recebimentos, custos, lotes, saldos, locais de estoque e regras operacionais continuam fictícios. A importação preserva os pedidos, pagamentos e quantidades já salvos neste navegador. Os preços desses pedidos mantêm os valores do cenário de demonstração; novos pedidos usam os preços consultados no catálogo.

O formulário não envia pedido ou mensagem para a empresa e não efetua compra. Pix, fiado, personalizados, regras de validade e fluxo de aprovação pertencem ao projeto acadêmico e ao DER, sem confirmação de que a empresa já os utiliza.

O arquivo PowerPoint da entrega inicial conserva a versão anterior da apresentação. O modo de apresentação dentro do protótipo já inclui o contexto da empresa e as fontes oficiais.
