/* ===== UTIL ===== */
function qs(name){
  return new URLSearchParams(window.location.search).get(name);
}
function catLabel(slug){
  return CATEGORY_LABELS[slug] || slug;
}
function eyebrow(article){
  const brick = ['policial','politica'].includes(article.categorySlug);
  return `<span class="category-eyebrow${brick ? ' brick' : ''}">${article.category}</span>`;
}

/* ===== NAV: menu mobile + link ativo ===== */
function initNav(){
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      });
    });
  }

  // marca o link ativo comparando página + parâmetro ?cat=
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const currentCat = qs('cat');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    const [hrefPage, hrefQuery] = href.split('?');
    const hrefCat = hrefQuery ? new URLSearchParams(hrefQuery).get('cat') : null;
    const samePage = hrefPage === page;
    const sameCat = (hrefCat || null) === (currentCat || null);
    if(samePage && sameCat){
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

/* ===== TICKER: data/hora ao vivo ===== */
function initTicker(){
  const el = document.getElementById('tickerDate');
  if(!el) return;
  function update(){
    const now = new Date();
    const dias = ['DOM','SEG','TER','QUA','QUI','SEX','SÁB'];
    const dia = dias[now.getDay()];
    const data = now.toLocaleDateString('pt-BR', {day:'2-digit', month:'short'}).replace('.','').toUpperCase();
    const hora = now.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
    el.textContent = `${dia}, ${data} — ${hora}`;
  }
  update();
  setInterval(update, 30000);
}

/* ===== HOME ===== */
function renderHome(){
  const heroMount = document.getElementById('heroMount');
  if(!heroMount) return; // não é a home

  const featured = ARTICLES.find(a => a.featured) || ARTICLES[0];
  const rest = ARTICLES.filter(a => a !== featured);

  // "Mais recentes" (coluna esquerda): 4 matérias mais novas, sem contar o destaque
  const recent = rest.slice(0, 4);
  // Matérias secundárias abaixo do destaque
  const secondary = rest.slice(4, 7);
  // Ranking "Tendência"
  const trending = ARTICLES.filter(a => a.trending).sort((a,b) => a.trending - b.trending).slice(0,6);
  // Faixa de categoria (Entretenimento)
  const strip = ARTICLES.filter(a => a.categorySlug === 'entretenimento').slice(0,4);

  document.getElementById('recentList').innerHTML = recent.map(a => `
    <article class="recent-item">
      <a href="noticia.html?slug=${a.slug}"><img src="${a.image}" alt="${a.imageAlt}" loading="lazy"></a>
      ${eyebrow(a)}
      <h3><a href="noticia.html?slug=${a.slug}">${a.title}</a></h3>
      <span class="time-ago">${a.time}</span>
    </article>
  `).join('');

  heroMount.innerHTML = `
    <a href="noticia.html?slug=${featured.slug}" class="hero-card">
      <img src="${featured.image}" alt="${featured.imageAlt}">
      <span class="hero-badge">Destaque</span>
    </a>
    ${eyebrow(featured)}
    <h1 class="hero-title"><a href="noticia.html?slug=${featured.slug}">${featured.title}</a></h1>
    <p class="hero-dek">${featured.dek}</p>
    <div class="hero-meta"><span class="time-ago">${featured.time} · ${featured.readTime}</span></div>
  `;

  document.getElementById('secondaryList').innerHTML = secondary.map(a => `
    <article class="secondary-story">
      <a href="noticia.html?slug=${a.slug}"><img src="${a.image}" alt="${a.imageAlt}" loading="lazy"></a>
      <div>
        ${eyebrow(a)}
        <h3><a href="noticia.html?slug=${a.slug}">${a.title}</a></h3>
        <p>${a.dek}</p>
      </div>
    </article>
  `).join('');

  document.getElementById('trendingList').innerHTML = trending.map(a => `
    <div class="trending-item">
      <span class="trending-num">${String(a.trending).padStart(2,'0')}</span>
      <div>
        ${eyebrow(a)}
        <h4><a href="noticia.html?slug=${a.slug}">${a.title}</a></h4>
      </div>
    </div>
  `).join('');

  document.getElementById('stripList').innerHTML = strip.map(a => `
    <article class="strip-card">
      <a href="noticia.html?slug=${a.slug}"><img src="${a.image}" alt="${a.imageAlt}" loading="lazy"></a>
      ${eyebrow(a)}
      <h3><a href="noticia.html?slug=${a.slug}">${a.title}</a></h3>
      <span class="time-ago">${a.time}</span>
    </article>
  `).join('');
}

/* ===== CATEGORIA ===== */
function renderCategory(){
  const mount = document.getElementById('categoryMount');
  if(!mount) return; // não é a página de categoria

  const slug = qs('cat') || 'noticias';
  const label = catLabel(slug);
  document.getElementById('categoryTitle').textContent = label;
  document.title = `${label} — Folha Regional`;

  const items = ARTICLES.filter(a => a.categorySlug === slug);

  if(items.length === 0){
    mount.innerHTML = `
      <div class="empty-state">
        <div class="glyph">¯\\_(ツ)_/¯</div>
        <h3>Nenhuma matéria publicada em ${label} ainda</h3>
        <p>Assim que a redação publicar novas matérias nesta editoria, elas aparecem automaticamente aqui.</p>
        <a href="index.html">Voltar para a home</a>
      </div>
    `;
    return;
  }

  mount.innerHTML = `<div class="category-grid">${items.map(a => `
    <article class="strip-card">
      <a href="noticia.html?slug=${a.slug}"><img src="${a.image}" alt="${a.imageAlt}" loading="lazy"></a>
      ${eyebrow(a)}
      <h3><a href="noticia.html?slug=${a.slug}">${a.title}</a></h3>
      <span class="time-ago">${a.time}</span>
    </article>
  `).join('')}</div>`;
}

/* ===== MATÉRIA ===== */
function renderArticle(){
  const mount = document.getElementById('articleMount');
  if(!mount) return; // não é a página de matéria

  const slug = qs('slug');
  const article = ARTICLES.find(a => a.slug === slug) || ARTICLES[0];

  document.title = `${article.title} — Folha Regional`;
  document.getElementById('breadcrumbCat').textContent = catLabel(article.categorySlug);
  document.getElementById('breadcrumbCat').setAttribute('href', `categoria.html?cat=${article.categorySlug}`);

  mount.innerHTML = `
    <div>
      <div class="article-header">
        ${eyebrow(article)}
        <h1 class="article-title">${article.title}</h1>
        <p class="article-dek">${article.dek}</p>
        <div class="article-meta"><span class="time-ago">${article.time} · ${article.readTime}</span></div>
      </div>
      <img class="article-hero-img" src="${article.image.replace('700/460','1000/560')}" alt="${article.imageAlt}">
      <div class="article-body">
        ${article.body.map(p => `<p>${p}</p>`).join('')}
      </div>
      <div class="share-row">
        <span>Compartilhar</span>
        <a href="#" aria-label="Compartilhar no Facebook">f</a>
        <a href="#" aria-label="Compartilhar no Twitter/X">x</a>
        <a href="#" aria-label="Compartilhar no WhatsApp">wa</a>
      </div>
    </div>
  `;

  const related = ARTICLES.filter(a => a.categorySlug === article.categorySlug && a.slug !== article.slug).slice(0,4);
  const relatedMount = document.getElementById('relatedMount');
  if(relatedMount){
    relatedMount.innerHTML = `
      <div class="section-label"><span class="tag">Leia também</span><span class="rule"></span></div>
      <div class="related-box trending-list">
        ${related.map((a,i) => `
          <div class="trending-item">
            <span class="trending-num">${String(i+1).padStart(2,'0')}</span>
            <div>${eyebrow(a)}<h4><a href="noticia.html?slug=${a.slug}">${a.title}</a></h4></div>
          </div>
        `).join('')}
      </div>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTicker();
  renderHome();
  renderCategory();
  renderArticle();
  initNav(); // reaplica após render dinâmico, garante link ativo correto
});
