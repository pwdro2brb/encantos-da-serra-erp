# Funcionalidades propostas do protótipo Encantos da Serra

O protótipo Encantos da Serra foi desenvolvido no contexto de um projeto acadêmico de Engenharia da Computação voltado a apoiar a organização dos processos de uma empresa. A proposta é demonstrar como um sistema integrado de gestão pode reunir o atendimento ao cliente, o acompanhamento dos pedidos, o controle de estoque e os recebimentos em um único ambiente.

O fluxo proposto começa no contato do cliente pelo WhatsApp ou Instagram. A equipe pode compartilhar um link para um formulário, no qual o cliente seleciona os produtos e informa seus dados de contato, quantidades, data desejada e observações. No protótipo, a opção Compartilhar formulário gera um link para cada canal (WhatsApp, Instagram ou link genérico), pronto para copiar na conversa. O envio desse formulário gera um pedido identificado por um protocolo e preserva a origem do contato. Quando o contato informado já existe na carteira, o pedido é associado ao mesmo cliente. A integração automática com os aplicativos de mensagens faz parte de uma evolução futura.

## Visão geral da operação

O painel inicial reúne a quantidade de pedidos em andamento, o valor dos pedidos concluídos no dia, o saldo a receber e os alertas de estoque. Também apresenta os pedidos recentes, a distribuição por etapa de atendimento, os alertas do perfil (lotes perto do vencimento, contas vencidas e orçamentos a aprovar) e um resumo das atividades. Os indicadores mudam conforme o perfil ativo: o financeiro vê saldos e atrasos, o almoxarifado vê separação e reservas, e compras vê a reposição sugerida. Esses indicadores permitem demonstrar como a equipe poderia identificar pendências e definir prioridades na rotina.

## Catálogo e informações da empresa

A demonstração utiliza o logotipo e os 69 produtos publicados no site oficial da Encantos da Serra, com fotos, nomes, apresentações e preços registrados em 03/11/2026. O catálogo permite buscar produtos (inclusive sem acentos), filtrar por categoria, ordenar por nome ou preço, consultar detalhes e iniciar uma solicitação simulada. As fotos de 13 produtos ficam salvas no projeto; as demais são carregadas do site da loja e, sem conexão, aparecem como a inicial do produto. A área Sobre a empresa reúne os contatos publicados, as categorias do site e os links para as fontes. A área Produção mostra somente marcas e locais citados nas páginas dos produtos. Divergências encontradas nas páginas foram sinalizadas para confirmação com a empresa.

## Atendimento e acompanhamento dos pedidos

Os pedidos aparecem em um quadro dividido nas etapas Novo pedido, Em análise, Em separação, Pronto e Concluído. Ao abrir um cartão, a equipe consulta a linha do tempo das etapas, o cliente, os produtos, o valor, a data desejada, a condição de pagamento e as observações. O avanço entre etapas ocorre por botões no detalhe do pedido, de acordo com o perfil: o atendimento leva o pedido até a separação, e o almoxarifado e expedição marca a separação como pronta e confirma a entrega. Quando o perfil não pode executar a próxima etapa, o detalhe informa quem é o responsável. A proposta facilita o acompanhamento de cada solicitação desde o recebimento até a entrega.

## Pedidos personalizados

Uma visão específica reúne solicitações como cestas, kits, cartões e embalagens especiais. O cliente pode descrever sua ideia no formulário, e a equipe registra a aprovação do orçamento antes de avançar o atendimento. O valor de frete e os custos adicionais da personalização dependem de confirmação comercial. A versão definitiva deverá conservar as revisões do orçamento e a evidência da aprovação do cliente.

## Clientes de varejo e comerciais

O cadastro diferencia clientes de consumo final, identificados como B2C, e clientes comerciais, identificados como B2B. A equipe pode consultar o contato, o canal de origem e o histórico de pedidos de cada cliente. Para os clientes comerciais, a recompra cria uma nova solicitação a partir de um pedido anterior, utilizando os preços do catálogo da demonstração e condições sujeitas a confirmação.

## Estoque, validade e separação

O módulo de estoque apresenta os produtos por lote, com quantidade, localização e validade. A demonstração permite registrar entradas e perdas com justificativa. A separação sugere os lotes liberados com vencimento mais próximo, seguindo a lógica FEFO. As regras propostas alertam sobre lotes com até 15 dias de validade e bloqueiam pedidos online para lotes com até 7 dias, incluindo esse limite. Ao enviar o pedido para separação, o sistema reserva os lotes escolhidos (soft-lock), e o saldo disponível dos demais pedidos considera essa reserva. O cancelamento devolve a reserva ao estoque. A conclusão do pedido realiza a baixa uma única vez e impede a operação quando o estoque liberado é insuficiente. Uma seção de reposição sugerida lista os produtos estocados abaixo do mínimo. O cenário também contempla produtos sem data de validade, como as cachaças, cujos lotes podem ser cadastrados sem vencimento.

Essas regras demonstram possibilidades do ERP e ainda precisam ser validadas com a empresa. Instruções de embalagem, conservação, saldos, custos e localizações exibidos na operação são exemplos acadêmicos.

## Financeiro e vendas a prazo

O financeiro demonstra o acompanhamento de contas a receber, com identificação do cliente, pedido, valor, vencimento e saldo em aberto. Uma venda simulada a prazo gera uma conta com a data combinada para pagamento. A equipe pode registrar recebimentos parciais, acompanhar a redução do saldo e identificar contas vencidas ou quitadas. O controle de fiado é uma funcionalidade proposta pelo projeto, sem confirmação de que corresponda à política comercial atual da empresa.

## Produção, documentação e apresentação

A área Produção e marcas apresenta a produção identificada nas descrições consultadas. Capacidades, certificações e relações de fornecimento dependem de levantamento com a empresa. O projeto também inclui uma proposta de banco de dados com 29 tabelas, dicionário de colunas, diagramas e documentação de escopo. Esse modelo é separado da interface e ainda não está conectado ao protótipo. Um modo de apresentação no navegador auxilia a demonstração das funcionalidades durante reuniões.

## Perfis de acesso simulados

O protótipo simula sete perfis: administrador, atendimento e comercial, almoxarifado e expedição, gestão financeira, suprimentos, um cliente comercial (B2B) e um produtor fictício. Cada perfil vê apenas os módulos, os dados e as ações da sua função. O cliente B2B acompanha os próprios pedidos e faturas, sem registrar pagamentos. O produtor vê somente os lotes e pedidos com o seu produto, sem nomes de clientes nem valores de venda. A Matriz de Permissões resume atribuições, permissões, restrições e ações liberadas. A troca de perfil não exige login e não substitui a autenticação do futuro sistema.

## Acesso e limites da demonstração

O protótipo pode ser acessado pelo navegador em outro computador, sem baixar o projeto, pelo endereço https://pwdro2brb.github.io/encantos-da-serra-erp/. O acesso público foi liberado para apresentação em 04/11/2026. A versão publicada é atualizada automaticamente a cada atualização da branch principal do repositório.

A versão atual serve para validar os fluxos, a organização das telas e as prioridades de desenvolvimento. Clientes, pedidos, lotes, custos, saldos e recebimentos são simulados e ficam armazenados apenas no navegador utilizado. As alterações feitas em um computador não aparecem automaticamente em outro. Não há envio de mensagens, compra real, processamento de pagamentos, autenticação por perfil ou conexão com banco de dados. A implementação desses recursos, das regras reais de atacado, das compras completas e dos relatórios gerenciais constitui a próxima etapa do projeto.
