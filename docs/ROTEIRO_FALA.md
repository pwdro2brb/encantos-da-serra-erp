# Roteiro de fala - apresentação de 10 minutos

Público: a professora e a Encantos da Serra. Apresentadores: A, B e C (troque pelos nomes).

## A ideia central

Os **slides explicam o problema e a solução**, e o **site prova que funciona**. Os slides 3 a 7 apresentam cada parte do sistema em uma frase de problema e uma de solução, sem detalhes de tela, porque os detalhes aparecem ao vivo na demonstração. A demonstração conta uma única história: **a vida de um pedido**, do contato do cliente até o pagamento. O que não faz parte dessa história entra só se perguntarem.

| Tempo | Bloco | Quem |
| --- | --- | --- |
| 0:00 - 1:15 | Slides 1 e 2: quem somos, o problema e a proposta | A |
| 1:15 - 3:30 | Slides 3 a 8: as partes do sistema e a base de dados | B (3 a 5) e C (6 a 8) |
| 3:30 - 8:00 | Site: a história de um pedido, em 5 cliques | B opera e fala |
| 8:00 - 10:00 | Slides 9 e 10: o que validar e perguntas | C |

---

## Antes de começar

- [ ] Abrir o site: https://pwdro2brb.github.io/encantos-da-serra-erp/
- [ ] **Mais opções > Reiniciar simulação**.
- [ ] Deixar já aberta, numa segunda aba, a tela **Estoque**, para não perder tempo navegando.
- [ ] Zoom do navegador em 110% a 125%.
- [ ] Plano B sem internet: `INICIAR.html` do kit offline.
- [ ] Ensaiar com cronômetro pelo menos 2 vezes. Os slides levam 3 min 30 s e a demonstração 4 min 30 s.

---

## 0:00 - 1:15 | Abertura (A)

**Slide 1 - Capa (30 s)**

> "Boa tarde, professora. Boa tarde, [nome da responsável da Encantos da Serra]. Somos o Grupo G4. Nos últimos meses estudamos a rotina da Encantos da Serra, que vende produtos artesanais. A partir disso, construímos um protótipo de sistema de gestão de pedidos. É um protótipo de validação: o objetivo de hoje é confirmar com vocês se ele corresponde à rotina da loja antes de construir o sistema definitivo."

**Slide 2 - O caminho do pedido (45 s)**

> "Hoje o pedido nasce numa conversa de WhatsApp ou Instagram. Produto, quantidade, data, forma de pagamento e quem ficou devendo ficam espalhados entre mensagens, anotações e a memória da equipe. Isso gera retrabalho e risco de esquecer algo."

> "A nossa proposta não muda o jeito como o cliente chega: a conversa continua sendo a porta de entrada. A diferença é que a atendente envia um link de formulário. O cliente preenche, e isso vira um ticket. A partir daí o pedido segue em uma central: a equipe confere, separa, entrega e registra o pagamento, tudo no mesmo lugar."

---

## 1:15 - 3:30 | As partes do sistema

Em cada slide, fale o problema numa frase e a solução noutra. Não descreva telas: elas aparecem na demonstração.

**Slide 3 - A operação em uma visão (B, 20 s)**

> "Primeiro, o painel. Em vez de procurar em várias conversas, a equipe abre o sistema e vê o que pede atenção: pedidos em andamento, valores a receber e produtos perto do vencimento."

**Slide 4 - Cada pedido tem uma etapa (B, 20 s)**

> "Cada pedido passa por etapas: novo, em análise, separação, pronto e concluído. Assim qualquer pessoa da equipe sabe em que ponto está o pedido, sem precisar perguntar para quem atendeu."

**Slide 5 - Personalizados (B, 25 s)**

> "As cestas e kits personalizados têm um cuidado a mais: o cliente descreve o que quer, a equipe faz o orçamento, e o pedido só avança depois que o orçamento é aprovado. Isso evita montar uma cesta que o cliente ainda não confirmou."

**Slide 6 - Lotes e validade (C, 25 s)**

> "Como a loja trabalha com produtos artesanais, a validade é crítica. O sistema registra cada lote com origem e validade e sempre sugere usar primeiro o que vence antes. Com até 15 dias o lote entra em atenção, e com até 7 dias ele é bloqueado para venda online."

**Slide 7 - Fiado (C, 25 s)**

> "Alguns clientes compram a prazo, o chamado fiado, e é fácil perder o controle de quem deve e até quando. No sistema, a venda a prazo vira uma conta com data de vencimento. Neste exemplo, uma venda de R$ 276,00 recebe um pagamento de R$ 100,00 e fica com saldo de R$ 176,00."

**Slide 8 - Base de dados (C, 30 s)**

> "Por trás de tudo isso, modelamos uma base de dados com 29 tabelas, organizadas em atendimento, estoque e compras, e financeiro, com relações e colunas documentadas no dicionário de dados e no diagrama."

*Para a professora:* "O modelo foi validado separadamente. O protótipo guarda os dados no próprio navegador, para que a loja teste sem instalar nada. Conectar ao banco é a próxima etapa."

> "Agora vamos mostrar tudo isso funcionando no site."

---

## 3:30 - 8:00 | Demonstração: a vida de um pedido (B)

### Clique 1 - Painel (20 s)

Ação: nenhuma. Só aponte para a tela inicial.

> "Este é o painel. A equipe vê de cara os pedidos em andamento, o que falta receber e os alertas, como este queijo bloqueado por validade."

### Clique 2 - O cliente faz o pedido (1 min 15 s)

Ação: **Compartilhar formulário** → abrir o link do WhatsApp → preencher só o essencial:

- Nome: `Cliente Demonstração`
- Contato: `EXEMPLO`
- Data: `06/11/2026`
- 1 produto
- Pagamento: Pix

Ação: **Enviar**.

> "A atendente manda este link na conversa. O cliente escolhe os produtos, que vêm do catálogo oficial da loja, a data e o pagamento. Ao enviar, ele recebe um protocolo, e o pedido já aparece para a equipe, sem ninguém copiar nada da conversa."

### Clique 3 - A equipe acompanha (45 s)

Ação: abrir o ticket pelo protocolo e avançar uma ou duas etapas.

> "Cada pedido tem uma etapa: novo, análise, separação, pronto e concluído. Na separação, o sistema já indica de qual lote tirar o produto: sempre o de validade mais próxima, entre os liberados."

### Clique 4 - Entrega e baixa no estoque (1 min)

Ação: abrir `ES-1045` (Pousada Ipê, já Pronto) e **Concluir**. Ir para a aba Estoque.

> "Este pedido da Pousada Ipê está pronto. Ao concluir, o estoque baixa sozinho e uma única vez: o queijo `QMC-1101` passa de 26 para 22 unidades. Repare que o lote vencendo fica bloqueado para venda online."

### Clique 5 - Fiado (1 min)

Ação: em **Financeiro**, abrir a conta da Pousada Ipê e registrar **R$ 100,00**.

> "Foi uma venda a prazo, então virou uma conta a receber de R$ 276,00 com vencimento. A pousada pagou R$ 100,00, e o saldo cai para R$ 176,00. O painel se atualiza junto. Acabou o caderno de fiado."

> "Esse foi o caminho completo de um pedido. O sistema tem também fluxo de cestas personalizadas, perfis de acesso e cadastro de produtores, que podemos mostrar nas perguntas."

---

## 8:00 - 10:00 | Fechamento (C)

**Slide 9 - O que já podemos validar** (30 s)

> "Na demonstração, vimos o formulário gerar o ticket, o quadro acompanhar o pedido, a conclusão atualizar os lotes e o pagamento reduzir o saldo. Na próxima etapa entram o banco de dados real, o login por perfil e as integrações."

**Slide 10 - Validação** (1 min 30 s)

> "Para fechar, precisamos da ajuda de vocês em quatro pontos."

1. Falta alguma informação no formulário?
2. Quem aprova orçamento e venda a prazo?
3. A conclusão é a entrega ou a expedição?
4. O que precisa entrar na primeira versão?

> "Obrigado! O link fica com vocês para testarem com calma."

---

## Ficou de fora: mostrar só se perguntarem

Saiba onde está cada item, para abrir em segundos durante as perguntas.

| Se perguntarem sobre... | Mostre |
| --- | --- |
| Cestas e kits | **Personalizados** → `ES-1046` (Clara) → aprovar orçamento |
| Quem pode fazer o quê | Trocar o perfil no cabeçalho para **Atendimento & Comercial**: não conclui pedido |
| Produtores parceiros | Perfil **Família Oliveira** (fictício): não vê clientes nem valores |
| Validade | **Estoque**: `QMC-1026` bloqueado × `QMC-1101` liberado (atenção com 15 dias, bloqueio com 7) |
| Catálogo | **Catálogo** com filtros e fotos do site oficial |
| Recompra | Histórico do **Empório Raízes** |
| Banco de dados (professora) | `database/` e `docs/DICIONARIO_DE_DADOS.md` |
| Testes (professora) | Testes automatizados (`npm test`) rodam antes de cada publicação |

## Respostas de uma frase

- **"Já manda mensagem no WhatsApp?"** Ainda não. A equipe compartilha o link, e a integração é uma etapa futura.
- **"Os dados são reais?"** Não. São exemplos fictícios, só os produtos vêm do site oficial.
- **"Por que protótipo e não o sistema?"** Para validar as regras antes de investir no backend: mudar uma tela é barato, mudar o banco depois é caro.
- **"Calcula lucro?"** Ainda não. Isso precisa dos custos e despesas da empresa.

## Se der errado

- **O tempo apertou:** corte o clique 3 (avançar etapas). A história continua fazendo sentido.
- **Os números não batem:** **Mais opções > Reiniciar simulação**.
- **O site não abre:** use o kit offline `INICIAR.html`.
