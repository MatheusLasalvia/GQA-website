/* GQA — JavaScript puro, organizado por funcionalidades e seletores BEM. */
document.documentElement.classList.add('has-js');
const WHATSAPP_NUMBER = '5581999125638';
const equipment = [
  ['Equipamentos','Bomba para piscina','Circulação eficiente e desempenho para o sistema.','⚙'],['Equipamentos','Filtro para piscina','Filtragem para manter a água limpa e saudável.','◉'],['Equipamentos','Motobomba','Potência e eficiência para circulação da água.','⚙'],['Limpeza','Aspirador para piscina','Facilita a limpeza do fundo da piscina.','⌁'],['Limpeza','Peneira para piscina','Retirada prática de folhas e resíduos.','⌁'],['Limpeza','Escova para piscina','Auxilia na limpeza das paredes e do fundo.','▤'],['Limpeza','Mangueira de Aspiração','Flexível e resistente UV.','〰'],['Iluminação','Refletor LED RGB','Iluminação colorida com controle remoto.','✧'],['Iluminação','Refletor LED Branco','Luz clean para piscinas modernas.','✧'],['Iluminação','Painel de Comando','Controle centralizado.','▦'],['Acessórios','Escada para Piscina','Inox, resistente, fixação segura.','⌑'],['Acessórios','Flutuador de Cloro','Distribui tabletes continuamente.','◌'],['Acessórios','Termômetro de Piscina','Medição precisa da temperatura.','🌡'],['Aquecimento','Trocador de Calor','Aquece com eficiência.','♨'],['Aquecimento','Aquecedor Solar (Placas)','Energia limpa para água quente.','☼'],['Aquecimento','Aquecedor Elétrico','Aquecimento rápido e controlado.','ϟ'],['Spa e Jacuzzi','Banheira de Hidromassagem','Relaxamento com jatos potentes.','♨'],['Spa e Jacuzzi','Bomba para Spa','Circulação e aquecimento.','⚙'],['Spa e Jacuzzi','Produtos Químicos para Spa','Linha específica para spas.','⚗']
].map(([category,name,description,icon])=>({category,name,description,icon}));
const chemistry = [
 ['Cloro','Cloro Granulado','Pó de alta dissolução. Destrói bactérias com ação imediata.','⚗'],['Cloro','Cloro Tablete (Triclorina)','Tabletes de liberação lenta. Age por dias.','⚗'],['Cloro','Cloro Líquido','Ação rápida para choque.','⚗'],['Algicidas','Algicida de Manutenção','Previne algas verdes, pretas e amarelas.','◉'],['Algicidas','Algicida de Choque','Elimina infestações severas em 24h.','◉'],['Clarificantes','Clarificante Líquido','Agrupa partículas e deixa a água cristalina.','◉'],['Clarificantes','Floculante','Remove impurezas em suspensão.','◉'],['Correção de pH','pH Menos','Reduz o pH para o nível ideal de 7,2 a 7,6.','⚗'],['Correção de pH','pH Mais','Eleva o pH para equilíbrio da água.','⚗'],['Estabilizantes','Ácido Cianúrico','Protege o cloro do sol. Prolonga a eficiência.','☼'],['Auxiliares','Redutor de Alcalinidade','Controla a alcalinidade total.','⚗'],['Auxiliares','Removedor de Manchas','Elimina manchas de metais e minerais.','✧'],['Auxiliares','Anticalcário','Previne incrustações calcárias.','◈']
].map(([category,name,description,icon])=>({category,name,description,icon}));

const productState = { equipment: 'Todos', chemistry: 'Todos', cart: [] };
const $ = (selector, context=document) => context.querySelector(selector);
const $$ = (selector, context=document) => [...context.querySelectorAll(selector)];

function createProductCard(product, type) {
  const article = document.createElement('article');
  article.className = 'product-card';
  article.innerHTML = `<span class="product-card__category"></span><div class="product-card__icon" aria-hidden="true"></div><h3></h3><p></p><div class="product-card__actions"><button type="button" data-add-product>Adicionar ao carrinho</button><a target="_blank" rel="noopener" aria-label="Pedir no WhatsApp">◔</a></div>`;
  $('.product-card__category', article).textContent = product.category;
  $('.product-card__icon', article).textContent = product.icon;
  $('h3', article).textContent = product.name;
  $('p', article).textContent = product.description;
  const addButton = $('[data-add-product]', article);
  addButton.addEventListener('click', () => addToCart(product.name));
  const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre: ${product.name}`);
  $('a', article).href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  return article;
}
function renderProducts(type) {
  const products = type === 'equipment' ? equipment : chemistry;
  const selected = productState[type];
  const filtered = selected === 'Todos' ? products : products.filter(product => product.category === selected);
  const grid = $(`[data-product-grid="${type}"]`);
  grid.replaceChildren(...filtered.map(product => createProductCard(product, type)));
}
function setupProductFilters() {
  $$('[data-filter-group]').forEach(group => {
    group.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      const type = group.dataset.filterGroup;
      productState[type] = button.dataset.filter;
      $$('[data-filter]', group).forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderProducts(type);
    });
  });
  renderProducts('equipment');
  renderProducts('chemistry');
}
function setupProductTabs() {
  $$('[data-product-tab]').forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.productTab;
    $$('[data-product-tab]').forEach(tab => {
      const active = tab === button;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    $$('[data-product-panel]').forEach(panel => panel.classList.toggle('is-active', panel.dataset.productPanel === selected));
  }));
}
function addToCart(name) {
  const existing = productState.cart.find(item => item.name === name);
  if (existing) existing.quantity += 1;
  else productState.cart.push({name, quantity:1});
  renderCart();
  openCart();
}
function renderCart() {
  const list = $('[data-cart-items]');
  const count = productState.cart.reduce((total,item)=>total+item.quantity,0);
  const cartButton = $('[data-cart-open]');
  if (cartButton) cartButton.setAttribute('aria-label', count ? `Abrir carrinho com ${count} ${count === 1 ? 'item' : 'itens'}` : 'Abrir carrinho de orçamento');
  if (cartButton) { cartButton.classList.remove('cart-bump'); void cartButton.offsetWidth; cartButton.classList.add('cart-bump'); }
  if (!productState.cart.length) {
    list.innerHTML = '<p class="cart__empty">Seu carrinho está vazio.</p>';
    return;
  }
  list.replaceChildren(...productState.cart.map(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    const label = document.createElement('span');
    label.textContent = `${item.name} × ${item.quantity}`;
    const remove = document.createElement('button');
    remove.type = 'button'; remove.textContent = 'Remover';
    remove.addEventListener('click', () => {
      productState.cart = productState.cart.filter(product => product.name !== item.name);
      renderCart();
    });
    row.append(label,remove); return row;
  }));
}
function openCart() { $('[data-cart]').classList.add('is-open'); $('[data-cart]').setAttribute('aria-hidden','false'); document.body.classList.add('is-locked'); }
function closeCart() { $('[data-cart]').classList.remove('is-open'); $('[data-cart]').setAttribute('aria-hidden','true'); document.body.classList.remove('is-locked'); }
function setupCart() {
  $('[data-cart-open]').addEventListener('click',openCart);
  $$('[data-cart-close]').forEach(button => button.addEventListener('click',closeCart));
  $('[data-cart-send]').addEventListener('click', () => {
    if (!productState.cart.length) return;
    const lines = productState.cart.map(item => `• ${item.name} — quantidade: ${item.quantity}`).join('\n');
    const message = encodeURIComponent(`Olá! Gostaria de solicitar um orçamento para:\n${lines}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,'_blank','noopener');
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart();});
}
function setupMobileMenu() {
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const setMenuState = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.classList.toggle('is-active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('is-locked', false);
  };

  toggle.addEventListener('click', () => {
    setMenuState(!menu.classList.contains('is-open'));
  });

  $$('a', menu).forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuState(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!menu.classList.contains('is-open')) return;
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      setMenuState(false);
    }
  });
}
function setupFaq() {
  $$('.faq__item > button').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.faq__item');
    const open = item.classList.toggle('is-open');
    button.setAttribute('aria-expanded',String(open));
  }));
}
function setupCarousel() {
  const slides = $$('.hero-carousel__slide');
  const dots = $$('[data-slide-to]');
  if (!slides.length) return;
  let active = 0;
  let interval;
  const show = index => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === active));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === active));
  };
  const restart = () => {
    clearInterval(interval);
    interval = setInterval(() => show(active + 1), 6000);
  };
  $('[data-slide-prev]').addEventListener('click', event => { event.stopPropagation(); show(active - 1); restart(); });
  $('[data-slide-next]').addEventListener('click', event => { event.stopPropagation(); show(active + 1); restart(); });
  dots.forEach(dot => dot.addEventListener('click', event => { event.stopPropagation(); show(Number(dot.dataset.slideTo)); restart(); }));
  slides.forEach(slide => slide.addEventListener('click', () => {
    const message = encodeURIComponent(`Olá! Tenho interesse em ${slide.dataset.product}. Pode me passar mais informações?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
  }));
  restart();
}
function setupVideoIntro() {
  const section = $('.video-intro');
  if (!section) return;
  const video = $('[data-video-logo]');
  const logo = $('[data-video-logo]');
  const overlay = $('[data-video-overlay]');
  const arrow = $('[data-video-scroll]');
  let ticking = false;
  const update = () => {
    const rect = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const logoProgress = Math.min(1, Math.max(0, (progress - 0.42) / 0.58));
    const videoEl = $('.video-intro__video');
    videoEl.style.transform = `scale(${1 + progress * 0.14})`;
    logo.style.opacity = logoProgress;
    logo.style.transform = `translate(-50%, -50%) scale(${0.3 + logoProgress * 0.7})`;
    overlay.style.background = `rgba(0,8,20,${0.2 + logoProgress * 0.5})`;
    arrow.style.opacity = Math.max(0, 1 - progress * 5);
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
function setupDirectionalReveals() {
  const elements = $$('.anim-on-view');
  if (!('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('in')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
  }), { threshold: [0, 0.25, 0.5] });
  elements.forEach(element => observer.observe(element));
}
function setupScrollEffects() {
  const header = $('.header'); const progress = $('.scroll-progress__bar');
  const update = () => {
    header.classList.toggle('is-scrolled',window.scrollY>50);
    const max = document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width = `${max>0 ? window.scrollY/max*100 : 0}%`;
  };
  window.addEventListener('scroll',update,{passive:true}); update();
  const revealElements = $$('.reveal');
  const directionalElements = $$('.anim-on-view');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
    }),{threshold:.15,rootMargin:'0px 0px -35px 0px'});
    revealElements.forEach(element=>revealObserver.observe(element));
    const directionalObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('in');directionalObserver.unobserve(entry.target);}
    }),{threshold:[0,.15,.35]});
    directionalElements.forEach(element=>directionalObserver.observe(element));
  } else {
    revealElements.forEach(element=>element.classList.add('is-visible'));
    directionalElements.forEach(element=>element.classList.add('in'));
  }
  setupCounters();
}
function setupCounters(){
  const counters=$$('[data-count]');
  if(!counters.length)return;
  const animate=(el)=>{
    if(el.dataset.countAnimated==='true')return;
    el.dataset.countAnimated='true';
    const target=Number(el.dataset.count)||0;
    const suffix=(target===30||target===1000)?'+':'';
    const start=performance.now(),duration=1600;
    const tick=(now)=>{
      const progress=Math.min(1,(now-start)/duration);
      const eased=1-Math.pow(1-progress,3);
      const value=Math.round(target*eased);
      el.textContent=target>=1000?value.toLocaleString('pt-BR'):String(value);
      if(progress<1)requestAnimationFrame(tick);else if(suffix)el.textContent+=suffix;
    };
    requestAnimationFrame(tick);
  };
  if(!('IntersectionObserver' in window)){counters.forEach(animate);return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){animate(entry.target);observer.unobserve(entry.target);}
  }),{threshold:.4});
  counters.forEach(el=>observer.observe(el));
}
function init() {
  $('[data-year]').textContent = new Date().getFullYear();
  setupMobileMenu(); setupCart(); setupFaq(); setupCarousel(); setupScrollEffects(); setupVideoIntro(); setupDirectionalReveals();
}
document.addEventListener('DOMContentLoaded',init);
