# Roteiro de fala - apresentação de 8 minutos

Público: a professora e a Encantos da Serra. Apresentadores: A, B e C (troque pelos nomes).

## A ideia central

O site tem muita coisa, e em 8 minutos não dá para mostrar tudo. Então **a demonstração conta uma única história: a vida de um pedido**, do contato do cliente até o pagamento. Tudo que não faz parte dessa história fica de fora da apresentação e entra só se perguntarem.

| Tempo | Bloco | Quem |
| --- | --- | --- |
| 0:00 - 1:30 | Slides 1, 2 e 8: problema, proposta e base de dados | A |
| 1:30 - 6:00 | Site: a história de um pedido, em 5 cliques | B opera e fala |
| 6:00 - 8:00 | Slides 9 e 10: o que validar e perguntas | C |

Os slides 3 a 7 (painel, quadro, personalizados, lotes e fiado) **não são falados**: o site mostra tudo isso ao vivo. Passe por eles em 2 segundos ou oculte-os no PowerPoint.

---

## Antes de começar

- [ ] Abrir o site: https://pwdro2brb.github.io/encantos-da-serra-erp/
- [ ] **Mais opções > Reiniciar simulação**.
- [ ] Deixar já aberta, numa segunda aba, a tela **Estoque**, para não perder tempo navegando.
- [ ] Zoom do navegador em 110% a 125%.
- [ ] Plano B sem internet: `INICIAR.html` do kit offline.
- [ ] Ensaiar a demonstração com cronômetro pelo menos 2 vezes. Ela tem 4 min 30 s.

---

## 0:00 - 1:30 | Abertura (A)

**Slide 1 - Capa**

> "Boa tarde. Somos o Grupo G4 e vamos apresentar um protótipo de gestão de pedidos para a Encantos da Serra. É um protótipo de validação: queremos confirmar com vocês se o fluxo bate com a rotina da loja antes de construir o sistema definitivo."

**Slide 2 - O caminho do pedido**

> "Hoje o pedido nasce numa conversa de WhatsApp ou Instagram, e a informação fica espalhada. A nossa proposta mantém a conversa como porta de entrada, mas a equipe envia um link de formulário. O pedido vira um ticket organizado, que a equipe acompanha até a entrega e o pagamento."

**Slide 8 - Base de dados** (pule os slides 3 a 7)

> "Por trás disso, modelamos uma base com 29 tabelas, documentada no dicionário de dados e no diagrama. Agora vamos mostrar isso funcionando."

---

## 1:30 - 6:00 | Demonstração: a vida de um pedido (B)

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

## 6:00 - 8:00 | Fechamento (C)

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
