const WHATSAPP_NUMBER = '22671455252';

const vehicles = [
  {
    id: 'toyota-hilux',
    name: 'Toyota Hilux',
    category: 'pickup',
    categoryLabel: 'Pick-up',
    image: 'assets/toyota-hilux-showroom.jpg',
    meta: ['Pick-up', 'Gris'],
    tags: ['Pick-up', 'Véhicule de showroom', 'Import & export'],
    description: 'Un pick-up reconnu pour sa polyvalence, présenté dans les espaces SupraCar. Contactez notre équipe pour connaître sa configuration exacte, ses options et sa disponibilité.'
  },
  {
    id: 'toyota-yaris',
    name: 'Toyota Yaris',
    category: 'citadine',
    categoryLabel: 'Citadine',
    image: 'assets/toyota-yaris-showroom.jpg',
    meta: ['Citadine', 'Blanc'],
    tags: ['Citadine', 'Véhicule de showroom', 'Déplacements urbains'],
    description: 'Une citadine compacte et facile à vivre, idéale pour les déplacements quotidiens à Ouagadougou. Demandez à notre équipe les caractéristiques et la disponibilité actualisées.'
  },
  {
    id: 'berline-blanche',
    name: 'Berline blanche',
    category: 'berline',
    categoryLabel: 'Berline',
    image: 'assets/berline-blanche-showroom.jpg',
    meta: ['Berline', 'Blanc'],
    tags: ['Berline', 'Véhicule de showroom', 'Sur demande'],
    description: 'Une berline élégante exposée chez SupraCar. Notre équipe vous précisera la marque, le modèle, la finition et toutes les informations techniques sur simple demande.'
  },
  {
    id: 'toyota-rav4',
    name: 'Toyota RAV4',
    category: 'suv',
    categoryLabel: 'SUV',
    image: 'assets/toyota-rav4-showroom.jpg',
    meta: ['SUV', 'Blanc'],
    tags: ['SUV', 'Véhicule de showroom', 'Famille & trajet'],
    description: 'Un SUV spacieux pensé pour le confort et la route. Présenté chez SupraCar, il peut être étudié selon vos besoins de déplacement, de famille ou de profession.'
  },
  {
    id: 'suv-blanc',
    name: 'SUV blanc',
    category: 'suv',
    categoryLabel: 'SUV',
    image: 'assets/suv-blanc-showroom.jpg',
    meta: ['SUV', 'Blanc'],
    tags: ['SUV', 'Véhicule de showroom', 'Sur demande'],
    description: 'Un SUV au profil dynamique visible dans notre showroom. Contactez-nous pour confirmer son identité exacte, son équipement et sa disponibilité.'
  },
  {
    id: 'pickup-gris',
    name: 'Pick-up gris',
    category: 'pickup',
    categoryLabel: 'Pick-up',
    image: 'assets/pickup-gris-showroom.jpg',
    meta: ['Pick-up', 'Gris'],
    tags: ['Pick-up', 'Véhicule de showroom', 'Utilitaire & professionnel'],
    description: 'Un pick-up gris destiné aux particuliers comme aux professionnels. Notre équipe vous renseignera sur la motorisation, la cabine, les options et les modalités d’acquisition.'
  }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function normalize(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createVehicleCard(vehicle) {
  const card = document.createElement('article');
  card.className = 'vehicle-card';
  card.dataset.category = vehicle.category;
  card.dataset.search = normalize(`${vehicle.name} ${vehicle.categoryLabel} ${vehicle.meta.join(' ')}`);
  card.dataset.color = normalize(vehicle.meta.slice(-1)[0]);
  card.innerHTML = `
    <div class="vehicle-image">
      <img src="${vehicle.image}" alt="${vehicle.name} chez SupraCar" loading="lazy">
      <span class="vehicle-category">${vehicle.categoryLabel}</span>
    </div>
    <div class="vehicle-body">
      <h3>${vehicle.name}</h3>
      <div class="vehicle-meta">${vehicle.meta.map(item => `<span>${item}</span>`).join('')}</div>
      <div class="vehicle-footer">
        <strong>Détails sur demande</strong>
        <button type="button" aria-label="Voir ${vehicle.name}">Découvrir <svg class="icon"><use href="#i-arrow"/></svg></button>
      </div>
    </div>`;
  card.querySelector('button').addEventListener('click', () => openVehicle(vehicle));
  return card;
}

function renderVehicles(filter = 'all') {
  const grid = $('#vehicleGrid');
  if (!grid) return;
  const visibleVehicles = filter === 'all' ? vehicles : vehicles.filter(vehicle => vehicle.category === filter);
  grid.innerHTML = '';
  visibleVehicles.forEach(vehicle => grid.appendChild(createVehicleCard(vehicle)));
  const count = $('#resultCount');
  if (count) count.textContent = `${visibleVehicles.length} véhicule${visibleVehicles.length > 1 ? 's' : ''}`;
}

function openVehicle(vehicle) {
  const dialog = $('#vehicleDialog');
  if (!dialog) return;
  $('#dialogImage').src = vehicle.image;
  $('#dialogImage').alt = vehicle.name;
  $('#dialogCategory').textContent = vehicle.categoryLabel;
  $('#dialogTitle').textContent = vehicle.name;
  $('#dialogDescription').textContent = vehicle.description;
  $('#dialogTags').innerHTML = vehicle.tags.map(tag => `<span>${tag}</span>`).join('');
  $('#dialogWhatsapp').href = whatsappLink(`Bonjour SupraCar, je suis intéressé(e) par le véhicule « ${vehicle.name} » présenté sur votre site. Est-il disponible ? Pouvez-vous me donner plus de détails ?`);
  dialog.showModal();
  document.body.classList.add('modal-open');
}

renderVehicles();

const filters = $('#catalogueFilters');
if (filters) {
  filters.addEventListener('click', event => {
    const button = event.target.closest('.filter');
    if (!button || button.hasAttribute('data-filter-reset')) return;
    $$('.filter[data-filter]', filters).forEach(filter => {
      const isActive = filter === button;
      filter.classList.toggle('active', isActive);
      filter.setAttribute('aria-pressed', String(isActive));
    });
    renderVehicles(button.dataset.filter);
  });
  const reset = filters.querySelector('[data-filter-reset]');
  if (reset) {
    reset.addEventListener('click', () => {
      $$('.filter[data-filter]', filters).forEach((filter, index) => {
        const isActive = index === 0;
        filter.classList.toggle('active', isActive);
        filter.setAttribute('aria-pressed', String(isActive));
      });
      renderVehicles('all');
    });
  }
}

const homeSearch = $('#homeSearch');
if (homeSearch) {
  homeSearch.addEventListener('submit', event => {
    event.preventDefault();
    const keyword = normalize($('#searchKeyword').value);
    const category = $('#searchCategory').value;
    const color = $('#searchColor').value;
    let found = 0;
    $$('#vehicleGrid .vehicle-card').forEach(card => {
      const matchKeyword = !keyword || card.dataset.search.includes(keyword);
      const matchCategory = !category || card.dataset.category === category;
      const matchColor = !color || card.dataset.color.includes(color);
      const visible = matchKeyword && matchCategory && matchColor;
      card.hidden = !visible;
      if (visible) found += 1;
    });
    $('#homeSearchStatus').textContent = `${found} véhicule${found > 1 ? 's' : ''} correspondent à votre recherche.`;
    $('#vehicules').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

const categoryStage = $('[data-category-stage]');
if (categoryStage) {
  const categories = [
    { name: 'Toyota Hilux', label: 'PICK-UP', image: 'assets/toyota-hilux-showroom.jpg', desc: 'Un pick-up polyvalent pour le travail comme pour l’évasion.' },
    { name: 'Toyota Yaris', label: 'CITADINE', image: 'assets/toyota-yaris-showroom.jpg', desc: 'Une citadine agile pour vos déplacements urbains.' },
    { name: 'Berline blanche', label: 'BERLINE', image: 'assets/berline-blanche-showroom.jpg', desc: 'Une silhouette élégante pour tous vos trajets.' },
    { name: 'Toyota RAV4', label: 'SUV', image: 'assets/toyota-rav4-showroom.jpg', desc: 'De l’espace et du confort pour la route.' },
    { name: 'Pick-up gris', label: 'UTILITAIRE', image: 'assets/pickup-gris-showroom.jpg', desc: 'Un véhicule robuste pour les usages professionnels.' }
  ];
  let activeIndex = 0;
  const pillsHost = $('[data-category-pills]');
  categories.forEach((category, index) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'category-pill';
    pill.textContent = category.label;
    pill.addEventListener('click', () => { activeIndex = index; renderCategory(); });
    pillsHost.appendChild(pill);
  });
  function renderCategory() {
    const active = categories[activeIndex];
    const prev = categories[(activeIndex - 1 + categories.length) % categories.length];
    const next = categories[(activeIndex + 1) % categories.length];
    $('[data-category-prev-img]').src = prev.image;
    $('[data-category-active-img]').src = active.image;
    $('[data-category-active-img]').alt = active.name;
    $('[data-category-next-img]').src = next.image;
    $('[data-category-kicker]').textContent = active.label;
    $('[data-category-name]').textContent = active.name;
    $('[data-category-desc]').textContent = active.desc;
    $$('.category-pill').forEach((pill, index) => pill.classList.toggle('active', index === activeIndex));
  }
  $('[data-category-prev]').addEventListener('click', () => { activeIndex = (activeIndex - 1 + categories.length) % categories.length; renderCategory(); });
  $('[data-category-next]').addEventListener('click', () => { activeIndex = (activeIndex + 1) % categories.length; renderCategory(); });
  renderCategory();
}

const showroomImage = $('#showroomImage');
if (showroomImage) {
  let showroomIndex = 0;
  let autoTimer = null;
  const ticksHost = $('#showroomTicks');
  vehicles.forEach((vehicle, index) => {
    const tick = document.createElement('button');
    tick.type = 'button';
    tick.className = 'showroom-tick';
    tick.setAttribute('aria-label', `Voir ${vehicle.name}`);
    tick.addEventListener('click', () => { showroomIndex = index; renderShowroom(); });
    ticksHost.appendChild(tick);
  });
  function renderShowroom() {
    const vehicle = vehicles[showroomIndex];
    showroomImage.src = vehicle.image;
    showroomImage.alt = `${vehicle.name} chez SupraCar`;
    $('#showroomCategory').textContent = vehicle.categoryLabel;
    $('#showroomName').textContent = vehicle.name;
    $('#showroomDescription').textContent = vehicle.description;
    $$('.showroom-tick').forEach((tick, index) => tick.classList.toggle('active', index === showroomIndex));
  }
  function moveShowroom(direction) {
    showroomIndex = (showroomIndex + direction + vehicles.length) % vehicles.length;
    renderShowroom();
  }
  $('#showroomPrev').addEventListener('click', () => moveShowroom(-1));
  $('#showroomNext').addEventListener('click', () => moveShowroom(1));
  $('#showroomAuto').addEventListener('click', event => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      event.currentTarget.classList.remove('active');
      event.currentTarget.textContent = 'Lecture auto';
    } else {
      autoTimer = setInterval(() => moveShowroom(1), 5000);
      event.currentTarget.classList.add('active');
      event.currentTarget.textContent = 'Arrêter la lecture';
    }
  });
  $$('.showroom-hotspot').forEach(hotspot => hotspot.addEventListener('click', () => {
    $('#showroomTip').textContent = hotspot.dataset.tip;
  }));
  renderShowroom();

  let configStep = 1;
  const configForm = $('#configForm');
  function renderConfigStep() {
    $$('.config-step').forEach(step => step.classList.toggle('active', Number(step.dataset.configStep) === configStep));
    $$('.config-progress i').forEach((bar, index) => bar.classList.toggle('active', index < configStep));
    $('#configStepNumber').textContent = configStep;
    $('#configBack').hidden = configStep === 1;
    $('#configNext').hidden = configStep === 4;
    $('#configSend').hidden = configStep !== 4;
    $('#configError').textContent = '';
  }
  $('#configNext').addEventListener('click', () => {
    const current = $(`.config-step[data-config-step="${configStep}"]`);
    if (!current.querySelector('input:checked')) {
      $('#configError').textContent = 'Veuillez sélectionner une option pour continuer.';
      return;
    }
    configStep = Math.min(4, configStep + 1);
    renderConfigStep();
  });
  $('#configBack').addEventListener('click', () => {
    configStep = Math.max(1, configStep - 1);
    renderConfigStep();
  });
  configForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(configForm);
    const vehicle = vehicles[showroomIndex];
    const text = `Bonjour SupraCar,\n\nJe souhaite préparer une demande dans le showroom.\n\nVéhicule : ${vehicle.name}\nMotorisation : ${data.get('motorisation') || ''}\nÉtat recherché : ${data.get('etat') || ''}\nBudget : ${data.get('budget') || ''}\nCouleur : ${data.get('couleur') || ''}`;
    window.open(whatsappLink(text), '_blank', 'noopener');
  });
  renderConfigStep();
}

const contactForm = $('#contactForm');
if (contactForm) {
  const requestedService = new URLSearchParams(window.location.search).get('service');
  if (requestedService) $('#serviceSelect').value = requestedService;
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const text = `Bonjour SupraCar,\n\nJe vous contacte pour : ${data.get('service')}.\n\nNom : ${String(data.get('nom')).trim()}\nTéléphone : ${String(data.get('telephone')).trim()}\n\n${String(data.get('message')).trim()}`;
    window.open(whatsappLink(text), '_blank', 'noopener');
  });
}

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
if (menuToggle && mainNav) {
  const closeMenu = () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    menuToggle.innerHTML = '<svg class="icon"><use href="#i-menu"/></svg>';
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    menuToggle.innerHTML = `<svg class="icon"><use href="#${isOpen ? 'i-close' : 'i-menu'}"/></svg>`;
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  const currentPage = document.body.dataset.page || 'index';
  $$('.main-nav a').forEach(link => link.classList.toggle('active', link.dataset.nav === currentPage));
}

const header = $('#siteHeader');
if (header) {
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}

const revealItems = $$('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

const lightbox = $('#lightbox');
$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  if (!lightbox) return;
  $('#lightboxImage').src = item.dataset.image;
  $('#lightboxImage').alt = item.dataset.caption;
  $('#lightboxCaption').textContent = item.dataset.caption;
  lightbox.showModal();
  document.body.classList.add('modal-open');
}));

const vehicleDialog = $('#vehicleDialog');
const closeDialog = $('[data-close-dialog]');
if (closeDialog && vehicleDialog) closeDialog.addEventListener('click', () => vehicleDialog.close());
const closeLightbox = $('[data-close-lightbox]');
if (closeLightbox && lightbox) closeLightbox.addEventListener('click', () => lightbox.close());

[vehicleDialog, lightbox].filter(Boolean).forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!vehicleDialog?.open && !lightbox?.open) document.body.classList.remove('modal-open');
  });
});

const year = $('#year');
if (year) year.textContent = new Date().getFullYear();
