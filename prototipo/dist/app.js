/* Protótipo Encantos da Serra ERP · pedidos, estoque, financeiro e perfis simulados no navegador */
'use strict';
const E=ERP, O=ERP_OFFICIAL, KEY='encantos-erp-demo-v1', THEME_KEY='encantos-erp-tema';
let state;
try{
  state=JSON.parse(localStorage.getItem(KEY));
  if(state?.version!==1) state=E.seed();
}catch{
  state=E.seed();
}
if(!state.currentProfile) state.currentProfile='admin';
state=E.syncReservations(state);
if(state.catalogRevision!==O.revision){
  state=E.applyOfficialCatalog(state);
  try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}
}

/* Tema claro/escuro: preferência individual deste navegador. */
const readTheme=()=>{
  try{ return localStorage.getItem(THEME_KEY)==='dark'?'dark':'light'; }catch{ return 'light'; }
};
function applyTheme(theme){
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#1d140e':'#523420');
}
applyTheme(readTheme());

let filter='todos',query='',financeFilter='abertas',currentSlide=0,lastFocus=null;
let catalogFilter='todos',catalogSearch='',catalogSort='loja',catalogLimit=20;
const CATALOG_PAGE=20;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const date=d=>d?new Date(d+'T12:00:00').toLocaleDateString('pt-BR'):'A combinar';
const short=d=>date(d).slice(0,5);
const plural=(n,one,many)=>`${n} ${n===1?one:many}`;
const unitLabel=(n,u)=>['un','kg','g','ml'].includes(u)||Math.abs(n)===1?u:u+'s';
const fold=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLocaleLowerCase('pt-BR');
const customer=id=>state.customers.find(c=>c.id===id)||{name:'Cliente',type:'B2C',channel:'WhatsApp'};
const product=id=>state.products.find(p=>p.id===id)||state.products[0];
const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();

const currentProfile=()=>E.getProfile(state.currentProfile);
const can=action=>E.can(currentProfile(),action);
const canGo=r=>E.canAccessRoute(currentProfile(),r);
const ownsItem=(prof,i)=>prof.type!=='supplier'||Boolean(prof.associatedProductIds?.includes(i.productId));
const supplierProducts=prof=>(prof.associatedProductIds||[]).map(id=>product(id).name);

const paths={
  mountain:'M2 18 9 5l5 9 3-5 5 9H2Zm5-9 2 3 2-3',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  board:'M3 4h18v16H3zM9 4v16M15 4v16M5 8h2M11 8h2M17 8h2',
  spark:'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z',
  users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  box:'m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7.5 4.5l9 5',
  wallet:'M3 6h17v15H3V6Zm0 0V3h14v3M16 11h5v5h-5z',
  leaf:'M20 3c-12-2-18 4-14 12s17 3 14-12ZM4 21l12-13',
  arrow:'M4 12h16m-5-5 5 5-5 5',
  plus:'M12 5v14M5 12h14',
  search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  down:'m6 9 6 6 6-6',
  clock:'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  check:'m5 12 4 4L19 6',
  alert:'m12 3 10 18H2L12 3Zm0 6v5M12 17v.2',
  link:'m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 2 1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',
  close:'m6 6 12 12M6 18 18 6',
  play:'m8 4 13 8-13 8V4Z',
  refresh:'M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-14-6M4 12a8 8 0 0 0 14 6',
  menu:'M3 6h18M3 12h18M3 18h18',
  chart:'M4 19V5M4 19h17M9 15v-4M14 15V7M19 15v-7',
  message:'M21 12a9 9 0 0 1-9 9c-2 0-3-.5-4.5-1L3 21l1-4.5A9 9 0 1 1 21 12Z',
  receipt:'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm4 5h6M9 12h6',
  lock:'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7 4v3M7 11V7a5 5 0 0 1 10 0v4',
  compass:'m14.8 9.2-2.3 5.6-5.6 2.3 2.3-5.6 5.6-2.3ZM12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z',
  shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  terminal:'M4 17l6-5-6-5m8 10h8',
  share:'M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13',
  copy:'M9 9h11v11H9zM5 15H4V4h11v1',
  moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
  sun:'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0'
};

function icon(name){
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]||paths.box}"/></svg>`;
}

const statuses={
  novo:['Marco Zero (Novo)','blue'],
  analise:['Curadoria (Análise)','amber'],
  separacao:['Na Tulha (Separação)','purple'],
  pronto:['Pronto na Porteira','green'],
  concluido:['Entregue com Encanto','gray'],
  cancelado:['Cancelado','red']
};
const STAGES=['novo','analise','separacao','pronto','concluido'];
const stageShort={novo:'Marco Zero',analise:'Curadoria',separacao:'Na Tulha',pronto:'Na Porteira',concluido:'Entregue'};
const ROUTE_LABELS={'visao-geral':'Visão geral',catalogo:'Catálogo',pedidos:'Pedidos',personalizados:'Personalizados',clientes:'Clientes',estoque:'Estoque',financeiro:'Financeiro',fornecedores:'Produção',empresa:'Sobre a empresa',apresentacao:'Apresentação',api:'Console da API'};
const PAYMENT_LABELS={pix:'Pix',dinheiro:'Dinheiro',cartao:'Cartão',transferencia:'Transferência',fiado:'A prazo'};

function badge(s){
  const t=statuses[s]||[s,'gray'];
  return `<span class="badge ${t[1]}">${t[0]}</span>`;
}

function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify(state));
  }catch{
    toast('O navegador não permitiu salvar. Os dados ficam nesta sessão.');
  }
}

function toast(t){
  $('#toast').textContent=t;
  $('#toast').classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4500);
}

function go(route){ location.hash='/'+route; }
function route(){ return (location.hash.slice(1).split('?')[0]||'/visao-geral').replace(/^\//,''); }

function getOrders(kind){
  let list=E.filterOrdersForProfile(state, currentProfile()).filter(o=>o.status!=='cancelado');
  if(kind) list=list.filter(o=>o.kind===kind);
  return list;
}

function pageHeading(kicker,title,sub,buttons=''){
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="subtitle">${sub}</p></div>${buttons?`<div class="actions">${buttons}</div>`:''}</div>`;
}

function button(text,action,ico='plus',cls='primary',extra=''){
  return `<button class="btn ${cls}" data-action="${action}" ${extra}>${icon(ico)}${text}</button>`;
}

function metric(title,value,foot,ico){
  return `<div class="metric"><div class="metric-top">${title}${icon(ico)}</div><div class="metric-value money">${value}</div><div class="metric-foot">${foot}</div></div>`;
}

/* Nomes dos perfis responsáveis por uma ação, sem o administrador. */
function actionOwners(action){
  const ids=(E.ACTIONS[action]?.profiles||[]).filter(id=>id!=='admin');
  return ids.map(id=>E.getProfile(id).name).join(' ou ')||'Administrador Geral';
}

function getNavigationForProfile(prof){
  const allNav=[
    ['visao-geral','grid','Visão geral'],
    ['catalogo','leaf','Catálogo'],
    ['pedidos','board','Pedidos'],
    ['personalizados','spark','Personalizados'],
    ['clientes','users','Clientes'],
    ['estoque','box','Estoque'],
    ['financeiro','wallet','Financeiro'],
    ['fornecedores','compass','Produção'],
    ['empresa','mountain','Sobre a empresa'],
    ['api','terminal','Console da API']
  ];

  if(prof.id==='cliente_b2b'){
    return [
      ['visao-geral','grid','Painel B2B'],
      ['catalogo','leaf','Catálogo Atacado'],
      ['pedidos','board','Meus Pedidos'],
      ['financeiro','wallet','Minhas Faturas & Fiado'],
      ['empresa','mountain','Sobre a Empresa']
    ];
  }
  if(prof.id==='produtor'){
    return [
      ['visao-geral','grid','Painel do Produtor'],
      ['estoque','box','Remessas & Lotes'],
      ['fornecedores','compass','Minha Capacidade'],
      ['catalogo','leaf','Catálogo Oficial'],
      ['empresa','mountain','Sobre a Empresa']
    ];
  }
  if(prof.id==='atendimento'){
    return [
      ['visao-geral','grid','Visão geral'],
      ['catalogo','leaf','Catálogo'],
      ['pedidos','board','Pedidos'],
      ['personalizados','spark','Personalizados'],
      ['clientes','users','Clientes'],
      ['empresa','mountain','Sobre a empresa'],
      ['api','terminal','Console da API']
    ];
  }
  if(prof.id==='estoque'){
    return [
      ['visao-geral','grid','Visão geral'],
      ['estoque','box','Estoque & Lotes'],
      ['pedidos','board','Separação & Expedição'],
      ['fornecedores','compass','Produtores'],
      ['api','terminal','Console da API']
    ];
  }
  if(prof.id==='financeiro'){
    return [
      ['visao-geral','grid','Visão geral'],
      ['financeiro','wallet','Financeiro & Fiado'],
      ['pedidos','board','Pedidos & Faturamento'],
      ['clientes','users','Clientes & Crédito'],
      ['api','terminal','Console da API']
    ];
  }
  if(prof.id==='compras'){
    return [
      ['visao-geral','grid','Visão geral'],
      ['fornecedores','compass','Produtores & Compras'],
      ['estoque','box','Estoque & Reposição'],
      ['catalogo','leaf','Catálogo'],
      ['empresa','mountain','Sobre a empresa']
    ];
  }
  return allNav;
}

/* Alertas visíveis para o perfil ativo (mesma base para o sino e para o painel). */
function alertData(prof){
  const lots=E.filterLotsForProfile(state,prof).filter(l=>l.qty>0);
  return {
    blockedLots:lots.filter(l=>E.days(l.expiry)<=7),
    attentionLots:lots.filter(l=>E.days(l.expiry)>7&&E.days(l.expiry)<=15),
    lateReceivables:E.filterReceivablesForProfile(state,prof).filter(r=>E.balance(r)>0&&E.days(r.due)<0),
    pendingCustom:E.can(prof,'pedido.aprovar')?getOrders('personalizado').filter(o=>!o.approved&&!['concluido','cancelado'].includes(o.status)):[]
  };
}
const alertCount=data=>Object.values(data).reduce((a,list)=>a+list.length,0);

function alertRows(prof,data){
  const rows=[];
  const lotLink=canGo('estoque')?`<button class="text-link" data-action="navigate" data-route="estoque">Conferir lote ${icon('arrow')}</button>`:'';
  data.blockedLots.forEach(l=>rows.push(`<div class="alert-row"><div class="alert-symbol red">${icon('alert')}</div><div><strong>Lote no limite de validade (até 7 dias)</strong><p>${esc(product(l.productId).name)} · ${esc(l.code)}<br>Vence em ${short(l.expiry)} · ${l.qty} un. bloqueadas para pedidos online</p>${lotLink}</div></div>`));
  data.attentionLots.forEach(l=>rows.push(`<div class="alert-row"><div class="alert-symbol">${icon('clock')}</div><div><strong>Lote em atenção (até 15 dias)</strong><p>${esc(product(l.productId).name)} · ${esc(l.code)}<br>Vence em ${short(l.expiry)} · priorize na separação (FEFO)</p>${lotLink}</div></div>`));
  data.lateReceivables.forEach(r=>rows.push(`<div class="alert-row"><div class="alert-symbol red">${icon('wallet')}</div><div><strong>${prof.type==='client'?'Fatura vencida':'Conta vencida'}</strong><p>Pedido ${esc(r.orderId)}${prof.type==='client'?'':' · '+esc(customer(r.customerId).name)}<br>Venceu em ${short(r.due)} · saldo de ${money(E.balance(r))}</p>${canGo('financeiro')?`<button class="text-link" data-action="navigate" data-route="financeiro">Ver no financeiro ${icon('arrow')}</button>`:''}</div></div>`));
  data.pendingCustom.forEach(o=>rows.push(`<div class="alert-row"><div class="alert-symbol">${icon('spark')}</div><div><strong>Orçamento aguardando aprovação</strong><p>${esc(o.id)} · ${esc(customer(o.customerId).name)}<br>Entrega desejada em ${short(o.delivery)}</p><button class="text-link" data-action="order" data-id="${o.id}">Abrir pedido ${icon('arrow')}</button></div></div>`));
  return rows;
}

function alertsModal(){
  const prof=currentProfile(), rows=alertRows(prof,alertData(prof));
  openModal(
    modalHead('ALERTAS DO PERFIL',esc(prof.name))+
    (rows.length?`<div class="alert-list">${rows.join('')}</div>`:'<div class="empty">Nenhum alerta para este perfil no momento.</div>')+
    `<p class="subtitle">Validade calculada na data de referência da demonstração (${date(E.TODAY)}).</p>`
  );
}

function shell(content,r){
  const prof=currentProfile();
  const nav=getNavigationForProfile(prof);
  const openCount=getOrders().filter(o=>!['concluido','cancelado'].includes(o.status)).length;
  const alerts=alertCount(alertData(prof));
  const dark=document.documentElement.dataset.theme==='dark';
  const apiLink=nav.find(([id])=>id==='api');
  const navLink=([id,ico,label])=>`
    <a class="nav-item" href="#/${id}"${id===r?' aria-current="page"':''}>
      ${icon(ico)}${label}
      ${id==='pedidos'?`<span class="nav-count" title="${plural(openCount,'pedido em aberto','pedidos em aberto')}">${openCount}</span>`:''}
    </a>`;

  return `
  <button class="skip-link" data-action="skip">Pular para o conteúdo</button>
  <header class="site-header">
    <div class="header-bar">
      <a class="brand" href="#/visao-geral">
        ${officialLogo('brand-logo')}
        <div class="brand-name">
          Encantos da Serra
          <small>ESTRADA REAL · ERP</small>
        </div>
      </a>
      ${prof.type==='client'?customerHeaderContacts():''}
      <div class="header-actions">
        <button class="role-badge-pill" data-action="switch-profile" title="Alternar perfil" aria-label="Alternar perfil. Perfil ativo: ${esc(prof.name)}">
          ${icon('users')}<span>${esc(prof.name)}</span>
        </button>
        <button class="header-button bell" data-action="alerts" aria-label="${alerts?plural(alerts,'alerta','alertas')+' para este perfil':'Nenhum alerta para este perfil'}">
          ${icon('bell')}${alerts?`<span class="bell-count" aria-hidden="true">${alerts}</span>`:''}
        </button>
        <button class="header-button menu-toggle" data-action="menu" aria-label="Menu principal" aria-expanded="false" aria-controls="main-menu">${icon('menu')}</button>
      </div>
    </div>
    <nav class="site-nav" id="main-menu" aria-label="Menu principal">
      ${nav.filter(([id])=>id!=='api').map(navLink).join('')}
      <details class="more-options">
        <summary class="nav-item">Mais opções</summary>
        <div class="more-options-panel">
          ${can('pedido.criar')?`<button class="nav-item" data-action="share-form">${icon('share')}Compartilhar formulário</button>`:''}
          ${apiLink?navLink(apiLink):''}
          <button class="nav-item" data-action="view-rbac">${icon('shield')}Matriz de Permissões</button>
          <a class="nav-item" href="#/apresentacao">${icon('play')}Apresentação executiva</a>
          <button class="nav-item" data-action="toggle-theme" aria-pressed="${dark}">${icon(dark?'sun':'moon')}${dark?'Tema claro':'Tema escuro'}</button>
          <button class="nav-item" data-action="reset">${icon('refresh')}Reiniciar simulação</button>
        </div>
      </details>
    </nav>
  </header>

  <main class="main" id="conteudo" tabindex="-1">
    <div class="content">
      ${content}
      <footer class="page-footer">
        <span>Circuito da Estrada Real · Feito para valorizar quem produz e encantar quem recebe.</span>
        <span>Projeto de Engenharia da Computação · ERP Encantos da Serra</span>
      </footer>
    </div>
  </main>`;
}

function customerHeaderContacts(){
  return `<address class="header-contacts" aria-label="Contato do Empório">${officialContactItems()}</address>`;
}

/* TELA DE ACESSO RESTRITO / PERMISSÃO NEGADA (403) */
function forbiddenPage(prof, requestedRoute){
  return `
  <section class="forbidden-screen">
    <div class="forbidden-icon">${icon('lock')}</div>
    <div class="eyebrow">SEGURANÇA & GOVERNANÇA DE DADOS (403)</div>
    <h2>Acesso restrito ao módulo</h2>
    <p>
      O perfil ativo <strong>${esc(prof.name)}</strong> (<em>${esc(prof.role)}</em>) não possui permissão para acessar o módulo <code>#/${esc(requestedRoute)}</code>.
    </p>
    <div class="forbidden-box">
      <strong>Restrições ativas para este perfil:</strong>
      <ul>${prof.restricoes.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
      <p class="forbidden-note">
        Dados estratégicos de estoque, custos de terceiros e finanças do empório ficam isolados de perfis externos ou com escopo restrito.
      </p>
    </div>
    <div class="actions forbidden-actions">
      <button class="btn primary" data-action="navigate" data-route="visao-geral">Voltar para o painel permitido</button>
      <button class="btn soft" data-action="view-rbac">${icon('shield')} Consultar matriz de permissões</button>
    </div>
  </section>`;
}

function orderRows(orders){
  const supplier=currentProfile().type==='supplier';
  return orders.map(o=>{
    const c=customer(o.customerId);
    const hasRes=o.reservations?.length>0;
    const name=supplier?'Cliente protegido':c.name;
    const meta=supplier?'Dados do cliente ocultos':`${c.type} · ${c.city||'Minas Gerais'}`;
    return `<tr>
      <td><button class="text-link" data-action="order" data-id="${o.id}"><strong>${o.id}</strong></button></td>
      <td>
        <div class="customer-cell">
          <div class="avatar">${supplier?icon('lock'):esc(initials(name))}</div>
          <div>
            <strong>${esc(name)}</strong>
            <span class="cell-muted">${esc(meta)}</span>
          </div>
        </div>
      </td>
      <td><span class="ticket-channel">${esc(o.channel)}</span></td>
      <td>${badge(o.status)} ${hasRes?'<span class="badge reserve">🔒 Reservado</span>':''}</td>
      <td class="money"><strong>${supplier?'—':money(E.total(o))}</strong></td>
      <td>${short(o.delivery)}</td>
    </tr>`;
  }).join('');
}

function activityFor(prof){
  if(prof.type==='internal') return state.activity.slice(0,5);
  return getOrders().slice(0,5).map(o=>{
    const units=o.items.filter(i=>ownsItem(prof,i)).reduce((a,i)=>a+i.qty,0);
    return {
      title:`Pedido ${o.id} · ${statuses[o.status]?.[0]||o.status}`,
      detail:prof.type==='supplier'?plural(units,'unidade do seu produto','unidades do seu produto'):`${plural(o.items.length,'item','itens')} · ${money(E.total(o))}`,
      date:o.date
    };
  });
}

function dashboard(){
  const prof=currentProfile();
  const supplier=prof.type==='supplier';
  const ordersList=getOrders();
  const active=ordersList.filter(o=>o.status!=='concluido');
  const fresh=active.filter(o=>o.status==='novo');
  const userLots=E.filterLotsForProfile(state, prof);
  const userReceivables=E.filterReceivablesForProfile(state, prof);
  const openReceivables=userReceivables.filter(r=>E.balance(r)>0);
  const alerts=alertData(prof);
  const low=E.lowStock(state);
  const sumBalance=list=>money(list.reduce((a,r)=>a+E.balance(r),0));
  const paid=userReceivables.reduce((a,r)=>a+r.payments.reduce((n,p)=>n+p.amount,0),0);
  const todayTotal=ordersList.filter(o=>o.completedAt===E.TODAY).reduce((a,o)=>a+E.total(o),0);
  const units=o=>o.items.filter(i=>ownsItem(prof,i)).reduce((a,i)=>a+i.qty,0);
  const stageTotals=STAGES.map(s=>ordersList.filter(o=>o.status===s).reduce((a,o)=>a+(supplier?units(o):E.total(o)),0));
  const max=Math.max(...stageTotals,1);
  const fmt=v=>supplier?plural(v,'un.','un.'):money(v);
  const productNames=supplierProducts(prof).map(esc).join(', ');

  let bannerNotice='';
  let metricsSection='';

  if(prof.type==='client'){
    const delivered=ordersList.filter(o=>o.status==='concluido');
    bannerNotice=`
    <div class="portal-welcome-card">
      <div class="portal-welcome-head">
        <h2>Área do parceiro comercial B2B · ${esc(prof.name)}</h2>
        <span class="badge green">Portal B2B (simulado)</span>
      </div>
      <p>Você acompanha os pedidos da sua empresa, o catálogo e as faturas com vencimento acordado. Dados de fornecedores, estoques internos e outros clientes ficam resguardados.</p>
    </div>`;
    metricsSection=`
    <div class="metrics">
      ${metric('Meus pedidos ativos',active.length,`${plural(fresh.length,'pedido','pedidos')} no Marco Zero aguardando confirmação`,'board')}
      ${metric('Total já entregue',money(delivered.reduce((a,o)=>a+E.total(o),0)),plural(delivered.length,'pedido concluído','pedidos concluídos'),'chart')}
      ${metric('Minhas faturas a pagar',sumBalance(openReceivables),plural(openReceivables.length,'fatura a prazo em aberto','faturas a prazo em aberto'),'wallet')}
      ${metric('Recompra rápida',delivered.length?plural(delivered.length,'pedido','pedidos'):'Sem pedidos','Abra um pedido entregue e use Solicitar recompra','leaf')}
    </div>`;
  } else if(supplier){
    bannerNotice=`
    <div class="portal-welcome-card">
      <div class="portal-welcome-head">
        <h2>Extranet do produtor · ${esc(prof.name)}</h2>
        <span class="badge amber">Produtor fictício</span>
      </div>
      <p>Visão restrita às remessas atribuídas a você nesta simulação. O estoque de outros produtores, os clientes e o financeiro do empório ficam inacessíveis.</p>
    </div>
    <div class="segregated-banner">
      ${icon('shield')}
      <div>
        <strong>Privacidade e segregação de dados ativas:</strong>
        você visualiza somente lotes e pedidos com <strong>${productNames}</strong> (${plural(userLots.length,'lote','lotes')} no empório). Valores de venda e dados de clientes ficam ocultos.
      </div>
    </div>`;
    metricsSection=`
    <div class="metrics">
      ${metric('Remessas em andamento',active.length,`${plural(active.length,'pedido','pedidos')} com o seu produto`,'board')}
      ${metric('Minhas peças no empório',userLots.reduce((a,l)=>a+l.qty,0),'Saldo físico dos lotes atribuídos a você','box')}
      ${metric('Capacidade mensal','124 / 180 un.','Valor ilustrativo: 69% da cota comprometida','compass')}
      ${metric('Lotes em atenção',alerts.blockedLots.length+alerts.attentionLots.length,`${plural(alerts.blockedLots.length,'lote','lotes')} no limite de 7 dias`,'alert')}
    </div>`;
  } else if(prof.id==='estoque'){
    metricsSection=`
    <div class="metrics">
      ${metric('Pedidos em separação',ordersList.filter(o=>['separacao','pronto'].includes(o.status)).length,'Aguardando picking, embalagem ou entrega','board')}
      ${metric('Peças no almoxarifado',userLots.reduce((a,l)=>a+l.qty,0),'Saldo físico total nas câmaras e prateleiras','box')}
      ${metric('Alocadas em reserva',userLots.reduce((a,l)=>a+(l.reserved||0),0),'Unidades reservadas com soft-lock','lock')}
      ${metric('Atenção ao vencimento',alerts.blockedLots.length+alerts.attentionLots.length,`${plural(alerts.blockedLots.length,'lote','lotes')} com até 7 dias de validade`,'alert')}
    </div>`;
  } else if(prof.id==='atendimento'){
    metricsSection=`
    <div class="metrics">
      ${metric('Pedidos em andamento',active.length,`${plural(fresh.length,'pedido','pedidos')} no Marco Zero aguardando contato`,'board')}
      ${metric('Orçamentos a aprovar',alerts.pendingCustom.length,'Personalizados aguardando aprovação','spark')}
      ${metric('Prontos para entrega',ordersList.filter(o=>o.status==='pronto').length,'Aguardando confirmação da expedição','check')}
      ${metric('Clientes na carteira',state.customers.length,plural(state.customers.filter(c=>c.type==='B2B').length,'cliente comercial (B2B)','clientes comerciais (B2B)'),'users')}
    </div>`;
  } else if(prof.id==='financeiro'){
    metricsSection=`
    <div class="metrics">
      ${metric('A receber (fiado/prazo)',sumBalance(openReceivables),plural(openReceivables.length,'conta em aberto','contas em aberto'),'wallet')}
      ${metric('Em atraso',sumBalance(alerts.lateReceivables),`<b>${plural(alerts.lateReceivables.length,'conta vencida','contas vencidas')}</b>`,'alert')}
      ${metric('Recebimentos registrados',money(paid),'Pix, cartão, dinheiro e transferência','check')}
      ${metric('Concluído hoje',money(todayTotal),'Pedidos entregues na data de referência','chart')}
    </div>`;
  } else if(prof.id==='compras'){
    metricsSection=`
    <div class="metrics">
      ${metric('Abaixo do mínimo',low.length,low.length?low.map(p=>esc(p.name)).join(', '):'Nenhum produto estocado abaixo do mínimo','box')}
      ${metric('Lotes em atenção',alerts.blockedLots.length+alerts.attentionLots.length,'Validade em até 15 dias','alert')}
      ${metric('Unidades em estoque',userLots.reduce((a,l)=>a+l.qty,0),plural(new Set(userLots.map(l=>l.productId)).size,'produto estocado','produtos estocados')+' na simulação','chart')}
      ${metric('Produtores citados',O.producers.filter(p=>p.evidence!=='ficticio').length,'Marcas e produção citadas no catálogo','compass')}
    </div>`;
  } else {
    metricsSection=`
    <div class="metrics">
      ${metric('Pedidos em andamento',active.length,`${plural(fresh.length,'pedido','pedidos')} no Marco Zero aguardando curadoria`,'board')}
      ${metric('Concluído na rota',money(todayTotal),'Pedidos entregues na data de referência','chart')}
      ${metric('A receber (fiado/prazo)',sumBalance(openReceivables),`<b>${plural(alerts.lateReceivables.length,'conta vencida','contas vencidas')}</b> · vendas a prazo acompanhadas`,'wallet')}
      ${metric('Atenção ao estoque',alerts.blockedLots.length+low.length,`${plural(alerts.blockedLots.length,'lote','lotes')} no limite de 7 dias · ${plural(low.length,'produto','produtos')} abaixo do mínimo`,'box')}
    </div>`;
  }

  const showOrders=supplier||canGo('pedidos');
  const ordersPanel=showOrders?`
      <section class="panel">
        <div class="panel-head">
          <h2>${supplier?'Pedidos com o seu produto':'Pedidos recentes na rota'}</h2>
          ${canGo('pedidos')?`<button class="text-link" data-action="navigate" data-route="pedidos">Ver todos os pedidos ${icon('arrow')}</button>`:''}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Pedido</th><th>Cliente</th><th>Origem</th><th>Etapa</th><th>Valor</th><th>Entrega</th></tr>
            </thead>
            <tbody>
              ${orderRows(ordersList.slice(0,5))||'<tr><td colspan="6"><div class="empty">Nenhum pedido para este perfil.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </section>`:`
      <section class="panel">
        <div class="panel-head">
          <div><h2>Reposição sugerida</h2><p class="subtitle">Produtos estocados com saldo liberado abaixo do mínimo</p></div>
          ${canGo('estoque')?`<button class="text-link" data-action="navigate" data-route="estoque">Abrir estoque ${icon('arrow')}</button>`:''}
        </div>
        ${replenishmentTable(low)}
      </section>`;

  const rows=alertRows(prof,alerts);
  if(supplier) rows.push(`<div class="alert-row"><div class="alert-symbol green">${icon('compass')}</div><div><strong>Aviso de exemplo ao produtor</strong><p>Próxima remessa programada para terça-feira. Laudos e certificações serão anexados no futuro módulo de produtores.</p></div></div>`);
  const activity=activityFor(prof);

  return pageHeading(
    'CIRCUITO ESTRADA REAL · GESTÃO INTEGRADA',
    'Um bom dia para encantar.',
    `Perfil ativo: <strong>${esc(prof.name)}</strong> (${esc(prof.description)}).`,
    can('pedido.criar')?button('Compartilhar formulário','share-form','share','')+button('Novo pedido','new-order','plus','terracota'):''
  )+
  bannerNotice+
  (prof.type==='internal'?officialBanner():'')+
  metricsSection+
  `<div class="dashboard-grid">
    <div>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2>${supplier?'Seu produto em cada etapa':'Etapas do Caminho Real'}</h2>
            <p class="subtitle">${supplier?'Unidades de '+productNames+' por etapa do pedido':'Valor total dos pedidos em cada marco do percurso'}</p>
          </div>
          <span class="badge gray">Posição na rota</span>
        </div>
        <div class="chart" role="img" aria-label="${STAGES.map((s,i)=>stageShort[s]+': '+fmt(stageTotals[i])).join('; ')}">
          ${stageTotals.map((v,i)=>`
            <div class="chart-col">
              <b>${fmt(v)}</b>
              <div class="bar ${i===4?'dark':''}" style="height:${Math.max(5,v/max*112)}px"></div>
              <small>${stageShort[STAGES[i]]}</small>
            </div>
          `).join('')}
        </div>
        <div class="chart-legend">
          <span><i class="legend-square"></i>Em atendimento & separação</span>
          <span><i class="legend-square dark"></i>Entregues & baixados</span>
        </div>
      </section>
      ${ordersPanel}
    </div>

    <div>
      <section class="panel">
        <div class="panel-head">
          <h2>${supplier?'Alertas das suas remessas':'Alertas da Estrada Real'}</h2>
          <span class="badge ${rows.length?'amber':'green'}">${alertCount(alerts)}</span>
        </div>
        ${rows.join('')||'<div class="empty">Nenhum alerta para este perfil.</div>'}
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2>${prof.type==='internal'?'Livro de registros da rota':'Andamento dos seus pedidos'}</h2>
          ${icon('clock')}
        </div>
        <div class="activity">
          ${activity.map(a=>`
            <div class="activity-item">
              <i class="activity-point"></i>
              <div>
                <p>${esc(a.title)}</p>
                <small>${esc(a.detail)} · ${short(a.date)}</small>
              </div>
            </div>
          `).join('')||'<div class="empty">Sem registros para exibir.</div>'}
        </div>
      </section>
    </div>
  </div>`;
}

function replenishmentTable(list){
  if(!list.length) return '<div class="empty">Nenhum produto estocado abaixo do mínimo.</div>';
  return `<div class="table-wrap"><table>
    <thead><tr><th>Produto</th><th>Saldo liberado</th><th>Mínimo</th><th>Sugestão</th></tr></thead>
    <tbody>${list.map(p=>{const have=E.stock(state,p.id,true);return `<tr><td><div class="customer-cell">${officialProductThumb(p)}<strong class="product-label">${esc(p.name)}</strong></div></td><td>${have} ${esc(unitLabel(have,p.unit))}</td><td>${p.minimum} ${esc(unitLabel(p.minimum,p.unit))}</td><td><span class="badge amber">Repor ${p.minimum-have} ${esc(unitLabel(p.minimum-have,p.unit))} ou mais</span></td></tr>`;}).join('')}</tbody>
  </table></div>`;
}

function card(o){
  const c=customer(o.customerId);
  const supplier=currentProfile().type==='supplier';
  const hasReservation=o.reservations?.length>0;
  const items=o.items.filter(i=>ownsItem(currentProfile(),i));
  return `
  <button class="ticket" data-action="order" data-id="${o.id}">
    <div class="ticket-top">
      <span class="ticket-id">${o.id}</span>
      <span class="ticket-channel">${esc(o.channel)}</span>
    </div>
    <h3>${supplier?'Pedido com o seu produto':esc(c.name)}</h3>
    ${supplier?'':`<span class="badge ${c.type==='B2B'?'amber':'gray'}">${c.type==='B2B'?'Comercial B2B':'Consumidor varejo'}</span>`}
    ${hasReservation?'<span class="badge reserve">🔒 Lote reservado</span>':''}
    ${o.kind==='personalizado'&&!supplier?`<p class="ticket-custom">✧ Cesta / personalizado${!o.approved?' · aguardando orçamento':''}</p>`:''}
    <p class="summary">${items.slice(0,2).map(i=>`${i.qty}× ${esc(product(i.productId).name)}`).join('<br>')}${items.length>2?`<br>+ ${plural(items.length-2,'produto','produtos')}`:''}</p>
    <div class="ticket-footer">
      <span>${short(o.delivery)}${o.payment==='fiado'&&!supplier?' · a prazo':''}</span>
      <strong>${supplier?plural(items.reduce((a,i)=>a+i.qty,0),'un.','un.'):money(E.total(o))}</strong>
    </div>
  </button>`;
}

function board(custom=false){
  const prof=currentProfile();
  let list=getOrders(custom?'personalizado':undefined);
  if(filter==='b2b') list=list.filter(o=>customer(o.customerId).type==='B2B');
  if(filter==='whatsapp') list=list.filter(o=>o.channel==='WhatsApp');
  if(query){
    const q=fold(query);
    list=list.filter(o=>fold((prof.type==='supplier'?'':customer(o.customerId).name)+' '+o.id).includes(q));
  }

  const stageTitles={
    novo:'🚩 Marco Zero',
    analise:'⚖️ Curadoria',
    separacao:'🧺 Na Tulha',
    pronto:'📦 Na Porteira',
    concluido:'🏡 Entregue'
  };

  let segregationNotice='';
  if(prof.type==='client'){
    segregationNotice=`<div class="segregated-banner">${icon('shield')} <div><strong>Visão segregada B2B:</strong> acompanhando somente os pedidos de <strong>${esc(prof.name)}</strong>. Pedidos de outros estabelecimentos ficam ocultos.</div></div>`;
  } else if(prof.type==='supplier'){
    segregationNotice=`<div class="segregated-banner">${icon('shield')} <div><strong>Visão segregada do produtor:</strong> exibindo somente pedidos que contêm <strong>${supplierProducts(prof).map(esc).join(', ')}</strong>. Clientes, outros itens e valores ficam protegidos.</div></div>`;
  }

  const tabs=prof.type==='internal'?`
    <div class="tabs" role="group" aria-label="Filtros de pedidos">
      ${[['todos',custom?'Personalizados':'Todos os pedidos'],['b2b','Empórios e pousadas (B2B)'],['whatsapp','Canal WhatsApp']].map(([f,t])=>`
        <button class="tab ${filter===f?'active':''}" data-action="filter" data-filter="${f}" aria-pressed="${filter===f}">${t}</button>
      `).join('')}
    </div>`:'<div></div>';

  return pageHeading(
    'CENTRAL DE PEDIDOS · CAMINHO DA SERRA',
    custom?'Curadoria de cestas & personalizados':'Trilha de atendimento Estrada Real',
    custom?'Orçamentos detalhados, embalagens térmicas e aprovação prévia.':'Acompanhe o pedido desde o Marco Zero até a entrega na casa do cliente.',
    can('pedido.criar')?button('Compartilhar formulário','share-form','share','')+button('Novo pedido','new-order','plus','terracota'):''
  )+
  segregationNotice+
  `<div class="toolbar">
    ${tabs}
    <label class="search">
      ${icon('search')}
      <span class="screen-reader">Buscar pedido ou cliente</span>
      <input id="order-search" type="search" placeholder="Buscar pedido${prof.type==='supplier'?'':' ou cliente'}" value="${esc(query)}">
    </label>
  </div>
  <div class="board" tabindex="0" aria-label="Quadro de pedidos por etapa">
    ${STAGES.map(s=>{const inStage=list.filter(o=>o.status===s);return `
      <section class="column" aria-label="${stageShort[s]}: ${plural(inStage.length,'pedido','pedidos')}">
        <div class="column-head">
          <i class="totem-icon"></i>
          <span>${stageTitles[s]}</span>
          <small>${inStage.length}</small>
        </div>
        ${inStage.map(card).join('')||'<div class="empty">Nenhum pedido neste marco da rota.</div>'}
      </section>`;}).join('')}
  </div>
  ${prof.type==='internal'?`<div class="note">
    ${icon('compass')} <strong>Garantia de origem e reserva (soft-lock):</strong> ao avançar o pedido para <em>Na Tulha (Separação)</em>, o sistema reserva os lotes FEFO com validade superior a 7 dias. A baixa definitiva ocorre somente na confirmação da entrega. Atendimento leva o pedido até a separação; Almoxarifado & Expedição conclui.
  </div>`:''}`;
}

function inventory(){
  const prof=currentProfile();
  const lots=E.filterLotsForProfile(state, prof);
  const supplier=prof.type==='supplier';
  const canLoss=can('estoque.perda');

  let segregationNotice='';
  if(supplier){
    segregationNotice=`
    <div class="segregated-banner">
      ${icon('shield')}
      <div>
        <strong>Isolamento de segurança ativo:</strong>
        você navega como <strong>${esc(prof.name)}</strong> e vê somente os lotes de ${supplierProducts(prof).map(esc).join(', ')} (${plural(lots.length,'lote','lotes')}). O estoque de outros produtores e os custos internos do empório ficam bloqueados.
      </div>
    </div>`;
  }

  const low=prof.type==='internal'?E.lowStock(state):[];

  return pageHeading(
    'ALMOXARIFADO & RASTREABILIDADE',
    supplier?`Remessas de ${esc(prof.name)}`:'Lotes artesanais da Canastra & Estrada Real',
    supplier?'Acompanhamento das peças entregues e armazenadas no empório.':'Controle de validade FEFO, conferência de pesagem (±5%) e separação técnica.',
    can('estoque.entrada')?button('Receber novo lote','stock-entry','plus','primary'):''
  )+
  segregationNotice+
  `<div class="metrics">
    ${metric(supplier?'Minhas peças no empório':'Unidades em estoque',lots.reduce((a,l)=>a+l.qty,0),'Saldo físico nas câmaras e prateleiras','box')}
    ${metric('Liberadas (FEFO > 7 dias)',lots.filter(l=>E.days(l.expiry)>7).reduce((a,l)=>a+Math.max(0,l.qty-(l.reserved||0)),0),'Disponíveis para novos pedidos online','check')}
    ${metric('Alocadas em reserva',lots.reduce((a,l)=>a+(l.reserved||0),0),'Unidades reservadas com soft-lock','lock')}
    ${metric('Lotes em atenção/bloqueio',lots.filter(l=>E.days(l.expiry)<=15&&l.qty>0).length,'Vencimento em até 15 dias','alert')}
  </div>
  <section class="panel">
    <div class="panel-head">
      <div>
        <h2>${supplier?'Lotes atribuídos a você':'Inventário detalhado por lote'}</h2>
        <p class="subtitle">Menor validade primeiro; lotes com até 7 dias ficam bloqueados para pedidos online</p>
      </div>
      <span class="badge green">FEFO ativo</span>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Produto / origem do lote</th>
            <th>Lote</th>
            <th>Validade</th>
            <th>Físico</th>
            <th>Reservado</th>
            <th>Disponível</th>
            <th>Situação</th>
            <th>Localização</th>
            ${canLoss?'<th>Ações</th>':''}
          </tr>
        </thead>
        <tbody>
          ${[...lots].sort((a,b)=>(a.expiry||'9999-12-31').localeCompare(b.expiry||'9999-12-31')).map(l=>{
            const p=product(l.productId), d=E.days(l.expiry), res=l.reserved||0, avail=Math.max(0,l.qty-res);
            const origin=l.supplier||(p.producer&&p.producer!=='Não informado no site'?p.producer:'Produção não informada no site');
            return `<tr>
              <td>
                <div class="customer-cell">
                  ${officialProductThumb(p)}
                  <div>
                    <strong class="product-label">${esc(p.name)}</strong>
                    <span class="cell-muted">${esc(origin)}</span>
                  </div>
                </div>
              </td>
              <td><code>${esc(l.code)}</code></td>
              <td>
                ${l.expiry?date(l.expiry):'Indeterminada'}
                <span class="cell-muted">${l.expiry?(d<0?'Vencido':plural(d,'dia restante','dias restantes')):'Sem data de vencimento'}</span>
              </td>
              <td><strong>${l.qty}</strong> ${esc(unitLabel(l.qty,p.unit))}</td>
              <td>${res>0?`<span class="badge reserve">🔒 ${res}</span>`:'0'}</td>
              <td><strong class="strong-value">${avail}</strong></td>
              <td><span class="badge ${d<=7?'red':d<=15?'amber':'green'}">${d<=7?'Bloqueado (≤ 7 dias)':d<=15?'Atenção (≤ 15 dias)':'Liberado'}</span></td>
              <td>${esc(l.location||'—')}</td>
              ${canLoss?`<td><button class="text-link" data-action="loss" data-id="${l.id}" ${!l.qty?'disabled':''}>Registrar perda</button></td>`:''}
            </tr>`;
          }).join('')||'<tr><td colspan="9"><div class="empty">Nenhum lote para este perfil.</div></td></tr>'}
        </tbody>
      </table>
    </div>
  </section>
  ${prof.type==='internal'?`<section class="panel">
    <div class="panel-head">
      <div><h2>Reposição sugerida</h2><p class="subtitle">Produtos estocados na simulação com saldo liberado abaixo do mínimo. Os demais itens do catálogo não têm lote cadastrado.</p></div>
      <span class="badge ${low.length?'amber':'green'}">${plural(low.length,'produto','produtos')}</span>
    </div>
    ${replenishmentTable(low)}
  </section>`:''}`;
}

function finance(){
  const prof=currentProfile();
  const userReceivables=E.filterReceivablesForProfile(state, prof);
  const open=userReceivables.filter(r=>E.balance(r)>0);
  const late=open.filter(r=>E.days(r.due)<0);
  const paid=userReceivables.reduce((a,r)=>a+r.payments.reduce((n,p)=>n+p.amount,0),0);
  const canReceive=can('financeiro.receber');

  let rows=userReceivables;
  if(financeFilter==='abertas') rows=open;
  if(financeFilter==='vencidas') rows=late;
  if(financeFilter==='quitadas') rows=rows.filter(r=>E.balance(r)===0);

  const isB2B=prof.type==='client';
  const segregationNotice=isB2B?`
    <div class="segregated-banner">
      ${icon('shield')}
      <div>
        <strong>Extrato financeiro B2B isolado:</strong>
        exibindo somente as faturas a prazo de <strong>${esc(prof.name)}</strong>. O faturamento do empório e os dados de outros clientes ficam resguardados.
      </div>
    </div>`:'';

  return pageHeading(
    isB2B?'MINHAS FATURAS & PRAZO (B2B)':'FINANCEIRO & CRÉDITO',
    isB2B?`Pagamentos de ${esc(prof.name)}`:'Contas a receber e vendas a prazo (fiado)',
    isB2B?'Consulte suas faturas em aberto e as quitações registradas pela Encantos da Serra.':'Controle de pagamentos à vista, fiado comercial B2B e quitações parciais.',
    ''
  )+
  segregationNotice+
  `<div class="metrics">
    ${metric(isB2B?'Meu saldo a liquidar':'Total a receber',money(open.reduce((a,r)=>a+E.balance(r),0)),plural(open.length,'fatura com saldo em aberto','faturas com saldo em aberto'),'wallet')}
    ${metric(isB2B?'Faturas em atraso':'Em atraso',money(late.reduce((a,r)=>a+E.balance(r),0)),plural(late.length,'conta com data acordada vencida','contas com data acordada vencida'),'alert')}
    ${metric(isB2B?'Total já quitado':'Recebimentos liquidados',money(paid),'Total pago via Pix, cartão, dinheiro e transferência','check')}
    ${metric(isB2B?'Condição autorizada':'Clientes com saldo',isB2B?'A prazo (15 dias)':new Set(open.map(r=>r.customerId)).size,isB2B?'Política comercial de exemplo':'Clientes com contas em aberto','users')}
  </div>
  <div class="toolbar">
    <div class="tabs" role="group" aria-label="Filtrar contas">
      ${[['abertas','Em aberto'],['vencidas','Vencidas'],['quitadas','Quitadas'],['todas','Todas as contas']].map(([v,t])=>`
        <button class="tab ${financeFilter===v?'active':''}" data-action="finance-filter" data-filter="${v}" aria-pressed="${financeFilter===v}">${t}</button>
      `).join('')}
    </div>
    <span class="micro">Data de referência: ${date(E.TODAY)}</span>
  </div>
  <section class="panel">
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Pedido</th>
            ${isB2B?'':'<th>Cliente</th>'}
            <th>Valor da venda</th>
            <th>Vencimento</th>
            <th>Já recebido</th>
            <th>Saldo aberto</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r=>{
            const b=E.balance(r), isLate=b>0&&E.days(r.due)<0;
            return `<tr>
              <td><button class="text-link" data-action="order" data-id="${r.orderId}"><strong>${esc(r.orderId)}</strong></button></td>
              ${isB2B?'':`<td>${esc(customer(r.customerId).name)}</td>`}
              <td>${money(r.total)}</td>
              <td>${date(r.due)}</td>
              <td>${money(r.total-b)}</td>
              <td><strong class="${b>0?'balance-open':'balance-paid'}">${money(b)}</strong></td>
              <td><span class="badge ${b===0?'green':isLate?'red':'amber'}">${b===0?'Quitado':isLate?'Vencido':'A vencer'}</span></td>
              <td>
                <button class="btn soft small" data-action="payment" data-id="${r.id}">
                  ${b>0&&canReceive?'Registrar recebimento':'Ver pagamentos'}
                </button>
              </td>
            </tr>`;
          }).join('')||`<tr><td colspan="${isB2B?7:8}"><div class="empty">Nenhuma fatura encontrada neste filtro.</div></td></tr>`}
        </tbody>
      </table>
    </div>
  </section>`;
}

function clients(){
  return pageHeading(
    'RELACIONAMENTO COM CLIENTES',
    'Carteira de consumidores e parceiros B2B',
    'Histórico de pedidos, cidades da Estrada Real e controle de compras.',
    can('cliente.cadastrar')?button('Novo cliente','new-client','plus','terracota'):''
  )+
  `<section class="panel">
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Perfil</th>
            <th>Canal de entrada</th>
            <th>Cidade</th>
            <th>Pedidos</th>
            <th>Saldo em aberto</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          ${state.customers.map(c=>`
            <tr>
              <td>
                <div class="customer-cell">
                  <div class="avatar">${esc(initials(c.name))}</div>
                  <div>
                    <strong>${esc(c.name)}</strong>
                    <span class="cell-muted">${esc(c.contact)}</span>
                  </div>
                </div>
              </td>
              <td><span class="badge ${c.type==='B2B'?'amber':'green'}">${c.type==='B2B'?'Comercial B2B':'Consumidor varejo'}</span></td>
              <td>${esc(c.channel)}</td>
              <td>${esc(c.city||'Minas Gerais')}</td>
              <td><strong>${state.orders.filter(o=>o.customerId===c.id).length}</strong></td>
              <td><strong class="money">${money(state.receivables.filter(r=>r.customerId===c.id).reduce((a,r)=>a+E.balance(r),0))}</strong></td>
              <td><button class="text-link" data-action="client" data-id="${c.id}">Ficha do cliente ${icon('arrow')}</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </section>`;
}

/* MODAL DA MATRIZ COMPLETA DE PERMISSÕES & SEGURANÇA (RBAC) */
function rbacModal(){
  openModal(
    modalHead('SEGURANÇA & GOVERNANÇA','Matriz de atribuições e permissões')+
    `<p class="subtitle modal-intro">
      Permissões, responsabilidades e restrições de cada ator simulado no ERP. As ações listadas são as que o protótipo libera para cada perfil.
    </p>
    <div class="rbac-grid">
      ${E.PROFILES.map(p=>`
        <div class="rbac-card">
          <div class="rbac-card-header">
            <div class="rbac-identity">
              <div class="avatar avatar-lg" style="background:${p.avatarBg};color:${p.avatarColor}">${p.initials}</div>
              <div>
                <strong>${esc(p.name)}</strong>
                <span class="badge ${p.type==='internal'?'green':p.type==='client'?'amber':'blue'}">${esc(p.role)}</span>
              </div>
            </div>
            <button class="btn soft small" data-action="set-profile" data-profile="${p.id}" ${state.currentProfile===p.id?'disabled':''}>
              ${state.currentProfile===p.id?'Ativo':'Alternar para este'}
            </button>
          </div>
          <span class="field-label">Atribuições e responsabilidades</span>
          <ul class="rbac-list">${p.atribuicoes.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
          <div class="rbac-columns">
            <div>
              <span class="field-label allowed-label">✓ Permissões concedidas</span>
              <ul class="rbac-list allowed">${p.permissoes.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
            </div>
            <div>
              <span class="field-label denied-label">⛔ Restrições (dados ocultos)</span>
              <ul class="rbac-list denied">${p.restricoes.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="rbac-footer">
            <div><strong>Módulos:</strong> ${p.allowedRoutes.map(r=>ROUTE_LABELS[r]||r).join(', ')}</div>
            <div><strong>Ações no protótipo:</strong> ${E.actionsForProfile(p).map(a=>a.label).join('; ')||'Somente consulta'}</div>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="modal-footer">
      <button class="btn primary" data-action="close">Fechar matriz</button>
    </div>`
  );
}

/* MODAL DE ALTERNÂNCIA DE PERFIS */
function switchProfileModal(){
  const current=currentProfile();
  openModal(
    modalHead('SIMULADOR DE SESSÕES & PERFIS','Quem está navegando no ERP?')+
    `<p class="subtitle modal-intro">
      Alterne o perfil para ver como menus, dados e ações mudam para cada ator. Não há login real: é uma simulação no navegador.
    </p>
    <div class="profile-list">
      ${E.PROFILES.map(p=>{
        const isSelected=p.id===current.id;
        return `
          <div class="profile-option${isSelected?' selected':''}">
            <div class="rbac-identity">
              <div class="avatar avatar-lg" style="background:${p.avatarBg};color:${p.avatarColor}">${p.initials}</div>
              <div>
                <strong>${esc(p.name)} ${isSelected?'<span class="badge green">Perfil ativo</span>':''}</strong>
                <span class="profile-role">${esc(p.role)} · ${p.type==='internal'?'Equipe interna':p.type==='client'?'Cliente B2B':'Produtor rural (fictício)'}</span>
                <p>${esc(p.description)}</p>
              </div>
            </div>
            <button class="btn ${isSelected?'soft':'primary'}" data-action="set-profile" data-profile="${p.id}" ${isSelected?'disabled':''}>
              ${isSelected?'Em uso':'Usar perfil'}
            </button>
          </div>`;
      }).join('')}
    </div>
    <div class="modal-footer">
      <button class="text-link" data-action="view-rbac">${icon('shield')} Ver matriz de permissões</button>
      <button class="btn" data-action="close">Fechar</button>
    </div>`
  );
}

function openModal(content){
  if(!$('.modal')) lastFocus=document.activeElement;
  $('#modal-root').innerHTML=`<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1">${content}</section></div>`;
  document.body.style.overflow='hidden';
  $('.modal').focus();
}

function closeModal(){
  if(!$('#modal-root').innerHTML) return;
  $('#modal-root').innerHTML='';
  document.body.style.overflow='';
  if(lastFocus?.isConnected) lastFocus.focus();
  lastFocus=null;
}

function modalHead(eyebrow,title){
  return `<div class="modal-header"><div><span class="eyebrow">${eyebrow}</span><h2 id="dialog-title">${title}</h2></div><button class="icon-button" data-action="close" aria-label="Fechar">${icon('close')}</button></div>`;
}

function orderStepper(o){
  if(o.status==='cancelado') return '<div class="note red">Pedido cancelado. As reservas de lote foram liberadas.</div>';
  const idx=STAGES.indexOf(o.status);
  return `<ol class="stepper" aria-label="Etapas do pedido">${STAGES.map((s,i)=>`<li class="${i<idx?'done':i===idx?'current':''}"${i===idx?' aria-current="step"':''}><span class="step-dot">${i<idx?icon('check'):i+1}</span><span class="step-label">${stageShort[s]}</span></li>`).join('')}</ol>`;
}

function orderDetail(id){
  const o=state.orders.find(o=>o.id===id);
  if(!o){ toast('Pedido não encontrado.'); return; }
  const c=customer(o.customerId), prof=currentProfile();
  const supplier=prof.type==='supplier', client=prof.type==='client';
  const open=!['concluido','cancelado'].includes(o.status);
  let allocations=[], planError='';
  if(open){
    try{ allocations=E.plan(state,o); }catch(e){ planError=e.message; }
  } else {
    allocations=o.allocations||[];
  }
  allocations=allocations.filter(a=>ownsItem(prof,a));
  const items=o.items.filter(i=>ownsItem(prof,i));
  const hasReservation=o.reservations?.length>0;
  const payment=o.payment==='fiado'?'A prazo · vencimento em '+date(o.due):o.payment==='pix'?'Pix com conferência':'Cartão';
  const needsApproval=o.kind==='personalizado'&&!o.approved;
  const nextAction=open?E.advanceAction(o.status):'';
  const canAdvance=open&&!needsApproval&&can(nextAction);
  const next=STAGES[STAGES.indexOf(o.status)+1];
  const blockedByStock=planError&&['analise','pronto'].includes(o.status);

  let actions='';
  if(open&&can('pedido.cancelar')) actions+=`<button class="btn danger" data-action="cancel-order" data-id="${o.id}">Cancelar pedido</button>`;
  if(open&&needsApproval&&can('pedido.aprovar')) actions+=`<button class="btn primary" data-action="approve" data-id="${o.id}">Registrar aprovação de orçamento</button>`;
  if(canAdvance) actions+=`<button class="btn primary" data-action="advance" data-id="${o.id}" ${blockedByStock?'disabled':''}>${o.status==='pronto'?'Concluir e dar baixa final':'Avançar para: '+statuses[next][0]} ${icon('arrow')}</button>`;
  if(o.status==='concluido'&&can('pedido.recompra')&&(client||c.type==='B2B')) actions+=`<button class="btn terracota" data-action="reorder" data-id="${o.id}">Solicitar recompra</button>`;

  let responsibility='';
  if(open&&prof.type==='internal'){
    if(needsApproval&&!can('pedido.aprovar')) responsibility=`<div class="note amber">O orçamento personalizado aguarda aprovação de <strong>${actionOwners('pedido.aprovar')}</strong>.</div>`;
    else if(!needsApproval&&!canAdvance) responsibility=`<div class="note">A próxima etapa é responsabilidade de <strong>${actionOwners(nextAction)}</strong>. O perfil ${esc(prof.name)} acompanha o pedido sem alterar a etapa.</div>`;
  }

  openModal(
    modalHead(o.id,supplier?'Pedido com o seu produto':esc(c.name))+
    orderStepper(o)+
    `<div class="actions">
      ${badge(o.status)}
      <span class="badge gray">${esc(o.channel)}</span>
      ${hasReservation?'<span class="badge reserve">🔒 Lote reservado (soft-lock)</span>':''}
      ${o.kind==='personalizado'?'<span class="badge purple">Cesta personalizada</span>':''}
    </div>
    <div class="modal-section details-grid">
      <div><span class="field-label">Previsão de entrega</span><div class="field-value">${date(o.delivery)}</div></div>
      ${supplier?'':`<div><span class="field-label">Condição acordada</span><div class="field-value">${payment}</div></div>
      <div class="wide"><span class="field-label">Orientações do cliente</span><div class="field-value">${esc(o.notes||'Sem observações adicionais.')}</div></div>`}
    </div>
    ${o.custom&&!supplier?`<div class="note"><strong>Detalhes da personalização:</strong><br>${esc(o.custom)}<br>${o.approved?'✓ Orçamento aprovado pela curadoria.':'⚠️ Aguardando aprovação formal do orçamento.'}</div>`:''}
    <div class="modal-section">
      <h3>${supplier?'Seu produto neste pedido':'Iguarias solicitadas'}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Produto</th><th>Qtd.</th>${supplier?'':'<th>Subtotal</th>'}</tr></thead>
          <tbody>
            ${items.map(i=>`<tr><td class="wrap">${esc(product(i.productId).name)}</td><td>${i.qty}</td>${supplier?'':`<td>${money(i.qty*i.price)}</td>`}</tr>`).join('')}
          </tbody>
        </table>
      </div>
      ${supplier?'<p class="subtitle">Outros itens, valores e dados do cliente ficam ocultos para o produtor.</p>':`<div class="form-total"><span>Total do pedido</span><strong>${money(E.total(o))}</strong></div>`}
    </div>
    ${client?'':`
    <div class="modal-section">
      <h3>Separação técnica & conservação</h3>
      ${planError?`<div class="note red">${esc(planError)} ${blockedByStock?'Registre a entrada de um lote antes de avançar.':''}</div>`:
        allocations.length?allocations.map(a=>{
          const l=state.lots.find(l=>l.id===a.lotId), p=product(a.productId);
          return `<div class="note">
            <strong>${a.qty}× ${esc(p.name)} · lote ${esc(l?.code||a.lotId)}</strong><br>
            Local: ${esc(l?.location||'—')} · ${l?.expiry?'Validade: '+date(l.expiry):'Validade indeterminada'}<br>
            Embalagem: ${esc(p.packing||'Embalagem padrão para viagem')}
          </div>`;
        }).join(''):'<p class="subtitle">Pedido histórico, sem alocação de lote registrada no protótipo.</p>'
      }
    </div>`}
    ${responsibility}
    ${actions?`<div class="modal-footer">${actions}</div>`:''}`
  );
}

function productOptions(selected,withPrice=true){
  const groups={};
  for(const p of state.products) (groups[p.category||'Outros']??=[]).push(p);
  return Object.keys(groups).sort((a,b)=>a.localeCompare(b,'pt-BR')).map(cat=>`
    <optgroup label="${esc(cat)}">
      ${groups[cat].sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')).map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${esc(p.name)}${withPrice?' · '+money(p.price):''}</option>`).join('')}
    </optgroup>`).join('');
}

function stockModal(pid){
  openModal(
    modalHead('RECEBIMENTO DE PRODUTORES','Novo lote de iguarias')+
    `<form id="stock-form" novalidate>
      <div class="form-grid">
        <label class="wide">Produto
          <select name="productId">${productOptions(pid,false)}</select>
        </label>
        <label>Código do lote<input name="code" required maxlength="40" placeholder="Ex.: QMC-1105" autocomplete="off"></label>
        <label>Quantidade (peças ou un.)<input name="qty" type="number" required min="1" max="99999" step="1" inputmode="numeric"></label>
        <label>Peso esperado total (g)<input name="expectedWeight" type="number" min="1" placeholder="Ex.: 1000" inputmode="numeric"></label>
        <label>Peso aferido na balança (g)<input name="actualWeight" type="number" min="1" placeholder="Ex.: 1040" inputmode="numeric"></label>
        <label>Data de fabricação<input type="date" name="manufactured" required max="${E.TODAY}"></label>
        <label>Data de validade<input type="date" name="expiry" min="${E.TODAY}"></label>
        <label>Custo unitário de referência (R$)<input name="cost" type="number" required min="0.01" step="0.01" inputmode="decimal"></label>
        <label>Local de armazenamento<input name="location" required maxlength="80" placeholder="Câmara A · 02"></label>
      </div>
      <div class="note"><strong>Tolerância de pesagem:</strong> queijos artesanais têm margem aceita de até ±5%. Acima disso, a divergência fica registrada para auditoria. Produtos sem validade (como cachaças) podem ficar sem data de vencimento.</div>
      <div class="form-error" role="alert"></div>
      <div class="modal-footer">
        <button class="btn" type="button" data-action="close">Voltar</button>
        <button class="btn primary" type="submit">Cadastrar e liberar lote</button>
      </div>
    </form>`
  );
}

function lossModal(id){
  const l=state.lots.find(l=>l.id===id);
  openModal(
    modalHead('REGISTRO DE PERDAS JUSTIFICADAS',esc(l.code))+
    `<p class="subtitle">${esc(product(l.productId).name)} · saldo físico de ${plural(l.qty,'unidade','unidades')}${l.reserved?` (${l.reserved} reservadas)`:''}</p>
    <form id="loss-form" data-id="${id}" novalidate>
      <div class="form-grid form-gap">
        <label>Quantidade a baixar<input name="qty" type="number" min="1" max="${l.qty}" required step="1" inputmode="numeric"></label>
        <label>Motivo da perda
          <select name="reason">
            <option>Avaria no transporte</option>
            <option>Validade expirada</option>
            <option>Falha de refrigeração</option>
            <option>Aferição de pesagem divergente</option>
          </select>
        </label>
        <label class="wide">Justificativa técnica<textarea name="notes" required maxlength="500" placeholder="Descreva a ocorrência para auditoria"></textarea></label>
      </div>
      <div class="form-error" role="alert"></div>
      <div class="modal-footer">
        <button class="btn" type="button" data-action="close">Voltar</button>
        <button class="btn primary" type="submit">Confirmar baixa de perda</button>
      </div>
    </form>`
  );
}

function paymentModal(id){
  const r=state.receivables.find(r=>r.id===id), b=E.balance(r);
  const canReceive=can('financeiro.receber');
  openModal(
    modalHead('RECEBIMENTOS & QUITAÇÕES',esc(customer(r.customerId).name))+
    `<p class="subtitle">Pedido ${esc(r.orderId)} · vencimento acordado: ${date(r.due)}</p>
    <div class="form-total">
      <span>Saldo em aberto</span>
      <strong>${money(b)}</strong>
    </div>
    ${b>0&&canReceive?`
      <form id="payment-form" data-id="${id}" novalidate>
        <div class="form-grid">
          <label>Valor recebido agora (R$)<input name="amount" type="number" min="0.01" max="${b}" step="0.01" value="${b}" required inputmode="decimal"></label>
          <label>Meio de pagamento
            <select name="method">
              <option value="pix">Pix com comprovante</option>
              <option value="dinheiro">Dinheiro</option>
              <option value="cartao">Cartão de débito/crédito</option>
              <option value="transferencia">Transferência bancária</option>
            </select>
          </label>
        </div>
        <div class="form-error" role="alert"></div>
        <div class="modal-footer">
          <button class="btn primary" type="submit">Registrar recebimento</button>
        </div>
      </form>
    `:b>0?`<div class="note">${currentProfile().type==='client'?'Os pagamentos são registrados pela equipe financeira da Encantos da Serra após a confirmação.':'Recebimentos são registrados pelo perfil Gestão Financeira.'}</div>`:''}
    <div class="modal-section">
      <h3>Histórico de pagamentos</h3>
      ${r.payments.length?`
        <div class="table-wrap"><table>
          <thead><tr><th>Data</th><th>Meio</th><th>Valor</th></tr></thead>
          <tbody>
            ${r.payments.map(p=>`<tr><td>${date(p.date)}</td><td><span class="badge green">${esc(PAYMENT_LABELS[p.method]||p.method)}</span></td><td><strong>${money(p.amount)}</strong></td></tr>`).join('')}
          </tbody>
        </table></div>
      `:'<div class="empty">Nenhum pagamento registrado até o momento.</div>'}
    </div>`
  );
}

function clientModal(id){
  const c=customer(id), orders=state.orders.filter(o=>o.customerId===id);
  openModal(
    modalHead('HISTÓRICO DO CLIENTE',esc(c.name))+
    `<div class="details-grid">
      <div><span class="field-label">Perfil comercial</span><div class="field-value">${c.type} · canal: ${esc(c.channel)}</div></div>
      <div><span class="field-label">Cidade / região</span><div class="field-value">${esc(c.city||'Minas Gerais')}</div></div>
      <div><span class="field-label">Contato cadastrado</span><div class="field-value">${esc(c.contact)}</div></div>
    </div>
    <div class="modal-section">
      <h3>Histórico de compras e recompras</h3>
      ${orders.length?orders.map(o=>`
        <div class="note">
          <div class="actions spread">
            <strong>${o.id} · ${money(E.total(o))}</strong>
            ${badge(o.status)}
          </div>
          <p>${o.items.map(i=>`${i.qty}× ${esc(product(i.productId).name)}`).join(', ')}</p>
          <div class="actions">
            <button class="text-link" data-action="order" data-id="${o.id}">Ver pedido ${icon('arrow')}</button>
            ${c.type==='B2B'&&o.status==='concluido'&&can('pedido.recompra')?`<button class="btn terracota small" data-action="reorder" data-id="${o.id}">Recompra rápida</button>`:''}
          </div>
        </div>
      `).join(''):'<div class="empty">Nenhum pedido anterior localizado.</div>'}
    </div>`
  );
}

function newClient(){
  openModal(
    modalHead('CADASTRO DE CLIENTE','Novo cliente ou estabelecimento')+
    `<form id="client-form" novalidate>
      <div class="form-grid">
        <label class="wide">Nome ou razão social<input name="name" required maxlength="100" placeholder="Ex.: Empório Serra Viva ou Ana Maria" autocomplete="off"></label>
        <label>Perfil
          <select name="type">
            <option value="B2C">Consumidor varejo (B2C)</option>
            <option value="B2B">Comercial / lojista (B2B)</option>
          </select>
        </label>
        <label>Canal de origem
          <select name="channel">
            <option>WhatsApp</option>
            <option>Instagram</option>
            <option>Formulário</option>
            <option>Presencial / Empório</option>
          </select>
        </label>
        <label class="wide">Contato de retorno<input name="contact" required maxlength="100" placeholder="(31) 99999-9999"></label>
        <label class="wide">Cidade e estado<input name="city" maxlength="100" placeholder="Ex.: Belo Horizonte, MG"></label>
      </div>
      <div class="form-error" role="alert"></div>
      <div class="modal-footer">
        <button class="btn" type="button" data-action="close">Voltar</button>
        <button class="btn primary" type="submit">Cadastrar cliente</button>
      </div>
    </form>`
  );
}

function formLink(channel){
  return `${location.href.split('#')[0]}#/solicitar?origem=${encodeURIComponent(channel)}`;
}

/* Passo 2 do fluxo: o atendente envia o link do formulário com a origem identificada. */
function shareFormModal(){
  openModal(
    modalHead('ATENDIMENTO MULTICANAL','Compartilhar formulário de pedido')+
    `<p class="subtitle modal-intro">Envie o link na conversa com o cliente. O canal de origem fica registrado no pedido criado pelo formulário.</p>
    <div class="share-list">
      ${[['WhatsApp','message'],['Instagram','spark'],['Formulário','link']].map(([ch,ico])=>{
        const url=formLink(ch);
        return `<div class="share-row">
          <div class="share-info">
            <strong>${icon(ico)}${ch==='Formulário'?'Link genérico':ch}</strong>
            <input class="share-url" value="${esc(url)}" readonly aria-label="Link do formulário para ${esc(ch)}">
          </div>
          <div class="actions">
            <button class="btn soft small" data-action="copy-link" data-url="${esc(url)}">${icon('copy')}Copiar</button>
            <a class="btn small" href="#/solicitar?origem=${encodeURIComponent(ch)}">Abrir</a>
          </div>
        </div>`;
      }).join('')}
    </div>
    <div class="note">No protótipo, o formulário grava o pedido somente neste navegador. O envio automático pelo WhatsApp ou Instagram é uma etapa futura.</div>`
  );
}

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch{
    const area=document.createElement('textarea');
    area.value=text;
    area.setAttribute('readonly','');
    area.className='screen-reader';
    document.body.appendChild(area);
    area.select();
    let ok=false;
    try{ ok=document.execCommand('copy'); }catch{}
    area.remove();
    return ok;
  }
}

function publicPage(){
  const params=new URLSearchParams(location.hash.split('?')[1]||'');
  let origin=params.get('origem')||'WhatsApp';
  if(!['WhatsApp','Instagram','Formulário'].includes(origin)) origin='WhatsApp';
  return `
  <main class="public" id="conteudo" tabindex="-1">
    <header class="public-header">
      <a class="public-brand" href="#/visao-geral">
        ${officialLogo('public-logo')}
        <span>encantos da serra<small>CIRCUITO ESTRADA REAL</small></span>
      </a>
      ${customerHeaderContacts()}
      <a class="text-link" href="#/visao-geral">Área da equipe ${icon('arrow')}</a>
    </header>

    <div class="public-content">
      <div class="eyebrow">DA NOSSA SERRA PARA SUA MESA</div>
      <h1>O seu próximo encanto começa aqui.</h1>
      <p class="subtitle">Escolha suas iguarias mineiras ou encomende uma cesta personalizada. Recebemos sua solicitação e combinamos os detalhes com você no canal preferido.</p>

      <form id="order-form" class="public-form" novalidate>
        <div class="form-grid">
          <label class="wide">Seu nome ou razão social<input name="name" required maxlength="100" placeholder="Como podemos chamar você?" autocomplete="name"></label>
          <label>Contato para retorno<input name="contact" required maxlength="100" placeholder="(31) 99999-9999 ou e-mail" autocomplete="tel"></label>
          <label>Tipo de compra
            <select name="type">
              <option value="B2C">Consumo ou presente (varejo)</option>
              <option value="B2B">Para o meu negócio (empório / pousada)</option>
            </select>
          </label>
          <label>Canal de atendimento
            <select name="channel">
              ${['WhatsApp','Instagram','Formulário'].map(c=>`<option ${origin===c?'selected':''}>${c}</option>`).join('')}
            </select>
          </label>
          <label>Data desejada para entrega<input type="date" name="delivery" min="${E.TODAY}" required></label>
          <label class="wide">Tipo de pedido
            <select name="kind" id="kind-select">
              <option value="padrao">Iguarias do catálogo oficial</option>
              <option value="personalizado">Cesta ou kit personalizado artesanal</option>
            </select>
          </label>
        </div>

        <div class="modal-section">
          <h3 class="form-section-title">Quais iguarias você deseja?</h3>
          <div id="form-items">${itemRow(params.get('produto')||state.products[0]?.id)}</div>
          <button type="button" class="text-link" data-action="add-item">${icon('plus')} Adicionar outro produto</button>
        </div>

        <div class="form-grid form-gap">
          <label class="wide" id="custom-field" hidden>
            Detalhes da personalização
            <textarea name="custom" maxlength="1000" placeholder="Conte sobre a ocasião, embalagem, cartão manuscrito ou cuidados especiais"></textarea>
          </label>
          <label>Forma de pagamento sugerida
            <select name="payment" id="payment-select">
              <option value="pix">Pix</option>
              <option value="cartao">Cartão de crédito</option>
              <option value="fiado">A prazo comercial (B2B, sob aprovação)</option>
            </select>
          </label>
          <label id="due-field" hidden>
            Data pretendida para pagamento
            <input type="date" name="due" min="${E.TODAY}">
          </label>
          <label class="wide">Observações<textarea name="notes" maxlength="1000" placeholder="Detalhes para a entrega ou instruções especiais"></textarea></label>
        </div>

        <div class="form-total">
          <span id="total-label">Subtotal estimado</span>
          <strong id="form-total">${money(0)}</strong>
        </div>

        <div class="form-error" role="alert"></div>
        <button class="btn primary submit-wide" type="submit">
          Enviar solicitação ao empório ${icon('arrow')}
        </button>
        <p class="form-disclaimer">Demonstração acadêmica: a solicitação fica neste navegador e não gera compra, cobrança ou mensagem.</p>
      </form>
    </div>
  </main>`;
}

function itemRow(selected){
  return `
  <div class="form-item">
    <label>Iguaria
      <select name="productId">${productOptions(selected)}</select>
    </label>
    <label>Qtd.<input name="qty" type="number" min="1" max="9999" value="1" required step="1" inputmode="numeric"></label>
    <button type="button" class="icon-button" data-action="remove-item" aria-label="Remover produto">${icon('close')}</button>
  </div>`;
}

function updateForm(){
  if(!$('#order-form')) return;
  const custom=$('#kind-select').value==='personalizado', fiado=$('#payment-select').value==='fiado';
  $('#custom-field').hidden=!custom;
  $('#custom-field textarea').required=custom;
  $('#due-field').hidden=!fiado;
  $('#due-field input').required=fiado;
  $('#form-total').textContent=money([...document.querySelectorAll('.form-item')].reduce((a,row)=>a+product(row.querySelector('select').value).price*(Number(row.querySelector('input').value)||0),0));
  $('#total-label').textContent=custom?'Iguarias · orçamento sujeito a confirmação':'Subtotal estimado';
}

const slides=[
  {title:'Encantos da Serra',sub:'ERP integrado & identidade visual inspirada na Estrada Real.',detail:'Protótipo acadêmico · Engenharia da Computação · 2026'},
  {title:'A tradição da Estrada Real',sub:'Origens artesanais: queijos, doces em tacho e cachaças com processo rastreável.',list:['Identidade com creme, marrom madeira e dourado da marca.','Reserva provisória de estoque (soft-lock) para evitar rupturas no atendimento.','Perfis distintos: equipe interna, lojistas B2B e produtores rurais.']},
  {title:'Caminho do pedido',sub:'Do Marco Zero à entrega com encanto.',list:['Marco Zero: entrada pelo formulário com o canal identificado.','Curadoria: triagem, aprovação de personalizados e análise de crédito.','Na Tulha: separação técnica, controle térmico e alocação FEFO.','Na Porteira: expedição pronta para retirada ou frete.','Entregue: baixa única do estoque e registro financeiro.']},
  {title:'Perfis e responsabilidades',sub:'Cada ator vê apenas o que precisa e executa apenas a sua etapa.',list:['Atendimento: formulário, orçamentos e avanço até a separação.','Almoxarifado & Expedição: FEFO, pesagem de ±5%, perdas e baixa final.','Financeiro: fiado, vencimentos e quitações parciais.','Portal B2B e extranet do produtor com dados segregados.']},
  {title:'Pontos para validar com a empresa',sub:'Regras que dependem da operação real antes do MVP.',list:['A conclusão representa entrega ou expedição?','Quem aprova personalizados e o fiado, com qual limite?','O bloqueio online de lotes com até 7 dias de validade se confirma?','Quais módulos entram no primeiro lançamento?']}
];

function presentation(){
  const s=slides[currentSlide];
  return `
  <main class="slides-page" id="conteudo" tabindex="-1">
    <div class="slide-count">CIRCUITO ESTRADA REAL · APRESENTAÇÃO &nbsp; / &nbsp; ${String(currentSlide+1).padStart(2,'0')} DE ${String(slides.length).padStart(2,'0')}</div>
    <div class="slide-frame" aria-live="polite">
      <h1>${s.title}</h1>
      <p>${s.sub}</p>
      ${s.list?`<ul class="slide-list">${s.list.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}
      ${s.detail?`<p class="slide-detail">${s.detail}</p>`:''}
    </div>
    <div class="slides-controls">
      <a class="btn" href="#/visao-geral">Abrir painel da demonstração ${icon('arrow')}</a>
      <span class="hint">Use as setas do teclado</span>
      <div class="actions">
        <button class="btn" data-action="slide-prev" ${currentSlide===0?'disabled':''}>Anterior</button>
        <button class="btn" data-action="slide-next" ${currentSlide===slides.length-1?'disabled':''}>Próximo ${icon('arrow')}</button>
      </div>
    </div>
  </main>`;
}

function apiBase(){
  if(typeof window!=='undefined'&&window.location&&window.location.protocol==='file:') return 'http://127.0.0.1:4173';
  return '';
}

const API_ENDPOINTS=[
  {method:'GET',path:'/health',desc:'Diagnóstico do servidor',tag:'Status'},
  {method:'GET',path:'/api/routes',desc:'Catálogo de rotas (discovery)',tag:'Discovery'},
  {method:'GET',path:'/api/stats',desc:'Produtos, pedidos e saldos consolidados',tag:'Métricas'},
  {method:'GET',path:'/api/products?limit=5',desc:'Produtos do catálogo com paginação',tag:'Produtos'},
  {method:'GET',path:'/api/products/p1',desc:'Ficha completa de um produto',tag:'Produtos'},
  {method:'GET',path:'/api/products/p1/price',desc:'Preço e simulação de parcelamento',tag:'Preços'},
  {method:'GET',path:'/api/categories',desc:'Categorias e contagem de produtos',tag:'Categorias'},
  {method:'GET',path:'/api/prices',desc:'Resumo de preços e itens com desconto',tag:'Preços'},
  {method:'GET',path:'/api/orders',desc:'Pedidos no fluxo da Estrada Real',tag:'Vendas'},
  {method:'GET',path:'/api/lots',desc:'Lotes de estoque com regra FEFO',tag:'Estoque'},
  {method:'GET',path:'/api/receivables',desc:'Contas a receber e fiado',tag:'Financeiro'},
  {method:'GET',path:'/api/profiles',desc:'Perfis e matriz RBAC',tag:'Segurança'},
  {method:'POST',path:'/api/check-weight',body:JSON.stringify({expectedGrams:1000,actualGrams:1045}),desc:'Conferência de peso com tolerância de ±5%',tag:'Qualidade'}
];
let apiLast=null;
let apiServer='desconhecido';

function apiStatusText(){
  if(apiServer==='online') return `${icon('check')}<span>Servidor local conectado${apiBase()?' em '+esc(apiBase()):''}. As respostas vêm do estado em memória do servidor, separado dos dados deste navegador.</span>`;
  if(apiServer==='offline') return `${icon('alert')}<span>Servidor local indisponível. Na versão publicada, as rotas não ficam ativas: execute <code>npm start</code> e abra <code>http://127.0.0.1:4173</code> para testar as rotas e as exportações.</span>`;
  return `${icon('clock')}<span>Verificando o servidor local…</span>`;
}

function setApiServer(status){
  apiServer=status;
  const el=$('#api-status');
  if(el){ el.className='api-status '+status; el.innerHTML=apiStatusText(); }
  // Exportações dependem do servidor local; em hospedagem estática elas ficam ocultas
  const exports=$('#api-export');
  if(exports) exports.hidden=status!=='online';
}

async function checkApiServer(){
  if(apiServer==='verificando') return;
  setApiServer('verificando');
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),2500);
  try{
    const res=await fetch(apiBase()+'/health',{cache:'no-store',signal:controller.signal});
    const json=res.ok?await res.json():null;
    setApiServer(json?.status==='healthy'?'online':'offline');
  }catch{
    setApiServer('offline');
  }finally{
    clearTimeout(timer);
  }
}

function apiBadge(r){
  return `<span class="badge ${r.ok?'green':'red'}">${r.status?r.status+' ':''}${esc(r.statusText||'')}${r.latency!=null?' · '+r.latency+' ms':''}</span>`;
}

function apiConsolePage(){
  return pageHeading(
    'INTEGRAÇÃO & SERVIÇOS RESTFUL',
    'Console & rotas da API',
    'Execute chamadas aos endpoints do servidor local do protótipo.',
    `<span class="actions" id="api-export" ${apiServer==='online'?'':'hidden'}>
       <a class="btn" href="${apiBase()}/api/export/json" download="encantos_export.json">${icon('box')} Baixar JSON</a>
       <a class="btn" href="${apiBase()}/api/export/csv" download="encantos_produtos.csv">${icon('receipt')} Baixar CSV</a>
     </span>`
  )+`
  <div class="api-status ${apiServer}" id="api-status" role="status">${apiStatusText()}</div>
  <div class="api-console-layout">
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Endpoints de exemplo</h2>
          <p class="subtitle">${API_ENDPOINTS.length} chamadas prontas · a lista completa está em <code>/api/routes</code></p>
        </div>
      </div>
      <ul class="api-endpoints-list">
        ${API_ENDPOINTS.map((ep,idx)=>`
          <li class="api-endpoint">
            <span class="badge ${ep.method==='GET'?'blue':'amber'}">${ep.method}</span>
            <div class="api-endpoint-main">
              <code>${esc(ep.path)}</code>
              <span>${esc(ep.desc)}</span>
            </div>
            <button class="btn soft small" data-action="run-api-test" data-idx="${idx}" aria-label="Executar ${ep.method} ${esc(ep.path)}">${icon('play')}Executar</button>
          </li>`).join('')}
      </ul>
    </section>

    <section class="panel api-result-panel">
      <div class="panel-head">
        <div>
          <h2>Resposta da API</h2>
          <p class="subtitle" id="api-result-sub">${apiLast?`Última chamada: <code>${esc(apiLast.method+' '+apiLast.path)}</code>`:'Nenhuma requisição executada ainda'}</p>
        </div>
        <div id="api-result-badge">${apiLast?apiBadge(apiLast):''}</div>
      </div>
      <div class="api-terminal-window">
        <pre id="api-result-output" class="api-json-viewer">${esc(apiLast?apiLast.text:JSON.stringify({mensagem:'Escolha um endpoint e clique em Executar.',servidor:'npm start → http://127.0.0.1:4173'},null,2))}</pre>
      </div>
    </section>
  </div>
  <div class="note">A documentação Swagger em <a class="text-link" href="http://127.0.0.1:8000/docs" target="_blank" rel="noopener noreferrer">127.0.0.1:8000/docs ${icon('arrow')}</a> depende da API complementar em execução na porta 8000, que não faz parte deste repositório.</div>`;
}

async function runApi(ep){
  const sub=$('#api-result-sub'), badgeEl=$('#api-result-badge'), out=$('#api-result-output');
  if(sub) sub.innerHTML=`Chamando <code>${esc(ep.method+' '+ep.path)}</code>…`;
  if(out) out.textContent='Aguardando resposta…';
  const t0=performance.now();
  let result;
  try{
    const opts={method:ep.method,headers:{'Content-Type':'application/json'},cache:'no-store'};
    if(ep.body) opts.body=ep.body;
    const res=await fetch(apiBase()+ep.path,opts);
    const latency=Math.round(performance.now()-t0);
    const text=await res.text();
    let json;
    try{ json=JSON.parse(text); }catch{ throw Error('a resposta não é JSON (o site pode estar hospedado sem o servidor local)'); }
    result={method:ep.method,path:ep.path,status:res.status,statusText:res.statusText||(res.ok?'OK':''),ok:res.ok,latency,text:JSON.stringify(json,null,2)};
    setApiServer('online');
  }catch(err){
    result={method:ep.method,path:ep.path,status:0,statusText:'Falha de conexão',ok:false,latency:null,text:'Não foi possível chamar a API: '+err.message+'.\n\nExecute npm start e abra http://127.0.0.1:4173.'};
    setApiServer('offline');
  }
  apiLast=result;
  if(sub) sub.innerHTML=`Última chamada: <code>${esc(result.method+' '+result.path)}</code>`;
  if(badgeEl) badgeEl.innerHTML=apiBadge(result);
  if(out) out.textContent=result.text;
  toast(result.ok?`API: ${result.method} ${result.path} → ${result.status} (${result.latency} ms)`:'Erro ao chamar a API. Verifique o servidor local.');
}

function render(){
  const r=route();
  const prof=currentProfile();
  if(r==='solicitar') $('#app').innerHTML=publicPage();
  else if(r==='apresentacao') $('#app').innerHTML=presentation();
  else if(!E.canAccessRoute(prof, r)){
    // Controle de rota: o perfil só abre os módulos liberados na matriz RBAC
    $('#app').innerHTML=shell(forbiddenPage(prof, r), r);
    document.title='Encantos da Serra · Acesso restrito';
    return;
  } else {
    const viewMap={
      pedidos:()=>board(false),
      personalizados:()=>board(true),
      clientes:clients,
      estoque:inventory,
      financeiro:finance,
      fornecedores:officialSuppliersPage,
      catalogo:officialCatalogPage,
      empresa:officialCompanyPage,
      api:apiConsolePage
    };
    $('#app').innerHTML=shell((viewMap[r]||dashboard)(),r);
  }
  document.title='Encantos da Serra · '+(r==='solicitar'?'Seu pedido':r==='apresentacao'?'Apresentação':ROUTE_LABELS[r]||'Visão geral');
  if(r==='solicitar') updateForm();
  if(r==='api'&&!['online','verificando'].includes(apiServer)) checkApiServer();
}

function nextId(){
  return 'ES-'+(Math.max(1048,...state.orders.map(o=>Number(o.id.split('-')[1])||0))+1);
}

function formError(form,e){
  const el=form.querySelector('.form-error');
  el.textContent=e.message;
  el.scrollIntoView({block:'nearest'});
}

function requirePermission(action){
  if(!can(action)) throw Error(`O perfil ${currentProfile().name} não tem permissão para esta ação. Responsável: ${actionOwners(action)}.`);
}

document.addEventListener('click',async ev=>{
  const moreOptions=$('.more-options[open]');
  if(moreOptions){
    const option=ev.target.closest('.more-options-panel .nav-item');
    if(option) moreOptions.querySelector('summary').focus();
    if(option||!moreOptions.contains(ev.target)) moreOptions.open=false;
  }
  const b=ev.target.closest('[data-action]');
  if(!b||b.disabled) return;
  const {action:a,id,profile:profId}=b.dataset;
  if(a==='backdrop'&&ev.target!==b) return; // cliques dentro do modal não fecham o painel
  try{
    if(a==='close'||a==='backdrop') closeModal();
    if(a==='skip') $('#conteudo')?.focus();
    if(a==='navigate'){ closeModal(); go(b.dataset.route); }
    if(a==='menu'){
      const expanded=$('#main-menu').classList.toggle('open');
      b.setAttribute('aria-expanded', String(expanded));
    }
    if(a==='alerts') alertsModal();
    if(a==='share-form') shareFormModal();
    if(a==='copy-link'){
      const ok=await copyText(b.dataset.url);
      toast(ok?'Link copiado. Cole na conversa com o cliente.':'Não foi possível copiar. Selecione o link e copie manualmente.');
    }
    if(a==='toggle-theme'){
      const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
      applyTheme(theme);
      try{ localStorage.setItem(THEME_KEY,theme); }catch{}
      render();
      toast(theme==='dark'?'Tema escuro ativado neste navegador.':'Tema claro ativado neste navegador.');
    }
    if(a==='new-order') go('solicitar?origem=WhatsApp');
    if(a==='new-request'){ render(); window.scrollTo(0,0); }
    if(a==='switch-profile') switchProfileModal();
    if(a==='view-rbac') rbacModal();
    if(a==='set-profile'){
      state.currentProfile=profId;
      save();
      closeModal();
      if(route()==='visao-geral') render(); else go('visao-geral');
      toast('Perfil alternado para '+currentProfile().name+'.');
    }
    if(a==='run-api-test'){
      const ep=API_ENDPOINTS[Number(b.dataset.idx)];
      if(ep) await runApi(ep);
    }
    if(a==='filter'){ filter=b.dataset.filter; render(); }
    if(a==='finance-filter'){ financeFilter=b.dataset.filter; render(); }
    if(a==='catalog-chip'){ catalogFilter=b.dataset.filter; catalogLimit=CATALOG_PAGE; render(); $(`[data-action="catalog-chip"][data-filter="${CSS.escape(catalogFilter)}"]`)?.focus(); }
    if(a==='catalog-more'){
      const shown=catalogLimit;
      catalogLimit+=CATALOG_PAGE;
      render();
      document.querySelectorAll('.catalog-product h2 button')[shown]?.focus();
    }
    if(a==='catalog-clear'){ catalogFilter='todos'; catalogSearch=''; catalogLimit=CATALOG_PAGE; render(); }
    if(a==='official-product') officialProductModal(id);
    if(a==='product-image') showProductImage(b);
    if(a==='request-product'){ closeModal(); go('solicitar?origem=Formulário&produto='+encodeURIComponent(id)); }
    if(a==='order') orderDetail(id);
    if(a==='stock-entry'){ requirePermission('estoque.entrada'); stockModal(id); }
    if(a==='loss'){ requirePermission('estoque.perda'); lossModal(id); }
    if(a==='payment') paymentModal(id);
    if(a==='client') clientModal(id);
    if(a==='new-client'){ requirePermission('cliente.cadastrar'); newClient(); }
    if(a==='approve'){
      requirePermission('pedido.aprovar');
      const o=state.orders.find(o=>o.id===id);
      o.approved=true;
      state.activity.unshift({title:'Orçamento aprovado · '+id,detail:customer(o.customerId).name+' · Curadoria',date:E.TODAY});
      save();
      render();
      orderDetail(id);
      toast('Aprovação do orçamento registrada na curadoria.');
    }
    if(a==='advance'){
      let o=state.orders.find(o=>o.id===id);
      requirePermission(E.advanceAction(o.status));
      if(o.status==='pronto'){
        state=E.complete(state,id);
        save();
        closeModal();
        render();
        toast('Pedido concluído e entregue. Baixa final realizada.');
      } else {
        if(o.kind==='personalizado'&&!o.approved) throw Error('Aprove o orçamento com o cliente antes de prosseguir.');
        const nextStage=STAGES[STAGES.indexOf(o.status)+1];
        if(nextStage==='separacao'){
          state=E.reserve(state,id); // reserva provisória (soft-lock) devolve um novo estado
          o=state.orders.find(o=>o.id===id);
        }
        o.status=nextStage;
        state.activity.unshift({title:'Pedido '+id+' avançou',detail:statuses[nextStage][0],date:E.TODAY});
        save();
        render();
        orderDetail(id);
        toast(nextStage==='separacao'?'Pedido em separação: lotes reservados por FEFO.':'Etapa avançada para '+statuses[nextStage][0]+'.');
      }
    }
    if(a==='cancel-order'){
      requirePermission('pedido.cancelar');
      const o=state.orders.find(o=>o.id===id);
      if(o.status==='concluido') throw Error('Pedidos concluídos exigem rotina de estorno formal.');
      openModal(
        modalHead('CANCELAMENTO DE PEDIDO',`Cancelar ${id}?`)+
        `<p class="subtitle">O pedido sai do fluxo ativo. Os lotes em reserva temporária (soft-lock) voltam a ficar disponíveis para outros clientes.</p>
        <div class="modal-footer">
          <button class="btn" data-action="order" data-id="${id}">Voltar</button>
          <button class="btn danger" data-action="confirm-cancel" data-id="${id}">Confirmar cancelamento</button>
        </div>`
      );
    }
    if(a==='confirm-cancel'){
      requirePermission('pedido.cancelar');
      state=E.releaseReservation(state,id);
      state.orders.find(o=>o.id===id).status='cancelado';
      state.activity.unshift({title:'Pedido '+id+' cancelado',detail:'Reservas devolvidas ao estoque',date:E.TODAY});
      save();
      closeModal();
      render();
      toast('Pedido cancelado e reservas de lote devolvidas ao estoque.');
    }
    if(a==='add-item'){
      $('#form-items').insertAdjacentHTML('beforeend',itemRow());
      updateForm();
      [...document.querySelectorAll('.form-item select')].at(-1)?.focus();
    }
    if(a==='remove-item'){
      if(document.querySelectorAll('.form-item').length<=1) throw Error('Mantenha pelo menos uma iguaria no pedido.');
      b.closest('.form-item').remove();
      updateForm();
    }
    if(a==='reorder'){
      requirePermission('pedido.recompra');
      const old=state.orders.find(o=>o.id===id);
      const n=E.clone(old);
      n.id=nextId();
      n.status='novo';
      n.date=E.TODAY;
      n.delivery='2026-11-10';
      n.due=n.payment==='fiado'?'2026-11-15':null;
      n.items=n.items.map(i=>({...i,price:product(i.productId).price}));
      delete n.completedAt;
      delete n.financeId;
      delete n.allocations;
      delete n.reservations;
      n.notes='Recompra B2B do pedido '+old.id+'. Confirmar lote e prazo com o empório.';
      if(n.kind==='personalizado') n.approved=false;
      state.orders.unshift(n);
      state.activity.unshift({title:'Recompra solicitada · '+n.id,detail:customer(n.customerId).name+' · a partir de '+old.id,date:E.TODAY});
      save();
      closeModal();
      if(route()==='pedidos') render(); else go('pedidos');
      toast('Recompra '+n.id+' registrada no Marco Zero.');
    }
    if(a==='reset'){
      openModal(
        modalHead('REINICIAR DEMONSTRAÇÃO','Restaurar dados originais?')+
        '<p class="subtitle">Pedidos, lotes, clientes e pagamentos criados neste navegador voltam aos exemplos iniciais. O perfil volta para Administrador Geral.</p>'+
        '<div class="modal-footer"><button class="btn" data-action="close">Manter dados atuais</button><button class="btn primary" data-action="confirm-reset">Reiniciar dados</button></div>'
      );
    }
    if(a==='confirm-reset'){
      state=E.seed();
      save();
      closeModal();
      if(route()==='visao-geral') render(); else go('visao-geral');
      toast('Demonstração reiniciada.');
    }
    if(a==='slide-prev'){ currentSlide=Math.max(0,currentSlide-1); render(); }
    if(a==='slide-next'){ currentSlide=Math.min(slides.length-1,currentSlide+1); render(); }
  }catch(e){
    toast(e.message);
  }
});

document.addEventListener('input',ev=>{
  if(ev.target.id==='catalog-search'){
    const at=ev.target.selectionStart;
    catalogSearch=ev.target.value;
    catalogLimit=CATALOG_PAGE;
    render();
    $('#catalog-search').focus();
    $('#catalog-search').setSelectionRange(at,at);
  }
  if(ev.target.id==='order-search'){
    const at=ev.target.selectionStart;
    query=ev.target.value;
    const active=route();
    $('#app').innerHTML=shell(board(active==='personalizados'),active);
    $('#order-search').focus();
    $('#order-search').setSelectionRange(at,at);
  }
  if(ev.target.closest('#order-form')) updateForm();
});

document.addEventListener('change',ev=>{
  if(ev.target.id==='catalog-sort'){
    catalogSort=ev.target.value;
    render();
    $('#catalog-sort')?.focus();
  }
  if(ev.target.closest('#order-form')) updateForm();
});

document.addEventListener('submit',ev=>{
  const f=ev.target;
  if(!['order-form','stock-form','loss-form','payment-form','client-form'].includes(f.id)) return;
  ev.preventDefault();
  const v=Object.fromEntries(new FormData(f));
  try{
    if(f.id==='order-form'){
      if(!v.name.trim()||!v.contact.trim()) throw Error('Informe nome e contato para retorno.');
      if(!v.delivery||E.days(v.delivery)<0) throw Error('Escolha uma data válida para a entrega.');
      if(v.kind==='personalizado'&&!v.custom.trim()) throw Error('Descreva os detalhes da personalização.');
      if(v.payment==='fiado'&&(!v.due||E.days(v.due)<0)) throw Error('Informe a data acordada para o pagamento.');

      const items=[...f.querySelectorAll('.form-item')].map(row=>{
        const p=product(row.querySelector('select').value), qty=Number(row.querySelector('input').value);
        if(!Number.isInteger(qty)||qty<1||qty>9999) throw Error('Informe quantidades inteiras entre 1 e 9999.');
        return {productId:p.id,qty,price:p.price};
      });

      // Reaproveita o cadastro quando o mesmo contato já existe na carteira
      const contact=v.contact.trim();
      let client=state.customers.find(c=>fold(c.contact)===fold(contact));
      if(!client){
        client={id:'c-'+Date.now(),name:v.name.trim(),contact,type:v.type,channel:v.channel,city:''};
        state.customers.push(client);
      }
      const id=nextId();
      state.orders.unshift({
        id,
        customerId:client.id,
        channel:v.channel,
        kind:v.kind,
        status:'novo',
        items,
        date:E.TODAY,
        delivery:v.delivery,
        payment:v.payment,
        due:v.payment==='fiado'?v.due:null,
        notes:v.notes.trim(),
        custom:v.kind==='personalizado'?v.custom.trim():'',
        approved:v.kind!=='personalizado'
      });
      state.activity.unshift({title:v.name.trim()+' enviou um pedido',detail:id+' · '+v.channel+' · Marco Zero',date:E.TODAY});
      save();

      $('.public-content').innerHTML=`
      <div class="success-card">
        <div class="success-icon">${icon('check')}</div>
        <div class="eyebrow">SOLICITAÇÃO RECEBIDA</div>
        <h2>Seu encanto já está no Marco Zero.</h2>
        <p>O número de acompanhamento é <strong>${id}</strong>.<br>Nossa equipe vai conferir as iguarias e combinar os próximos passos com você.${v.kind==='personalizado'?'<br>Sua cesta personalizada passará pela curadoria de orçamento.':''}</p>
        <div class="actions">
          ${canGo('pedidos')?`<a class="btn primary" href="#/pedidos">Acompanhar na central ${icon('arrow')}</a>`:''}
          <button class="btn" data-action="new-request">Nova solicitação</button>
        </div>
      </div>`;
      window.scrollTo(0,0);
    }

    if(f.id==='stock-form'){
      requirePermission('estoque.entrada');
      const qty=Number(v.qty), cost=Number(v.cost), p=product(v.productId);
      if(!v.code.trim()||!v.location.trim()) throw Error('Informe o código do lote e a localização física.');
      if(!Number.isInteger(qty)||qty<1||!Number.isFinite(cost)||cost<=0) throw Error('Confira quantidade e custo unitário.');
      if(!v.manufactured) throw Error('Informe a data de fabricação.');
      if(!v.expiry&&!p.noExpiry) throw Error('Informe a validade desta iguaria.');
      if(v.expiry&&(v.manufactured>v.expiry||E.days(v.expiry)<0)) throw Error('Confira as datas de fabricação e validade.');
      if(state.lots.some(l=>l.productId===v.productId&&l.code===v.code.trim())) throw Error('Este código de lote já foi cadastrado para o produto.');

      let weightNote='';
      if(v.expectedWeight&&v.actualWeight){
        const tol=E.checkWeightTolerance(v.expectedWeight,v.actualWeight);
        if(!tol.valid) weightNote=' Divergência de pesagem de '+tol.diffPercent+'% registrada para auditoria.';
      }

      const id='l-'+Date.now();
      state.lots.push({
        id,
        productId:v.productId,
        code:v.code.trim(),
        qty,
        reserved:0,
        expiry:v.expiry||null,
        manufactured:v.manufactured,
        received:E.TODAY,
        location:v.location.trim(),
        cost
      });
      state.movements.push({id:'m-'+Date.now(),type:'entrada',lotId:id,productId:v.productId,qty,date:E.TODAY});
      state.activity.unshift({title:'Lote '+v.code.trim()+' recebido',detail:p.name+' · '+plural(qty,'unidade','unidades'),date:E.TODAY});
      save();
      closeModal();
      render();
      toast('Lote cadastrado e incluído na seleção FEFO.'+weightNote);
    }

    if(f.id==='loss-form'){
      requirePermission('estoque.perda');
      const l=state.lots.find(l=>l.id===f.dataset.id), qty=Number(v.qty);
      if(!Number.isInteger(qty)||qty<1||qty>l.qty||!v.notes.trim()) throw Error('Confira a quantidade e a justificativa técnica.');
      if(qty>l.qty-(l.reserved||0)) throw Error(`Há ${l.reserved} unidades reservadas neste lote. Cancele ou conclua os pedidos antes de baixar mais de ${l.qty-(l.reserved||0)}.`);
      l.qty-=qty;
      state.movements.push({id:'m-'+Date.now(),type:'perda',lotId:l.id,productId:l.productId,qty,reason:v.reason+': '+v.notes.trim(),date:E.TODAY});
      state.activity.unshift({title:'Perda registrada · '+l.code,detail:plural(qty,'unidade','unidades')+' · '+v.reason,date:E.TODAY});
      save();
      closeModal();
      render();
      toast('Perda registrada e saldo atualizado.');
    }

    if(f.id==='payment-form'){
      requirePermission('financeiro.receber');
      const r=state.receivables.find(r=>r.id===f.dataset.id);
      state=E.receive(state,f.dataset.id,v.amount,v.method);
      state.activity.unshift({title:'Recebimento registrado · '+r.orderId,detail:money(Number(v.amount))+' · '+(PAYMENT_LABELS[v.method]||v.method),date:E.TODAY});
      save();
      closeModal();
      render();
      toast('Recebimento registrado e saldo atualizado.');
    }

    if(f.id==='client-form'){
      requirePermission('cliente.cadastrar');
      if(!v.name.trim()||!v.contact.trim()) throw Error('Informe o nome e o contato do cliente.');
      if(state.customers.some(c=>fold(c.contact)===fold(v.contact.trim()))) throw Error('Já existe um cliente com este contato.');
      state.customers.push({
        id:'c-'+Date.now(),
        name:v.name.trim(),
        contact:v.contact.trim(),
        city:v.city.trim(),
        type:v.type,
        channel:v.channel
      });
      save();
      closeModal();
      render();
      toast('Cliente cadastrado.');
    }
  }catch(e){
    formError(f,e);
  }
});

document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){
    const moreOptions=$('.more-options[open]');
    if(moreOptions){
      moreOptions.open=false;
      moreOptions.querySelector('summary').focus();
    }
    closeModal();
  }
  if($('.modal')&&ev.key==='Tab'){
    const list=[...$('.modal').querySelectorAll('button,input,select,textarea,a[href]')].filter(x=>!x.disabled&&x.offsetParent!==null);
    if(list.length){
      const first=list[0], last=list.at(-1);
      if(ev.shiftKey&&(document.activeElement===first||document.activeElement===$('.modal'))){
        ev.preventDefault();
        last.focus();
      }else if(!ev.shiftKey&&document.activeElement===last){
        ev.preventDefault();
        first.focus();
      }
    }
  }
  if(route()==='apresentacao'&&!$('.modal')){
    if(ev.key==='ArrowRight'){ currentSlide=Math.min(slides.length-1,currentSlide+1); render(); }
    if(ev.key==='ArrowLeft'){ currentSlide=Math.max(0,currentSlide-1); render(); }
  }
});

/* Fotos remotas indisponíveis (sem internet ou bloqueio do CDN) viram um marcador com a inicial do produto. */
document.addEventListener('error',ev=>{
  const img=ev.target;
  if(!(img instanceof HTMLImageElement)||!img.dataset.fallback) return;
  const holder=document.createElement('span');
  holder.className='img-fallback';
  holder.setAttribute('role','img');
  holder.setAttribute('aria-label',(img.alt||'Produto')+' · foto indisponível');
  holder.innerHTML=`<b>${esc(img.dataset.fallback)}</b><small>Foto indisponível</small>`;
  img.replaceWith(holder);
},true);

window.addEventListener('hashchange',()=>{
  closeModal();
  query='';
  filter='todos';
  catalogLimit=CATALOG_PAGE;
  render();
  window.scrollTo(0,0);
});

render();
