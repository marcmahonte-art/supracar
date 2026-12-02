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

const vehicleGrid = document.getElementById('vehicleGrid');
const filters = document.getElementById('catalogueFilters');
const resultCount = document.getElementById('resultCount');
const vehicleDialog = document.getElementById('vehicleDialog');

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createVehicleCard(vehicle) {
  const card = document.createElement('article');
  card.className = 'vehicle-card';
  card.dataset.category = vehicle.category;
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
  const visibleVehicles = filter === 'all' ? vehicles : vehicles.filter(vehicle => vehicle.category === filter);
  vehicleGrid.innerHTML = '';
  visibleVehicles.forEach(vehicle => vehicleGrid.appendChild(createVehicleCard(vehicle)));
  resultCount.textContent = `${visibleVehicles.length} véhicule${visibleVehicles.length > 1 ? 's' : ''}`;
}

function openVehicle(vehicle) {
  document.getElementById('dialogImage').src = vehicle.image;
  document.getElementById('dialogImage').alt = vehicle.name;
  document.getElementById('dialogCategory').textContent = vehicle.categoryLabel;
  document.getElementById('dialogTitle').textContent = vehicle.name;
  document.getElementById('dialogDescription').textContent = vehicle.description;
  document.getElementById('dialogTags').innerHTML = vehicle.tags.map(tag => `<span>${tag}</span>`).join('');
  document.getElementById('dialogWhatsapp').href = whatsappLink(`Bonjour SupraCar, je suis intéressé(e) par le véhicule « ${vehicle.name} » présenté sur votre site. Est-il disponible ? Pouvez-vous me donner plus de détails ?`);
  vehicleDialog.showModal();
  document.body.classList.add('modal-open');
}

filters.addEventListener('click', event => {
  const button = event.target.closest('.filter');
  if (!button) return;
  filters.querySelectorAll('.filter').forEach(filter => {
    const isActive = filter === button;
    filter.classList.toggle('active', isActive);
    filter.setAttribute('aria-pressed', String(isActive));
  });
  renderVehicles(button.dataset.filter);
});

renderVehicles();

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  menuToggle.innerHTML = `<svg class="icon"><use href="#${isOpen ? 'i-close' : 'i-menu'}"/></svg>`;
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  menuToggle.innerHTML = '<svg class="icon"><use href="#i-menu"/></svg>';
}));

// Apparition des sections
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Navigation active et état de l'en-tête
const header = document.getElementById('siteHeader');
const navLinks = [...mainNav.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  let activeId = 'accueil';
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= 180) activeId = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`));
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Formulaire : ouverture de WhatsApp avec le message prérempli
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const nom = String(data.get('nom')).trim();
  const telephone = String(data.get('telephone')).trim();
  const service = String(data.get('service'));
  const message = String(data.get('message')).trim();
  const text = `Bonjour SupraCar,\n\nJe vous contacte pour : ${service}.\n\nNom : ${nom}\nTéléphone : ${telephone}\n\n${message}`;
  window.open(whatsappLink(text), '_blank', 'noopener');
});

// Présélection du service depuis les cartes et le pied de page
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.getElementById('serviceSelect');
    select.value = link.dataset.service;
  });
});

// Galerie et lightbox
const lightbox = document.getElementById('lightbox');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    document.getElementById('lightboxImage').src = item.dataset.image;
    document.getElementById('lightboxImage').alt = item.dataset.caption;
    document.getElementById('lightboxCaption').textContent = item.dataset.caption;
    lightbox.showModal();
    document.body.classList.add('modal-open');
  });
});

// Fermeture des dialogues
document.querySelector('[data-close-dialog]').addEventListener('click', () => vehicleDialog.close());
document.querySelector('[data-close-lightbox]').addEventListener('click', () => lightbox.close());
[vehicleDialog, lightbox].forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!vehicleDialog.open && !lightbox.open) document.body.classList.remove('modal-open');
  });
});

// Année du copyright
document.getElementById('year').textContent = new Date().getFullYear();
