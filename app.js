// Mahalle Bakım Ağı — Canlı & Etkileşimli Uygulama Mantığı
const state = {
  volunteersCount: 22,
  heroStreet: 'Bağlar Caddesi',
  showcasePetId: 'SKR-104',
  petFilter: 'all',
  streetFilter: 'all',
  favorites: new Set(),
  streetClinic: {
    all: 'Kemalpaşa genelinde 3 anlaşmalı klinik nöbetleşe hizmet veriyor',
    'Bağlar Caddesi': 'Serdivan Pati Veteriner (yürüyerek 4 dk · nöbetçi)',
    'Medeniyet Bulvarı': 'Kemalpaşa Dost Veteriner (yürüyerek 3 dk)',
    'Üniversite Caddesi': 'Yeşil Vadi Veteriner (yürüyerek 5 dk)',
    '14. Sokak': 'Serdivan Pati Veteriner (6 dk · nöbetçi)',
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
      tags: 'Aşıları tam · Kısırlaştırıldı',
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
      tags: 'Parazit aşılı · Kısırlaştırıldı',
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
      tags: 'Karma aşılı · Çocuklarla uyumlu',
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
      tags: 'Aşıları tam · İlk muayene ücretsiz',
      matched: false,
      matchInfo: null
    }
  ],
  volunteers: [
    {
      id: 1,
      name: 'Ayşe Yılmaz',
      street: 'Bağlar Caddesi',
      supports: ['Gezdirme', 'Besleme', 'Acil Destek'],
      availability: 'Pzt–Cum · 17:30–21:00'
    },
    {
      id: 2,
      name: 'Emre Karahan',
      street: 'Medeniyet Bulvarı',
      supports: ['Gezdirme', 'Geçici Gözetim'],
      availability: 'Her gün · 08:00–10:30'
    },
    {
      id: 3,
      name: 'Selin Demirtaş',
      street: 'Üniversite Caddesi',
      supports: ['Besleme', 'Geçici Gözetim', 'Acil Destek'],
      availability: 'Pzt–Cum · 10:00–18:00'
    },
    {
      id: 4,
      name: 'Murat Özkan',
      street: '14. Sokak',
      supports: ['Gezdirme', 'Acil Destek'],
      availability: 'Pzt–Paz · 19:00–22:30'
    },
    {
      id: 5,
      name: 'Elif Çelik',
      street: 'Kemalpaşa Parkı Çevresi',
      supports: ['Besleme', 'Gezdirme'],
      availability: 'Her gün · 18:00–20:00'
    },
    {
      id: 6,
      name: 'Burak Arslan',
      street: 'Bağlar Caddesi',
      supports: ['Geçici Gözetim', 'Besleme'],
      availability: 'Cmt, Paz · 09:00–20:00'
    }
  ]
};

const petsGrid = document.getElementById('petsGrid');
const volunteersGrid = document.getElementById('volunteersGrid');
const streetClinicBanner = document.getElementById('streetClinicBanner');
const heroStreetResult = document.getElementById('heroStreetResult');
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
  document.getElementById('heroPetCount').textContent = String(availablePets).padStart(2, '0');
  document.getElementById('heroVolCount').textContent = String(state.volunteersCount).padStart(2, '0');
}

// Interactive Hero Street Checker
function renderHeroStreet() {
  const street = state.heroStreet;
  const vols = state.volunteers.filter((v) => v.street === street);
  const clinic = state.streetClinic[street];

  heroStreetResult.innerHTML = `
    <div>
      <strong>${vols.length} gönüllü komşu hazır</strong> · ${clinic}
    </div>
    <button type="button" class="link-arrow" id="heroJumpStreetBtn" style="font-size: 13px;">Komşuları gör →</button>
  `;

  document.getElementById('heroJumpStreetBtn').addEventListener('click', () => {
    state.streetFilter = street;
    document.querySelectorAll('#streetFilters .tab-line-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.street === street);
    });
    renderVolunteers();
    document.getElementById('komsular').scrollIntoView({ behavior: 'smooth' });
  });
}

document.getElementById('heroStreetPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.street-chip');
  if (!btn) return;
  document.querySelectorAll('#heroStreetPills .street-chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.heroStreet = btn.dataset.heroStreet;
  renderHeroStreet();
});

// Interactive Hero Live Pet Showcase
function renderShowcase() {
  const pet = state.pets.find((p) => p.id === state.showcasePetId) || state.pets[0];
  document.getElementById('showcaseImg').src = pet.image;
  document.getElementById('showcaseImg').alt = pet.name;
  document.getElementById('showcaseName').textContent = pet.name;
  document.getElementById('showcaseMeta').textContent = `${pet.id} · ${pet.age}`;
  const btn = document.getElementById('showcaseMatchBtn');
  btn.textContent = pet.matched ? 'Eşleşti ✓' : 'Eşleştir →';
  btn.disabled = pet.matched;
}

document.getElementById('showcaseThumbs').addEventListener('click', (e) => {
  const btn = e.target.closest('.thumb-btn');
  if (!btn) return;
  document.querySelectorAll('#showcaseThumbs .thumb-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.showcasePetId = btn.dataset.showcase;
  renderShowcase();
});

document.getElementById('showcaseMatchBtn').addEventListener('click', () => {
  openAdoptModalFor(state.showcasePetId);
});

// Pets Gallery
function renderPets() {
  const filtered = state.pets.filter((pet) => {
    if (state.petFilter === 'all') return true;
    if (state.petFilter === 'beginner') return pet.beginner;
    return pet.type === state.petFilter;
  });

  petsGrid.innerHTML = filtered
    .map((pet) => {
      const saved = state.favorites.has(pet.id);
      return `
      <article class="pet-entry">
        <div class="pet-frame">
          <img src="${pet.image}" alt="${pet.name}" />
          <span class="pet-status-tag ${pet.matched ? 'matched' : ''}">${pet.matched ? 'Yuvasını buldu' : 'Yuva bekliyor'}</span>
          <button type="button" class="fav-btn ${saved ? 'saved' : ''}" data-fav-id="${pet.id}" aria-label="Favorile">
            ${saved ? '♥' : '♡'}
          </button>
        </div>
        <div class="pet-body">
          <div class="pet-head">
            <h3 class="pet-name">${pet.name}</h3>
            <span class="pet-id">${pet.id}</span>
          </div>
          <div class="pet-specs">${pet.age}</div>
          <p class="pet-bio">${pet.desc}</p>
          <div class="pet-tags">${pet.tags}</div>
          ${
            pet.matched
              ? `<div class="match-note">${pet.matchInfo.adopter} (${pet.matchInfo.street}) · Komşu: ${pet.matchInfo.neighbor}</div>`
              : ''
          }
          <button
            type="button"
            class="btn ${pet.matched ? 'btn-outline' : 'btn-ink'} btn-sm btn-block"
            data-adopt-id="${pet.id}"
            ${pet.matched ? 'disabled' : ''}
          >
            ${pet.matched ? 'Eşleşti' : 'Sahiplen & Komşu Seç →'}
          </button>
        </div>
      </article>
    `;
    })
    .join('');
}

document.getElementById('petFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-line-btn');
  if (!btn) return;
  document.querySelectorAll('#petFilters .tab-line-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.petFilter = btn.dataset.filter;
  renderPets();
});

// Volunteer Ledger
function renderVolunteers() {
  const filtered = state.volunteers.filter((v) =>
    state.streetFilter === 'all' ? true : v.street === state.streetFilter
  );

  const streetLabel = state.streetFilter === 'all' ? 'Tüm Kemalpaşa Sokakları' : state.streetFilter;
  streetClinicBanner.innerHTML = `
    <span><strong>${streetLabel}</strong> — ${filtered.length} gönüllü komşu</span>
    <span style="color: var(--muted);">${state.streetClinic[state.streetFilter]}</span>
  `;

  volunteersGrid.innerHTML = filtered
    .map(
      (vol) => `
      <div class="ledger-row">
        <div>
          <div class="vol-name">${vol.name}</div>
          <span class="vol-verified">✓ Muhtarlık onaylı</span>
        </div>
        <div class="vol-street">${vol.street}</div>
        <div class="vol-supports">${vol.supports.join(' · ')}</div>
        <div class="vol-avail">${vol.availability}</div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" data-care-vol="${vol.name}">Destek iste →</button>
        </div>
      </div>
    `
    )
    .join('');
}

document.getElementById('streetFilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-line-btn');
  if (!btn) return;
  document.querySelectorAll('#streetFilters .tab-line-btn').forEach((b) => b.classList.remove('active'));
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
    <div class="mono" style="font-size: 11px; text-transform: uppercase; color: var(--muted); margin-bottom: 4px;">Yakınındaki gönüllü komşular</div>
    ${matches
      .map(
        (m) => `
        <div class="match-row">
          <div>
            <strong>${m.name}</strong>
            <div style="font-size: 12px; color: var(--muted);">${m.street} · ${m.supports.join(', ')}</div>
          </div>
          <span class="mono" style="font-size: 11.5px; font-weight: 600;">${m.street === street ? '~120 m' : '~350 m'}</span>
        </div>
      `
      )
      .join('')}
    <div style="font-size: 12px; margin-top: 8px; color: var(--muted);">
      İlk muayene için Serdivan Pati Veteriner Kliniği otomatik tanımlanır.
    </div>
  `;
}

adoptStreetSelect.addEventListener('change', updateMatchPreview);
adoptNeedSelect.addEventListener('change', updateMatchPreview);

function openAdoptModalFor(petId) {
  const pet = state.pets.find((p) => p.id === petId);
  if (!pet || pet.matched) return;
  document.getElementById('adoptPetId').value = pet.id;
  document.getElementById('adoptModalTitle').textContent = `${pet.name} için komşu eşleşmesi`;
  adoptStreetSelect.value = state.heroStreet;
  syncCustomSelect(adoptStreetSelect);
  updateMatchPreview();
  openModal('adoptModal');
}

petsGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) {
    const id = favBtn.dataset.favId;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('Takipten çıkarıldı.');
    } else {
      state.favorites.add(id);
      showToast('Favorilere eklendi.');
    }
    renderPets();
    return;
  }

  const adoptBtn = e.target.closest('[data-adopt-id]');
  if (adoptBtn) openAdoptModalFor(adoptBtn.dataset.adoptId);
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

  renderPets();
  renderShowcase();
  renderCounters();
  closeAllModals();
  e.target.reset();
  showToast(`${pet.name} için komşu eşleşmesi kaydedildi.`);
});

document.getElementById('openVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));
document.getElementById('heroVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));
document.getElementById('navVolunteerBtn').addEventListener('click', () => openModal('volunteerModal'));

function formatSelectedDays(days) {
  if (days.length === 7) return 'Her gün';
  const weekdays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];
  const weekend = ['Cmt', 'Paz'];
  if (days.length === 5 && weekdays.every((d) => days.includes(d))) return 'Pzt–Cum';
  if (days.length === 2 && weekend.every((d) => days.includes(d))) return 'Cmt, Paz';
  return days.join(', ');
}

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

  const availability = `${formatSelectedDays(days)} · ${startTime}–${endTime}`;
  state.volunteers.unshift({ id: Date.now(), name, street, supports, availability });
  state.volunteersCount += 1;

  renderVolunteers();
  renderHeroStreet();
  renderCounters();
  closeAllModals();
  e.target.reset();
  syncCustomSelect(document.getElementById('volStreet'));
  showToast(`Hoş geldin ${name}, listeye eklendin.`);
});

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
  const formatted = `${d}.${m}.${y} · ${timeVal}`;
  closeAllModals();
  showToast(`${volName} adlı komşuna ${formatted} için bildirim gitti.`);
});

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

document.getElementById('openSurveyNavBtn').addEventListener('click', () => openModal('surveyModal'));
document.getElementById('openSurveyFooterBtn').addEventListener('click', () => openModal('surveyModal'));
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

// Custom Editorial Select Dropdowns (Replaces native OS <select>)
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
renderHeroStreet();
renderShowcase();
renderPets();
renderVolunteers();
