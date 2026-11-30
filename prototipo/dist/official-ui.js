/* Informações públicas verificadas na loja. Nenhuma chamada à loja ou aos contatos é automática. */
const NOT_INFORMED='Não informado no site';

function officialLink(url,text,cls='text-link'){
  return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text} ${icon('arrow')}</a>`;
}

function officialLogo(cls='official-logo'){
  return `<img class="${cls}" src="${O.logo}" alt="Logotipo oficial do Empório Encantos da Serra">`;
}

/* Foto do produto: arquivo local quando existe; imagem remota com marcador de reserva se não carregar. */
function productImg(p,src=p.image,cls=''){
  const letter=(p.letter||p.name||'?').trim().charAt(0).toUpperCase();
  return `<img${cls?` class="${cls}"`:''} src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback="${esc(letter)}">`;
}

function officialProductThumb(p){
  return `<div class="product-icon official-thumb">${productImg(p)}</div>`;
}

function officialBanner(){
  return `<section class="official-banner">
    <div class="official-banner-brand">${officialLogo()}<div><span class="eyebrow">ENCANTOS DA SERRA</span><h2>Empório delivery</h2><p>Catálogo e identidade do site oficial. Pedidos, lotes e financeiro são simulações.</p></div></div>
    <div class="actions"><a class="btn" href="#/empresa">Sobre a empresa</a>${canGo('catalogo')?`<a class="btn primary" href="#/catalogo">Conhecer o catálogo ${icon('arrow')}</a>`:''}</div>
  </section>`;
}

const CATALOG_SORTS=[['loja','Ordem da loja'],['nome','Nome (A–Z)'],['menor','Menor preço'],['maior','Maior preço']];
const inCatalogFilter=(p,f)=>f==='todos'||(f==='Sem lactose'?Boolean(p.tags?.includes('Sem lactose')):(p.categories||[p.category]).includes(f));

function catalogItems(){
  const q=fold(catalogSearch.trim());
  const items=O.products.filter(p=>inCatalogFilter(p,catalogFilter)&&(!q||fold([p.name,p.category,...(p.categories||[]),p.presentation,p.description].join(' ')).includes(q)));
  if(catalogSort==='nome') items.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  if(catalogSort==='menor') items.sort((a,b)=>a.price-b.price||a.name.localeCompare(b.name,'pt-BR'));
  if(catalogSort==='maior') items.sort((a,b)=>b.price-a.price||a.name.localeCompare(b.name,'pt-BR'));
  return items;
}

function catalogCard(p){
  return `<article class="catalog-product">
    <button class="catalog-image" data-action="official-product" data-id="${p.id}" aria-label="Ver ${esc(p.name)}" tabindex="-1">${productImg(p)}</button>
    <div class="catalog-product-body">
      <span class="catalog-category-name">${esc(p.category)}</span>
      <h2><button data-action="official-product" data-id="${p.id}">${esc(p.name)}</button></h2>
      <p class="catalog-presentation">${esc(p.presentation)}${p.tags?.length?` · ${p.tags.map(esc).join(' · ')}`:''}</p>
      <div class="catalog-price">${p.previousPrice?`<del>${money(p.previousPrice)}</del>`:''}<strong>${money(p.price)}</strong><small>Preço publicado em ${short(O.checkedAt)}</small></div>
      <div class="catalog-card-actions">
        <button class="text-link" data-action="official-product" data-id="${p.id}">Detalhes ${icon('arrow')}</button>
        <button class="btn soft small" data-action="request-product" data-id="${p.id}">Simular pedido</button>
      </div>
    </div>
  </article>`;
}

function officialCatalogPage(){
  const items=catalogItems();
  const visible=items.slice(0,catalogLimit);
  const groups=[...new Set(O.products.flatMap(p=>p.categories||[p.category]))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const chips=[['todos','Todos'],...groups.map(g=>[g,g]),['Sem lactose','Sem lactose']]
    .map(([value,label])=>({value,label,count:O.products.filter(p=>inCatalogFilter(p,value)).length}))
    .filter(c=>c.count>0);
  const localPhotos=O.products.filter(p=>!/^https?:/.test(p.image)).length;

  return pageHeading('O EMPÓRIO NA DEMONSTRAÇÃO','Iguarias com a cara da Canastra.',`${O.products.length} produtos com fotos, nomes e preços consultados na loja oficial em ${date(O.checkedAt)}.`,officialLink(O.site,'Abrir loja oficial','btn'))+
  `<div class="catalog-source-bar">
    <span class="badge green">${O.products.length} produtos verificados</span>
    <span>Preços podem mudar na loja · frete e estoque real não incluídos</span>
    <a class="text-link" href="#/empresa">Ver informações e fontes ${icon('arrow')}</a>
  </div>
  <div class="catalog-toolbar">
    <label class="search">${icon('search')}<span class="screen-reader">Buscar no catálogo oficial</span><input id="catalog-search" type="search" placeholder="Buscar iguaria, categoria ou ingrediente" value="${esc(catalogSearch)}" autocomplete="off"></label>
    <label class="catalog-filter">Ordenar<select id="catalog-sort">${CATALOG_SORTS.map(([v,t])=>`<option value="${v}" ${catalogSort===v?'selected':''}>${t}</option>`).join('')}</select></label>
  </div>
  <div class="chip-row catalog-chips" role="group" aria-label="Filtrar por categoria">
    ${chips.map(c=>`<button class="chip${catalogFilter===c.value?' active':''}" data-action="catalog-chip" data-filter="${esc(c.value)}" aria-pressed="${catalogFilter===c.value}">${esc(c.label)} <span>${c.count}</span></button>`).join('')}
  </div>
  <p class="micro catalog-count" role="status">${items.length?`Mostrando ${visible.length} de ${plural(items.length,'produto','produtos')}`:'Nenhum produto encontrado'}${catalogFilter!=='todos'?` em ${esc(catalogFilter)}`:''}${catalogSearch.trim()?` para “${esc(catalogSearch.trim())}”`:''}.</p>
  <div class="catalog-grid">
    ${visible.map(catalogCard).join('')||`<div class="empty catalog-empty">Nenhum produto nesta busca.<br>Experimente outro nome ou categoria.<br><button class="btn soft small" data-action="catalog-clear">Limpar filtros</button></div>`}
  </div>
  ${items.length>visible.length?`<div class="catalog-more"><button class="btn" data-action="catalog-more">Mostrar mais ${Math.min(CATALOG_PAGE,items.length-visible.length)} ${icon('down')}</button></div>`:''}
  <section class="official-categories">
    <h2>As categorias da loja</h2>
    <p class="subtitle">Explore o catálogo completo no site da empresa.</p>
    <div class="category-links">${O.categories.map(c=>officialLink(c.url,esc(c.name),'category-link')).join('')}</div>
  </section>
  <div class="note">O catálogo reúne os ${O.products.length} produtos publicados na loja em ${date(O.checkedAt)}. As fotos de ${localPhotos} itens ficam salvas no projeto; as demais são carregadas do site da loja e mostram a inicial do produto quando não há conexão. A solicitação neste protótipo fica no navegador e não gera compra.</div>`;
}

function officialProductModal(id){
  const p=O.products.find(p=>p.id===id);
  if(!p) return;
  const gallery=[p.image,...(p.images||[]).slice(1)];
  const cited=p.producer&&p.producer!==NOT_INFORMED;
  openModal(modalHead('CATÁLOGO DO SITE OFICIAL',esc(p.name))+
  `<div class="official-product-hero">
    <div class="product-gallery">
      <div class="product-gallery-main">${productImg(p,gallery[0])}</div>
      ${gallery.length>1?`<div class="product-gallery-thumbs">${gallery.map((src,i)=>`<button data-action="product-image" data-id="${p.id}" data-src="${esc(src)}" aria-label="Ver foto ${i+1} de ${gallery.length}" aria-pressed="${i===0}">${productImg(p,src)}</button>`).join('')}</div>`:''}
    </div>
    <div>
      <span class="badge green">Informação publicada</span>
      ${(p.tags||[]).map(t=>`<span class="badge blue">${esc(t)}</span>`).join(' ')}
      <span class="catalog-category-name product-categories">${esc((p.categories||[p.category]).join(' · '))}</span>
      <p class="catalog-presentation">${esc(p.presentation)}</p>
      <div class="catalog-price">${p.previousPrice?`<del>${money(p.previousPrice)}</del>`:''}<strong>${money(p.price)}</strong><small>Consulta em ${date(O.checkedAt)}</small></div>
    </div>
  </div>
  <div class="modal-section">
    <h3>Sobre o produto</h3>
    ${p.description?`<p class="field-value product-description">${esc(p.description)}</p>`:'<p class="field-value muted-text">A página do produto não traz descrição além do nome.</p>'}
    ${cited?`<span class="field-label">Produção citada no site</span><p class="field-value">${esc(p.producer)}</p>`:''}
    ${p.noExpiry?'<p class="field-value muted-text">Produto marcado como não perecível no cadastro da demonstração: o lote pode ser registrado sem data de validade.</p>':''}
    ${p.sourceNote?`<div class="note amber">${esc(p.sourceNote)}</div>`:''}
  </div>
  <div class="note">O preço vem da página do produto. Custos de compra, lotes, saldos e pedidos mostrados no ERP são exemplos acadêmicos.</div>
  <div class="modal-footer">${officialLink(p.sourceUrl,'Ver página oficial','btn')}<button class="btn primary" data-action="request-product" data-id="${p.id}">Simular solicitação ${icon('arrow')}</button></div>`);
}

function showProductImage(button){
  const p=O.products.find(p=>p.id===button.dataset.id), main=$('.product-gallery-main');
  if(!p||!main) return;
  main.innerHTML=productImg(p,button.dataset.src);
  document.querySelectorAll('.product-gallery-thumbs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}

function officialContactItems(){
  return `
    <div><span>Telefone</span><a href="${O.phoneHref}">${O.phone}</a></div>
    <div><span>WhatsApp</span>${officialLink(O.whatsappUrl,O.whatsapp)}</div>
    <div><span>E-mail</span><a href="mailto:${O.email}">${O.email}</a></div>
    <div><span>Instagram</span>${officialLink(O.instagramUrl,O.instagram)}</div>`;
}

function officialCompanyPage(){
  return pageHeading('A EMPRESA DO PROJETO','Encantos da Serra','Informações públicas da empresa, reunidas para o projeto acadêmico de Engenharia da Computação.',officialLink(O.site,'Visitar site oficial','btn primary'))+
  `<section class="company-hero">
    <div class="company-intro">${officialLogo('company-logo')}<div><span class="eyebrow">IDENTIDADE PUBLICADA NA LOJA</span><h2>Encantos da Serra<br><em>Empório delivery</em></h2><p>${esc(O.positioning)}</p><span class="company-date">Consulta às páginas públicas em ${date(O.checkedAt)}</span></div></div>
    <div class="company-product-strip">${['p1','p4','p9'].map(id=>{const p=O.products.find(p=>p.id===id);return `<button data-action="official-product" data-id="${id}" aria-label="Ver ${esc(p.name)}">${productImg(p)}</button>`;}).join('')}</div>
  </section>
  <div class="company-facts">
    <div><span class="field-label">O que o site anuncia</span><h3>Envio para todo o Brasil</h3><p>Entrega nacional anunciada na loja. Frete e atendimento por região precisam de consulta.</p></div>
    <div><span class="field-label">Pagamento publicado</span><h3>Crédito ou à vista</h3><p>O site informa cartão de crédito e pagamento à vista. Fiado e Pix permanecem hipóteses da demonstração.</p></div>
    <div><span class="field-label">Origem no catálogo</span><h3>Serra da Canastra</h3><p>A região aparece na apresentação e em descrições de produtos. Isso não define o endereço da empresa.</p></div>
  </div>
  <div class="company-grid">
    <section class="panel">
      <div class="panel-head"><div><h2>Canais publicados</h2><p class="subtitle">Os contatos abaixo são os que aparecem no site consultado.</p></div></div>
      <div class="official-contact-list">${officialContactItems()}</div>
      <div class="contact-note">O cabeçalho e a página de contato exibem um número diferente do link de WhatsApp. Os dois foram preservados conforme publicados. A empresa precisa confirmar o canal preferencial.</div>
    </section>
    <section class="panel provenance-panel">
      <div class="panel-head"><h2>Dados oficiais e simulação</h2></div>
      <div class="provenance-content">
        <h3>Informações verificadas na loja</h3><p>Nome, logotipo, categorias, fotos, preços do catálogo e contatos. Cada produto tem acesso à sua página de origem.</p>
        <h3>Operação acadêmica</h3><p>Clientes, pedidos, recebimentos, lotes, custos e capacidade não representam dados internos da empresa. As regras de fiado e personalizados vêm do escopo do projeto.</p>
        <h3>Dados ainda não confirmados</h3><p>Endereço físico, horários, CNPJ, capacidade dos fornecedores e condições reais de atacado não constam nas páginas consultadas.</p>
      </div>
    </section>
  </div>
  <section class="official-categories">
    <h2>${O.categories.length} categorias no site</h2>
    <div class="category-links">${O.categories.map(c=>officialLink(c.url,esc(c.name),'category-link')).join('')}</div>
  </section>
  <div class="note">Fontes: ${officialLink(O.site,'página inicial')}, ${officialLink(O.contactPage,'contato')} e páginas individuais acessíveis pelo catálogo. Os dados foram consultados em ${date(O.checkedAt)} e não são sincronizados automaticamente.</div>`;
}

function officialSuppliersPage(){
  const evidence={
    descricao:['green','Produção citada na descrição'],
    nome:['blue','Marca citada no nome do produto'],
    ficticio:['amber','Exemplo fictício da simulação']
  };
  return pageHeading('PRODUÇÃO CITADA NOS PRODUTOS','A origem que o catálogo informa.','Marcas e locais de produção citados nas páginas da loja. Capacidades e relações comerciais precisam de validação com a empresa.')+
  `<div class="producer-grid">${O.producers.map(pr=>{
    const [tone,label]=evidence[pr.evidence]||['gray','Informação a confirmar'];
    const products=(pr.productIds||[]).map(id=>O.products.find(p=>p.id===id)).filter(Boolean);
    return `<section class="producer${pr.evidence==='ficticio'?' fictional':''}">
      <div class="producer-top"><div class="avatar">${esc(initials(pr.name))}</div><div><h3>${esc(pr.name)}</h3><p class="subtitle">${esc(pr.city)}</p></div></div>
      <span class="badge ${tone}">${label}</span>
      <p class="field-value">${esc(pr.note)}</p>
      <div class="details-grid">
        <div><span class="field-label">Capacidade mensal</span><div class="field-value">${pr.evidence==='ficticio'?'124 de 180 un. (ilustrativo)':'Não publicada'}</div></div>
        <div><span class="field-label">Certificações</span><div class="field-value">${esc(pr.certification||'Não informadas na página')}</div></div>
      </div>
      <span class="field-label">${products.length===1?'Produto relacionado':'Produtos relacionados'}</span>
      <div class="chip-row">${products.map(p=>`<button class="chip" data-action="official-product" data-id="${p.id}">${esc(p.name)}</button>`).join('')}</div>
      ${pr.evidence==='ficticio'||!products.length?'':`<div class="client-history">${officialLink(products[0].sourceUrl,'Conferir fonte')}</div>`}
    </section>`;
  }).join('')}</div>
  <div class="note amber">As produções acima aparecem no nome ou na descrição dos produtos. A confirmação dos fornecedores atuais, de suas capacidades e certificações pertence ao levantamento com a empresa. A Família Oliveira é um produtor inventado para demonstrar o perfil Produtor. O cadastro e as ordens de compra continuam previstos no escopo do ERP.</div>`;
}
