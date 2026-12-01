# Roteiro de fala - apresentação para a professora e a Encantos da Serra

Duração: cerca de 15 minutos de apresentação, mais 5 a 10 de perguntas.
O roteiro usa três apresentadores (A, B e C). Ajuste os nomes e a divisão ao grupo.

Este roteiro fala com dois públicos ao mesmo tempo:

- **A cliente** quer saber se o sistema resolve a rotina dela: pedidos, validade, fiado.
- **A professora** quer ver método: levantamento de requisitos, modelagem de dados, protótipo e validação.

Por isso, cada bloco começa pelo problema do negócio e termina com a decisão técnica que o resolve.

---

## Antes de começar (checklist)

- [ ] Abrir o site: https://pwdro2brb.github.io/encantos-da-serra-erp/
- [ ] Em **Mais opções > Reiniciar simulação**, deixar tudo no estado inicial (perfil Administrador Geral).
- [ ] Deixar o PowerPoint aberto em outra janela (`apresentacao/Encantos_da_Serra.pptx`).
- [ ] Plano B sem internet: abrir `INICIAR.html` do kit offline. Nesse caso, algumas fotos aparecem só com a inicial do produto.
- [ ] Zoom do navegador em 110% a 125% para o projetor.
- [ ] Combinar quem passa os slides e quem opera o site.

---

## Parte 1 - Slides (cerca de 4 min)

### Slide 1 - Capa (A, 30 s)

> "Boa tarde, professora. Boa tarde, [nome da responsável da Encantos da Serra]. Somos o Grupo G4. Hoje vamos apresentar o protótipo de um sistema de gestão de pedidos pensado para a rotina da Encantos da Serra. A ideia não é mostrar um produto pronto, e sim um protótipo para validar com vocês se o fluxo corresponde ao dia a dia da loja, antes de construir a versão definitiva."

### Slide 2 - O caminho do pedido (A, 45 s)

> "Hoje o pedido começa numa conversa de WhatsApp ou Instagram, e muita informação fica espalhada nessa conversa. A nossa proposta é: a conversa continua sendo a porta de entrada, mas a equipe envia um link de formulário. O cliente preenche e isso vira um ticket, um pedido estruturado, que a equipe confere, separa, entrega e recebe."

*Para a professora:* "Esse fluxo saiu do levantamento de requisitos com a empresa e está documentado no `ESCOPO.md`."

### Slides 3 a 7 - Visão geral (B, 1 min 30 s)

Passe rápido: esses temas aparecem ao vivo no site em seguida.

> "Em resumo, o sistema tem um painel com o que precisa de atenção, um quadro com a etapa de cada pedido, um fluxo próprio para cestas e kits personalizados, um controle de lotes por validade e o controle do fiado, com saldo e vencimento. Em vez de explicar cada um no slide, vamos mostrar funcionando."

### Slide 8 - Base de dados (C, 1 min)

> "Por trás das telas, modelamos uma base de dados com 29 tabelas, divididas em atendimento, estoque e compras, e financeiro. Ela tem relações e colunas documentadas no dicionário de dados e no diagrama."

*Para a professora:* "O SQL e o dicionário foram validados separadamente. O protótipo ainda guarda os dados no navegador, para que a cliente possa testar sem instalar nada. Conectar ao banco é a próxima etapa."

> "Agora vamos para o site."

---

## Parte 2 - Demonstração ao vivo (cerca de 8 min)

Quem opera: **B**. Quem narra: **A**, ou o próprio B.

### 1. Painel (45 s)

Ação: mostrar a tela inicial e clicar no sino de alertas.

> "Este é o painel. Logo de cara a equipe vê os pedidos em andamento, quanto há para receber e os alertas, como este lote de provolone bloqueado por validade. Os números são exemplos, não dados reais da loja."

### 2. Formulário do cliente (1 min 30 s)

Ação: **Compartilhar formulário** → abrir o link do WhatsApp → preencher:

- Nome: `Cliente Demonstração`
- Contato: `EXEMPLO`
- Data desejada: `06/11/2026`
- Um produto
- Pagamento: Pix

Ação: enviar e abrir o ticket pelo protocolo.

> "Cada canal tem o seu link, então sabemos de onde veio o pedido. O cliente escolhe os produtos do catálogo, que é baseado no site oficial da Encantos da Serra, informa a data e a forma de pagamento. Ao enviar, ele recebe um protocolo, e o pedido já aparece para a equipe, sem ninguém precisar copiar nada da conversa."

### 3. Quadro de pedidos (1 min)

Ação: abrir o pedido criado e avançar as etapas.

> "Cada pedido passa por novo, em análise, separação, pronto e concluído. Na separação, o sistema já sugere de qual lote tirar o produto e qual embalagem usar."

### 4. Personalizados (1 min)

Ação: em **Personalizados**, abrir `ES-1046` (Clara) e registrar a aprovação do orçamento.

> "Cestas e kits têm um fluxo próprio. O pedido guarda a ideia do cliente, e só avança depois que o orçamento é aprovado. Isso evita montar uma cesta que o cliente ainda não confirmou."

### 5. Estoque e validade (1 min)

Ação: em **Estoque**, comparar `QMC-1026` (bloqueado) com `QMC-1101` (liberado).

> "Como a loja trabalha com queijos e produtos artesanais, a validade é crítica. A regra é sempre usar primeiro o lote liberado com a menor validade. Com até 15 dias, o lote fica em atenção. Com até 7 dias, ele é bloqueado para venda online."

*Perguntar à cliente:* "Esse prazo de 7 dias faz sentido para vocês?"

### 6. Conclusão e baixa de estoque (1 min)

Ação: abrir `ES-1045` (Pousada Ipê, Pronto, R$ 276,00 a prazo, vencimento 12/11/2026) e concluir. Voltar ao Estoque.

> "Ao concluir, o estoque baixa automaticamente, uma única vez: o `QMC-1101` passa de 26 para 22 unidades e o `SAL-1029` de 17 para 15."

### 7. Fiado / financeiro (1 min)

Ação: em **Financeiro**, abrir a conta da Pousada Ipê e registrar R$ 100,00.

> "Como foi uma venda a prazo, gerou uma conta a receber de R$ 276,00. A pousada pagou R$ 100,00, então o saldo cai para R$ 176,00, com o vencimento registrado. O painel se atualiza junto."

### 8. Perfis de acesso (opcional, 45 s)

Ação: trocar o perfil no cabeçalho para **Atendimento & Comercial** e mostrar que a conclusão do pedido fica bloqueada. Depois trocar para **Família Oliveira** (produtor fictício).

> "Cada pessoa vê só o que precisa. O atendimento não conclui a entrega, isso fica com a expedição. E um produtor parceiro vê os produtos dele, sem nomes de clientes nem valores."

*Para a professora:* "É um controle de acesso por perfil, simulado no protótipo. No sistema final, ele fica no servidor."

---

## Parte 3 - Fechamento e validação (cerca de 3 min)

### Slide 9 - O que já podemos validar (C, 1 min)

> "Resumindo: o formulário gera o ticket, o quadro acompanha o pedido, o personalizado exige aprovação, a conclusão atualiza os lotes e o pagamento reduz o saldo. Na próxima etapa entram o banco de dados real, o login por perfil e as integrações."

### Slide 10 - Validação com os responsáveis (C, 2 min, conversa)

> "Para fechar, precisamos da ajuda de vocês para validar algumas regras."

Perguntas, anotando as respostas:

1. O formulário pede todas as informações necessárias para começar o atendimento?
2. Quem aprova pedidos personalizados e quais detalhes alteram o preço?
3. Quem autoriza fiado, com qual limite e quantos vencimentos?
4. A conclusão representa a entrega ou a expedição?
5. O bloqueio online com até 7 dias de validade está certo?
6. Quais produtos precisam de pesagem, refrigeração ou embalagem especial?
7. Qual é o mínimo real de atacado?
8. Quais módulos precisam entrar na primeira entrega?

> "Muito obrigado. O link do protótipo fica disponível para vocês testarem com calma. Estamos abertos a perguntas."

---

## Respostas rápidas para perguntas prováveis

**Cliente: "Já manda mensagem no WhatsApp sozinho?"**
Ainda não. Hoje a equipe compartilha o link na conversa. A integração automática é uma etapa futura.

**Cliente: "Esses dados são da loja?"**
Não. São exemplos fictícios e ficam só no navegador de quem está usando. Os produtos vêm do site oficial.

**Cliente: "Quanto custa e quando fica pronto?"**
Ainda é um protótipo de validação. Prazo e custo dependem dos módulos escolhidos na pergunta 8.

**Professora: "Por que um protótipo, e não o sistema direto?"**
Para validar regras de negócio (fiado, validade, aprovação) antes de investir no backend. Mudar uma tela é barato. Mudar o banco depois de pronto é caro.

**Professora: "Onde está o banco de dados?"**
O SQL, o dicionário de dados e o diagrama estão em `database/` e `docs/`. O protótipo não usa esse banco ainda, de propósito.

**Professora: "Como garantem que funciona?"**
Há testes automatizados (`npm test`) das regras de estoque, reservas, permissões e da API local. Eles rodam a cada atualização, antes de publicar o site.

**"Já calcula lucro?"**
Não. Lucro e DRE exigem custos e despesas que ainda precisam ser definidos com a empresa.

---

## Se algo der errado

- **O site não abre:** use o kit offline (`INICIAR.html`).
- **Os números não batem com o roteiro:** **Mais opções > Reiniciar simulação** e refaça o passo.
- **Acabou o tempo:** pule os passos 4 e 8 da demonstração e vá direto para o slide 10. As perguntas de validação são a parte mais importante para a cliente.
