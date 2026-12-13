// Mahalle Bakım Ağı — Mobil Kart Tabanlı Uygulama Mantığı
const state = {
  activeModule: null, // null = 3-card home showcase, or 'pets' | 'volunteers' | 'emergency'
  volunteersCount: 22,
  matchedCount: 12,
  petFilter: 'all',
  streetFilter: 'all',
  favorites: new Set(),
  streetClinic: {
    all: 'Kemalpaşa genelinde 3 anlaşmalı klinik nöbetleşe hizmet veriyor',
    'Bağlar Caddesi': 'En yakın nöbetçi: Serdivan Pati Veteriner (4 dk)',
    'Medeniyet Bulvarı': 'En yakın klinik: Kemalpaşa Dost Veteriner (3 dk)',
    'Üniversite Caddesi': 'En yakın klinik: Yeşil Vadi Veteriner (5 dk)',
    '14. Sokak': 'En yakın nöbetçi: Serdivan Pati Veteriner (6 dk)',
    'Kemalpaşa Parkı Çevresi': 'Kemalpaşa Dost Veteriner (5 dk · akşam yürüyüş hattı)'
  },
  pets: [
    {
      id: 'SKR-104',
      name: 'Pamuk',
      type: 'dog',
      beginner: true,
      age: '1,5 yaş · Dişi · 14 kg',
      image: 'assets/pet-pamuk-real.jpg',
      desc: 'Tasmaya alışkın, sakin ve yürüyüşü çok seviyor. Apartman hayatına çabuk uyum sağlıyor.',
      matched: false,
      matchInfo: null
    },
    {
      id: 'SKR-112',
      name: 'Tarçın',
      type: 'cat',
      beginner: true,
      age: '1 yaş · Erkek · 4 kg',
      image: 'assets/pet-tarcin-real.jpg',
      desc: 'Kum eğitimi tam, kendi halinde ve uysal. Evde sakin bir arkadaş arayanlara çok uygun.',
      matched: false,
      matchInfo: null
    },
    {
      id: 'SKR-119',
      name: 'Lokum',
      type: 'dog',
      beginner: false,
      age: '7 aylık · Erkek · 8 kg',
      image: 'assets/pet-lokum-real.jpg',
      desc: 'Oyunu ve parkı çok seven enerjik bir yavru. Sabah-akşam kısa yürüyüşlerle hemen yoruluyor.',
      matched: false,
      matchInfo: null
    },
    {
      id: 'SKR-125',
      name: 'Zeytin',
      type: 'cat',
      beginner: true,
      age: '2 yaş · Dişi · 3,8 kg',
      image: 'assets/pet-zeytin-real.jpg',
      desc: 'Sessiz, sevilmeyi seven ve insanlara hemen ısınan bir kedi. İlk kez sahiplenecekler için birebir.',
      matched: false,
      matchInfo: null
    }
  ],
  volunteers: [
    {
      id: 1,
      name: 'Ayşe Yılmaz',
      initials: 'AY',
      street: 'Bağlar Caddesi',
      supports: ['Gezdirme', 'Besleme', 'Acil Destek'],
      availability: 'Pzt–Cum · 17:30–21:00'
    },
    {
      id: 2,
      name: 'Emre Karahan',
      initials: 'EK',
      street: 'Medeniyet Bulvarı',
      supports: ['Gezdirme', 'Geçici Gözetim'],
      availability: 'Her gün · 08:00–10:30'
    },
    {
      id: 3,
      name: 'Selin Demirtaş',
      initials: 'SD',
      street: 'Üniversite Caddesi',
      supports: ['Besleme', 'Geçici Gözetim', 'Acil Destek'],
      availability: 'Pzt–Cum · 10:00–18:00'
    },
    {
      id: 4,
      name: 'Murat Özkan',
      initials: 'MÖ',
      street: '14. Sokak',
      supports: ['Gezdirme', 'Acil Destek'],
      availability: 'Pzt–Paz · 19:00–22:30'
    },
    {
      id: 5,
      name: 'Elif Çelik',
      initials: 'EÇ',
      street: 'Kemalpaşa Parkı Çevresi',
      supports: ['Besleme', 'Gezdirme'],
      availability: 'Her gün · 18:00–20:00'
    },
    {
      id: 6,
      name: 'Burak Arslan',
      initials: 'BA',
      street: 'Bağlar Caddesi',
      supports: ['Geçici Gözetim', 'Besleme'],
      availability: 'Cmt, Paz · 09:00–20:00'
    }
  ]
};

const homeStage = document.getElementById('homeStage');
const moduleStage = document.getElementById('moduleStage');
const mobileDeckNav = document.getElementById('mobileDeckNav');
const petsGrid = document.getElementById('petsGrid');
const volunteersGrid = document.getElementById('volunteersGrid');
const streetClinicBanner = document.getElementById('streetClinicBanner');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
}

function renderCounters() {
  const availablePets = state.pets.filter((p) => !p.matched).length;
  const petStr = String(availablePets).padStart(2, '0');
  const volStr = `${state.volunteersCount}+`;
  document.getElementById('cardPetCount').textContent = petStr;
  document.getElementById('cardMatchCount').textContent = `${state.matchedCount}+`;
  document.getElementById('cardVolCount').textContent = volStr;
  const heroPetStat = document.getElementById('heroPetStat');
  const heroVolStat = document.getElementById('heroVolStat');
  if (heroPetStat) heroPetStat.textContent = petStr;
  if (heroVolStat) heroVolStat.textContent = volStr;
}

// Navigation between Home 3-Card Deck & Active Module Screen (Smooth Transitions)
let navTimer = null;

function openModule(name) {
  clearTimeout(navTimer);
  const comingFromHome = !state.activeModule;
  const switchingModules = state.activeModule && state.activeModule !== name;
  state.activeModule = name;

  const activateTarget = () => {
    homeStage.classList.add('hidden');
    homeStage.classList.remove('stage-leaving', 'stage-entering');
    mobileDeckNav.style.display = 'none';
    moduleStage.classList.add('active');
    moduleStage.classList.remove('stage-leaving');

    ['pets', 'volunteers', 'emergency'].forEach((key) => {
      const el = document.getElementById(`screen-${key}`);
      el.classList.remove('screen-enter');
      if (key === name) {
        el.style.display = 'block';
        void el.offsetWidth;
        el.classList.add('screen-enter');
      } else {
        el.style.display = 'none';
      }
    });

    if (name === 'pets') renderPets();
    if (name === 'volunteers') renderVolunteers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (comingFromHome) {
    homeStage.classList.add('stage-leaving');
    navTimer = setTimeout(activateTarget, 170);
  } else if (switchingModules) {
    activateTarget();
  } else {
    activateTarget();
  }
}

function goHome() {
  if (!state.activeModule) return;
  clearTimeout(navTimer);
  state.activeModule = null;
  moduleStage.classList.add('stage-leaving');

  navTimer = setTimeout(() => {
    moduleStage.classList.remove('active', 'stage-leaving');
    homeStage.classList.remove('hidden', 'stage-leaving');
    homeStage.classList.remove('stage-entering');
    void homeStage.offsetWidth;
    homeStage.classList.add('stage-entering');
    mobileDeckNav.style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 170);
}

document.querySelectorAll('[data-open-module]').forEach((btn) => {
  btn.addEventListener('click', () => openModule(btn.dataset.openModule));
});

document.querySelectorAll('[data-back-home]').forEach((btn) => {
  btn.addEventListener('click', goHome);
});

document.getElementById('brandHomeBtn').addEventListener('click', goHome);

// Mobile Deck Switcher (on phone screens)
mobileDeckNav.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-deck]');
  if (!btn) return;
  const key = btn.dataset.deck;
  document.querySelectorAll('.mobile-deck-btn').forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.phone-card').forEach((card) => {
    card.classList.toggle('mobile-active', card.dataset.cardKey === key);
  });
});

// Pets Rendering
function renderPets() {
  const filtered = state.pets.filter((pet) => {
    if (state.petFilter === 'all') return true;
    if (state.petFilter === 'beginner') return pet.beginner;
    return pet.type === state.petFilter;
  });

  petsGrid.innerHTML = filtered
    .map((pet, idx) => {
      const saved = state.favorites.has(pet.id);
      return `
      <article class="pet-card grid-item-anim" style="animation-delay: ${idx * 45}ms;">
        <div class="pet-photo">
          <img src="${pet.image}" alt="${pet.name}" />
          <button type="button" class="fav-btn ${saved ? 'saved' : ''}" data-fav-id="${pet.id}" aria-label="Favorile">
            ${saved ? '♥' : '♡'}
          </button>
        </div>
        <div class="pet-body">
          <div class="pet-top">
            <h3 class="pet-name">${pet.name}</h3>
            <span class="pill-tag ${pet.matched ? 'matched' : ''}">${pet.matched ? 'Eşleşti' : pet.id}</span>
          </div>
          <div class="pet-meta">${pet.age}</div>
          <p class="pet-desc">${pet.desc}</p>
          ${
            pet.matched
              ? `<div class="match-note">${pet.matchInfo.adopter} (${pet.matchInfo.street}) · ${pet.matchInfo.neighbor}</div>`
              : ''
          }
          <button
            type="button"
            class="btn ${pet.matched ? 'btn-soft' : 'btn-dark'} btn-sm btn-block"
            data-adopt-id="${pet.id}"
            ${pet.matched ? 'disabled' : ''}
          >
            ${pet.matched ? 'Yuvasını Buldu' : 'Sahiplen & Komşu Seç'}
          </button>
        </div>
      </article>
    `;
    })
    .join('');
}

document.getElementById('petFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-chip');
  if (!btn) return;
  document.querySelectorAll('#petFilters .filter-chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.petFilter = btn.dataset.filter;
  renderPets();
});

// Volunteers Rendering
function renderVolunteers() {
  const filtered = state.volunteers.filter((v) =>
    state.streetFilter === 'all' ? true : v.street === state.streetFilter
  );

  const streetLabel = state.streetFilter === 'all' ? 'Tüm Kemalpaşa Sokakları' : state.streetFilter;
  streetClinicBanner.classList.remove('banner-flash');
  void streetClinicBanner.offsetWidth;
  streetClinicBanner.classList.add('banner-flash');
  streetClinicBanner.innerHTML = `
    <span><strong>${streetLabel}</strong> · ${filtered.length} gönüllü</span>
    <span>${state.streetClinic[state.streetFilter]}</span>
  `;

  volunteersGrid.innerHTML = filtered
    .map(
      (vol, idx) => `
      <article class="vol-item grid-item-anim" style="animation-delay: ${idx * 40}ms;">
        <div class="vol-head">
          <div class="vol-user">
            <div class="vol-avatar">${vol.initials}</div>
            <div>
              <div class="vol-name">${vol.name}</div>
              <div class="vol-street">${vol.street} · Muhtarlık onaylı</div>
            </div>
          </div>
          <button type="button" class="btn btn-dark btn-sm" data-care-vol="${vol.name}">Destek İste</button>
        </div>
        <div class="vol-time">${vol.availability}</div>
        <div class="vol-tags">
          ${vol.supports.map((s) => `<span class="pill-tag">${s}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

document.getElementById('streetFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-chip');
  if (!btn) return;
  document.querySelectorAll('#streetFilters .filter-chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.streetFilter = btn.dataset.street;
  renderVolunteers();
});

// Modals
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
}

document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeAllModals));
document.querySelectorAll('.modal-backdrop').forEach((el) => {
  el.addEventListener('click', (e) => { if (e.target === el) closeAllModals(); });
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });

// Adoption Matching
const adoptStreetSelect = document.getElementById('adopterStreet');
const adoptNeedSelect = document.getElementById('adopterNeed');
const matchPreviewEl = document.getElementById('matchPreview');

function getRecommendedNeighbors(street, need) {
  return [...state.volunteers]
    .map((v) => ({
      ...v,
      score: (v.street === street ? 3 : 0) + (v.supports.includes(need) ? 2 : 0)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}

function updateMatchPreview() {
  const street = adoptStreetSelect.value;
  const need = adoptNeedSelect.value;
  const matches = getRecommendedNeighbors(street, need);

  matchPreviewEl.innerHTML = `
    <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--muted);">Yakınındaki gönüllü komşular</div>
    ${matches
      .map(
        (m) => `
        <div class="match-row">
          <div>
            <strong>${m.name}</strong>
            <div style="font-size: 11.5px; color: var(--muted);">${m.street} · ${m.availability}</div>
          </div>
          <span class="pill-tag mono">${m.street === street ? '~120 m' : '~350 m'}</span>
        </div>
      `
      )
      .join('')}
  `;
}

adoptStreetSelect.addEventListener('change', updateMatchPreview);
adoptNeedSelect.addEventListener('change', updateMatchPreview);

petsGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) {
    const id = favBtn.dataset.favId;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('Favorilerden çıkarıldı.');
    } else {
      state.favorites.add(id);
      showToast('Favorilere eklendi.');
    }
    renderPets();
    return;
  }

  const adoptBtn = e.target.closest('[data-adopt-id]');
  if (!adoptBtn) return;
  const pet = state.pets.find((p) => p.id === adoptBtn.dataset.adoptId);
  if (!pet || pet.matched) return;
  document.getElementById('adoptPetId').value = pet.id;
  document.getElementById('adoptModalTitle').textContent = `${pet.name} için eşleşme`;
  updateMatchPreview();
  openModal('adoptModal');
});

document.getElementById('adoptForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const pet = state.pets.find((p) => p.id === document.getElementById('adoptPetId').value);
  if (!pet) return;
  const adopterName = document.getElementById('adopterName').value.trim();
  const street = adoptStreetSelect.value;
  const bestNeighbor = getRecommendedNeighbors(street, adoptNeedSelect.value)[0];

  pet.matched = true;
  pet.matchInfo = { adopter: adopterName, street, neighbor: bestNeighbor.name };
  state.matchedCount += 1;

  renderPets();
  renderCounters();
  closeAllModals();
  e.target.reset();
  syncCustomSelect(adoptStreetSelect);
  syncCustomSelect(adoptNeedSelect);
  showToast(`${pet.name} için komşu eşleşmesi onaylandı.`);
});

// Volunteer Signup with Structured Day + Time Picker
function formatSelectedDays(days) {
  if (days.length === 7) return 'Her gün';
  const weekdays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];
  const weekend = ['Cmt', 'Paz'];
  if (days.length === 5 && weekdays.every((d) => days.includes(d))) return 'Pzt–Cum';
  if (days.length === 2 && weekend.every((d) => days.includes(d))) return 'Cmt, Paz';
  return days.join(', ');
}

document.getElementById('openVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));
document.getElementById('topVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));
document.getElementById('heroVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));

document.getElementById('volunteerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('volName').value.trim();
  const street = document.getElementById('volStreet').value;
  const startTime = document.getElementById('volStartTime').value;
  const endTime = document.getElementById('volEndTime').value;
  const supports = Array.from(document.querySelectorAll('input[name="volSupport"]:checked')).map((el) => el.value);
  const days = Array.from(document.querySelectorAll('input[name="volDay"]:checked')).map((el) => el.value);

  if (supports.length === 0) {
    showToast('En az bir destek alanı seçmelisin.');
    return;
  }
  if (days.length === 0) {
    showToast('En az bir müsait gün seçmelisin.');
    return;
  }

  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  const availability = `${formatSelectedDays(days)} · ${startTime}–${endTime}`;
  state.volunteers.unshift({ id: Date.now(), name, initials: initials || 'GK', street, supports, availability });
  state.volunteersCount += 1;

  renderVolunteers();
  renderCounters();
  closeAllModals();
  e.target.reset();
  syncCustomSelect(document.getElementById('volStreet'));
  openModule('volunteers');
  showToast(`Hoş geldin ${name}, listeye eklendin.`);
});

// Care Request with Structured Date + Time Picker
function setDefaultCareDate() {
  const careDateEl = document.getElementById('careDate');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const fmt = (d) => d.toISOString().split('T')[0];
  careDateEl.min = fmt(today);
  if (!careDateEl.value) careDateEl.value = fmt(tomorrow);
}

volunteersGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-care-vol]');
  if (!btn) return;
  document.getElementById('careVolName').value = btn.dataset.careVol;
  document.getElementById('careRequestIntro').textContent =
    `${btn.dataset.careVol} adlı komşuna bakım desteği isteği gönderiyorsun.`;
  setDefaultCareDate();
  openModal('careRequestModal');
});

document.getElementById('careRequestForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const volName = document.getElementById('careVolName').value;
  const dateVal = document.getElementById('careDate').value;
  const timeVal = document.getElementById('careTime').value;
  const [y, m, d] = dateVal.split('-');
  closeAllModals();
  showToast(`${volName} adlı komşuna ${d}.${m}.${y} · ${timeVal} için bildirim gitti.`);
});

// Emergency SOS
document.getElementById('sosForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('sosType').value;
  const street = document.getElementById('sosStreet').value;
  const note = document.getElementById('sosNote').value.trim();
  document.getElementById('sosResultText').innerHTML =
    `<strong>${type}</strong> · ${street}${note ? ` — "${note}"` : ''}`;
  document.getElementById('sosActiveBox').classList.add('show');
  showToast('Nöbetçi kliniğe ve yakınındaki komşulara bildirim gitti.');
});

// Feedback Modal
document.getElementById('topSurveyBtn').addEventListener('click', () => openModal('surveyModal'));
document.getElementById('surveyForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const comm = document.getElementById('surveyComm').value;
  closeAllModals();
  if (comm === 'Yeniden eşleştirme istiyorum') {
    showToast('İsteğin alındı, sokağından yeni bir komşu önereceğiz.');
  } else {
    showToast('Geri bildirimin için teşekkürler.');
  }
});

// Custom Select Dropdowns
const customSelectRegistry = new Map();

function syncCustomSelect(selectEl) {
  const api = customSelectRegistry.get(selectEl);
  if (api) api.sync();
}

function closeAllCustomSelects(except = null) {
  document.querySelectorAll('.cselect.open').forEach((wrap) => {
    if (wrap !== except) {
      wrap.classList.remove('open');
      const trig = wrap.querySelector('.cselect-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  });
}

function initCustomSelects() {
  document.querySelectorAll('select.form-control').forEach((selectEl) => {
    if (customSelectRegistry.has(selectEl)) return;

    const wrap = document.createElement('div');
    wrap.className = 'cselect';
    selectEl.parentNode.insertBefore(wrap, selectEl);
    selectEl.classList.add('cselect-native');
    selectEl.tabIndex = -1;
    wrap.appendChild(selectEl);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cselect-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <span class="cselect-label"></span>
      <svg class="cselect-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
    `;

    const menu = document.createElement('div');
    menu.className = 'cselect-menu';
    menu.setAttribute('role', 'listbox');

    const labelSpan = trigger.querySelector('.cselect-label');

    function buildOptions() {
      menu.innerHTML = '';
      Array.from(selectEl.options).forEach((opt) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'cselect-option';
        item.setAttribute('role', 'option');
        item.dataset.value = opt.value;
        item.innerHTML = `<span>${opt.textContent}</span><span class="cselect-check">✓</span>`;
        if (opt.value === selectEl.value) item.classList.add('selected');

        item.addEventListener('click', () => {
          selectEl.value = opt.value;
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
          sync();
          closeAllCustomSelects();
          trigger.focus();
        });
        menu.appendChild(item);
      });
    }

    function sync() {
      const selectedOpt = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
      labelSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
      menu.querySelectorAll('.cselect-option').forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.value === selectEl.value);
      });
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('open');
      closeAllCustomSelects(wrap);
      wrap.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);
    buildOptions();
    sync();

    customSelectRegistry.set(selectEl, { sync });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.cselect')) closeAllCustomSelects();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllCustomSelects();
  });
}

// Initial Render
initCustomSelects();
renderCounters();
renderPets();
renderVolunteers();
