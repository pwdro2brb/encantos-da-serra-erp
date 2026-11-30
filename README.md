# Encantos da Serra · protótipo de ERP

Projeto acadêmico de Engenharia da Computação para demonstrar a organização do atendimento e dos pedidos da Encantos da Serra, com controle de estoque e contas a receber.

**[Acessar a demonstração pública](https://pwdro2brb.github.io/encantos-da-serra-erp/)**

O link abre pelo navegador em outro computador, sem baixar o projeto e sem login. A versão publicada é atualizada automaticamente a cada merge na `main`. Os dados da operação são simulados e ficam somente no navegador de cada visitante. Não há sincronização entre computadores.

![Prévia do protótipo](docs/PREVIA_OFICIAL.png)

## Funcionalidades demonstradas

- Painel com pedidos em andamento, alertas e saldo a receber, com indicadores próprios de cada perfil.
- Catálogo com os 69 produtos publicados no site oficial em 03/11/2026, com busca, filtro por categoria, ordenação e ficha de cada produto.
- Formulário que cria uma solicitação e preserva o canal de origem, com links prontos para WhatsApp e Instagram.
- Quadro de pedidos com cinco etapas de atendimento e linha do tempo no detalhe do pedido.
- Visão de personalizados com aprovação de orçamento.
- Cadastro e histórico de clientes B2C/B2B, incluindo recompra.
- Estoque por lote, entradas, perdas e sugestão por vencimento.
- Baixa de estoque na conclusão com proteção contra duplicação.
- Contas a receber, vendas a prazo e recebimentos parciais.
- Perfis simulados (equipe interna, cliente B2B e produtor) com menus, dados e ações por papel.
- Informações da empresa, produção citada no catálogo, fontes oficiais e modo de apresentação.

Leia o [texto das funcionalidades propostas](docs/FUNCIONALIDADES_PROPOSTAS.md) para a explicação completa e os limites de cada módulo.

## Interface e navegação

- O menu superior mostra os módulos disponíveis para o perfil ativo. Em telas menores, use o botão de menu no cabeçalho. Todas as telas se ajustam à largura do celular.
- **Mais opções** reúne Compartilhar formulário, Matriz de Permissões, Apresentação executiva, Tema escuro e Reiniciar simulação. O Console da API aparece nesse submenu para os perfis que têm acesso.
- O botão de perfil, no cabeçalho, alterna entre os sete perfis simulados. Cada perfil executa apenas a sua etapa: o atendimento leva o pedido até a separação, o almoxarifado conclui a entrega e o financeiro registra recebimentos. O sino reúne os alertas do perfil.
- O cabeçalho do portal Cliente B2B e do formulário público de pedidos exibe links de telefone, WhatsApp, e-mail e Instagram. Os dados são compartilhados com a aba **Sobre a empresa**.
- A interface usa o logotipo do perfil da marca no Instagram, enquadrado proporcionalmente, e uma paleta de creme, marrom madeira e dourado. O verde identifica indicadores positivos.

Para executar as rotas da API e as exportações JSON/CSV, use o servidor local.

## Executar localmente

É necessário Node.js 20 ou superior. O protótipo usa HTML, CSS e JavaScript, sem dependências npm.

```bash
npm start
```

Abra `http://127.0.0.1:4173`. Use `Ctrl+C` para encerrar o servidor.

## Verificações

```bash
npm run check
npm test
```

Os testes cobrem conclusão idempotente, seleção por validade, bloqueio no limite de sete dias, estoque insuficiente sem baixa parcial, reservas de lote, aprovação de personalizado, vencimento, recebimentos parciais, atualização do catálogo, validade indeterminada, permissões por perfil, reposição sugerida, integridade do catálogo e as rotas da API local.

## Publicação da demonstração

O workflow `.github/workflows/publicar-demo.yml` roda `npm run check` e `npm test` em cada pull request. Quando há merge na `main`, ele repete as verificações e publica a pasta `prototipo/dist` no GitHub Pages, em https://pwdro2brb.github.io/encantos-da-serra-erp/.

Para ativar, uma pessoa com acesso de administrador ao repositório escolhe uma única vez **Settings > Pages > Build and deployment > Source: GitHub Actions**. A publicação também pode ser disparada em **Actions > Publicar demonstração > Run workflow**.

A versão publicada é estática: o Console da API e as exportações funcionam somente com o servidor local. O endereço anterior, no chatgpt.site, mostra a versão de 04/11/2026 e não é atualizado pelo repositório.

## Banco de dados

Para validar a proposta de banco e gerar novamente seu dicionário, use Python 3:

```bash
python database/validar_e_documentar.py
```

## Estrutura

```text
.github/workflows/        Verificação e publicação no GitHub Pages
prototipo/
  dist/                   Interface e imagens oficiais locais
  core.test.cjs           Testes das regras simuladas e do catálogo
  api.test.cjs            Testes das rotas da API local
  server.mjs              Servidor HTTP e API para revisão local
database/                 DDL SQLite e validador
docs/                     Escopo, funcionalidades, fontes e diagramas
apresentacao/             PowerPoint da entrega inicial
empacotar.py              Gerador de HTML único e ZIP offline
```

## Documentação

- [Funcionalidades propostas](docs/FUNCIONALIDADES_PROPOSTAS.md)
- [Escopo e pendências](docs/ESCOPO.md)
- [Fontes das informações oficiais](docs/FONTES_OFICIAIS.md)
- [Dicionário de dados](docs/DICIONARIO_DE_DADOS.md)
- [Diagrama de dados](docs/DIAGRAMA_DADOS.md)
- [Roteiro de apresentação](docs/ROTEIRO_APRESENTACAO.md)
- [Créditos](CREDITOS.md)

## Versão offline

Com Python 3, execute:

```bash
python empacotar.py
```

O comando gera `INICIAR.html`, com os scripts e as 13 fotos locais incorporados, e o pacote `Encantos_da_Serra_Kit_Apresentacao.zip`. Sem internet, os demais produtos aparecem com a inicial no lugar da foto. Esses arquivos gerados não são versionados.

## Limites

Este repositório contém uma demonstração acadêmica. Clientes, pedidos, saldos, custos e recebimentos são fictícios. A data de negócio da demo permanece em 03/11/2026. Os preços do catálogo refletem a consulta naquela data e podem mudar na loja. Pedidos já existentes preservam os valores do cenário de simulação.

Não há integração real com WhatsApp, Instagram ou Nuvemshop, envio de pedidos à empresa, processamento de pagamentos, autenticação por perfil, backend transacional ou banco conectado. O SQL de 29 tabelas é uma proposta separada da interface. Fiado, personalizados e regras de validade precisam de validação com a empresa.

O PowerPoint corresponde à apresentação inicial. O modo de apresentação no próprio site inclui a atualização com as informações oficiais da empresa.
