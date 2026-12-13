const villagesData = [
  {
    id: 'cisarua-asri',
    slug: 'cisarua-asri',
    name: 'Desa Wisata Cisarua Asri',
    region: 'Bogor',
    locationLabel: 'Bogor, Jawa Barat',
    rating: '4.9',
    reviews: 124,
    category: 'Persawahan',
    categoryBadge: 'PERSAWAHAN & BUDAYA',
    servicesSummary: 'Homestay • Kuliner Sunda • Pemandu Lokal',
    basePrice: 385000,
    bookedQuota: 22,
    maxQuota: 40,
    coverClass: 'cover-forest',
    description:
      'Kawasan ekowisata berbasis masyarakat di kaki pegunungan Bogor yang memadukan lanskap terasering sawah organik, kuliner tradisional Sunda olahan warga, dan jalur edukasi konservasi mata air desa.',
    pledgeRules: [
      'Tidak meninggalkan sampah plastik di area persawahan, hutan, maupun sumber air desa.',
      'Menghormati norma adat, jam tenang warga, serta meminta izin sebelum memotret aktivitas budaya.',
      'Mengikuti jalur kunjungan resmi bersama pemandu lokal demi menjaga kelestarian ekosistem.'
    ],
    bundlingItems: [
      {
        id: 'b1',
        title: 'Homestay Bale Bambu (Ibu Tati)',
        subtitle: '1 Malam • Kamar Tradisional + Sarapan Organik',
        price: 200000,
        checked: true
      },
      {
        id: 'b2',
        title: 'Kuliner Dapur Sunda & Seduh Kopi Desa',
        subtitle: 'Makan siang liwet bahan lokal untuk pengunjung',
        price: 95000,
        checked: true
      },
      {
        id: 'b3',
        title: 'Pemandu Lokal & Jelajah Terasering Sawah',
        subtitle: 'Kang Dedi (Tersertifikasi Pokdarwis) • 3 Jam',
        price: 90000,
        checked: true
      }
    ]
  },
  {
    id: 'curug-cikaso',
    slug: 'curug-cikaso',
    name: 'Kampung Adat Curug Cikaso',
    region: 'Sukabumi',
    locationLabel: 'Sukabumi, Jawa Barat',
    rating: '4.8',
    reviews: 89,
    category: 'Air Terjun',
    categoryBadge: 'AIR TERJUN & HUTAN',
    servicesSummary: 'Susur Curug • Kopi Desa • Konservasi Hutan',
    basePrice: 290000,
    bookedQuota: 21,
    maxQuota: 25,
    coverClass: 'cover-waterfall',
    description:
      'Destinasi alam air terjun tiga aliran dan hutan lindung yang dikelola Pokdarwis setempat dengan pembatasan ketat 25 pengunjung per hari guna menjaga kejernihan sungai.',
    pledgeRules: [
      'Dilarang menggunakan sabun, sampo, atau bahan kimia di aliran sungai dan kolam air terjun.',
      'Membawa kembali seluruh wadah makanan dan botol minum pribadi keluar kawasan hutan.',
      'Mematuhi batas zona aman tepi curug sesuai arahan pemandu keselamatan lokal.'
    ],
    bundlingItems: [
      {
        id: 'c1',
        title: 'Susur Sungai & Pemandu Konservasi Hutan',
        subtitle: 'Termasuk perahu tradisional warga & pelampung',
        price: 140000,
        checked: true
      },
      {
        id: 'c2',
        title: 'Saung Kopi Hutan & Kudapan Singkong',
        subtitle: 'Olahan kelompok tani kopi desa setempat',
        price: 75000,
        checked: true
      },
      {
        id: 'c3',
        title: 'Donasi Bibit Pohon Endemik Kawasan Curug',
        subtitle: 'Penanaman langsung bersama komunitas pemuda desa',
        price: 75000,
        checked: true
      }
    ]
  },
  {
    id: 'batu-karas',
    slug: 'batu-karas',
    name: 'Desa Pesisir Batu Karas',
    region: 'Pangandaran',
    locationLabel: 'Pangandaran, Jawa Barat',
    rating: '4.9',
    reviews: 102,
    category: 'Pantai',
    categoryBadge: 'PANTAI & NELAYAN',
    servicesSummary: 'Bale Nelayan • Kuliner Laut • Tanam Mangrove',
    basePrice: 420000,
    bookedQuota: 24,
    maxQuota: 50,
    coverClass: 'cover-coast',
    description:
      'Desa pesisir yang memberdayakan keluarga nelayan melalui homestay tepi teluk, wisata kuliner tangkapan harian berkelanjutan, serta edukasi restorasi hutan bakau.',
    pledgeRules: [
      'Tidak membuang puntung rokok maupun sampah plastik di area pasir pantai dan muara mangrove.',
      'Tidak menginjak atau mematahkan tunas bakau muda saat mengikuti jalur susur mangrove.',
      'Mendukung ekonomi warga dengan berbelanja di kios UMKM resmi desa.'
    ],
    bundlingItems: [
      {
        id: 'p1',
        title: 'Bale Nelayan Homestay (Pak Hendra)',
        subtitle: '1 Malam • Akses 5 menit jalan kaki ke teluk',
        price: 220000,
        checked: true
      },
      {
        id: 'p2',
        title: 'Sajian Ikan Bakar Tangkapan Pagi',
        subtitle: 'Warung Pesisir Ibu Nani • Bahan segar tanpa pengawet',
        price: 110000,
        checked: true
      },
      {
        id: 'p3',
        title: 'Edukasi & Tanam Mangrove Muara',
        subtitle: 'Pemandu kelompok pelestari pesisir + 2 bibit bakau',
        price: 90000,
        checked: true
      }
    ]
  },
  {
    id: 'ciptagelar',
    slug: 'ciptagelar',
    name: 'Kasepuhan Adat Ciptagelar',
    region: 'Sukabumi',
    locationLabel: 'Sukabumi, Jawa Barat',
    rating: '4.9',
    reviews: 76,
    category: 'Budaya',
    categoryBadge: 'BUDAYA & PERSAWAHAN',
    servicesSummary: 'Leuit Padi • Ritual Adat • Homestay Warga',
    basePrice: 350000,
    bookedQuota: 18,
    maxQuota: 30,
    coverClass: 'cover-culture',
    description:
      'Kampung adat Sunda yang menjaga ketahanan pangan mandiri melalui sistem lumbung padi (leuit) serta tradisi pertanian ramah alam turun-temurun.',
    pledgeRules: [
      'Wajib mengenakan pakaian sopan dan mematuhi tata krama saat memasuki area leuit dan rumah adat.',
      'Melapor terlebih dahulu kepada sesepuh atau pemandu adat sebelum mendokumentasikan kegiatan.',
      'Menjaga ketenangan lingkungan kampung serta tidak merusak tanaman pangan warga.'
    ],
    bundlingItems: [
      {
        id: 'k1',
        title: 'Menginap di Rumah Warga Adat',
        subtitle: '1 Malam • Pengalaman hidup bersama keluarga lokal',
        price: 180000,
        checked: true
      },
      {
        id: 'k2',
        title: 'Jamuan Padi Lokal & Lauk Tradisional',
        subtitle: 'Beras organik varietas lokal warisan leluhur',
        price: 90000,
        checked: true
      },
      {
        id: 'k3',
        title: 'Pemandu Sejarah & Tata Kelola Leuit',
        subtitle: 'Tur edukasi ketahanan pangan berkelanjutan',
        price: 80000,
        checked: true
      }
    ]
  }
];

const state = {
  selectedCategory: 'all',
  selectedRegion: 'all',
  visitDate: '2026-12-14',
  activeVillageId: 'cisarua-asri',
  visitorCount: 2,
  includeDonation: true,
  donationAmount: 15000,
  currentRole: 'wisatawan',
  latestTicketCode: 'WK-2026-8841',
  reservations: [
    {
      code: 'WK-2026-8841',
      guest: 'Wisatawan Simulasi A',
      villageId: 'cisarua-asri',
      packageName: 'Bundling Lengkap (3 Layanan)',
      visitors: 2,
      umkmShare: 654500,
      desaShare: 68900,
      checkedIn: false
    },
    {
      code: 'WK-2026-8839',
      guest: 'Wisatawan Simulasi B',
      villageId: 'cisarua-asri',
      packageName: 'Homestay + Pemandu Sawah',
      visitors: 4,
      umkmShare: 986000,
      desaShare: 96200,
      checkedIn: true
    }
  ]
};

let activeModal = null;
let lastFocusedElement = null;

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => !element.hidden && element.offsetParent !== null);
}

function openModal(modal) {
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  activeModal = modal;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  const focusTarget = modal.querySelector('[autofocus], .modal-close, button, input');
  if (focusTarget) focusTarget.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.add('hidden');
  if (activeModal === modal) {
    activeModal = null;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }
}

function handleModalKeyboard(e) {
  if (!activeModal) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal(activeModal);
    return;
  }

  if (e.key !== 'Tab') return;
  const focusable = getFocusableElements(activeModal);
  if (focusable.length === 0) {
    e.preventDefault();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function formatRupiah(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function formatReadableDate(isoStr) {
  if (!isoStr) return '14 Des 2026';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const parts = isoStr.split('-');
  if (parts.length !== 3) return isoStr;
  const day = parseInt(parts[2], 10);
  const month = months[parseInt(parts[1], 10) - 1] || 'Des';
  return `${day} ${month} ${parts[0]}`;
}

function getActiveVillage() {
  return villagesData.find((v) => v.id === state.activeVillageId) || villagesData[0];
}

function getScrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach((sec) => sec.classList.remove('active'));
  if (viewName === 'booking') {
    document.getElementById('viewBooking').classList.add('active');
    renderBookingView();
  } else if (viewName === 'dashboard') {
    document.getElementById('viewDashboard').classList.add('active');
    renderDashboard();
  } else {
    document.getElementById('mainContent').classList.add('active');
    renderCatalog();
  }
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

/* RENDER HOME CATALOG */
function renderCatalog() {
  const grid = document.getElementById('villageGrid');
  const status = document.getElementById('catalogStatus');
  status.classList.remove('hidden', 'is-error');
  status.textContent = 'Memuat contoh desa wisata...';
  grid.setAttribute('aria-busy', 'true');

  requestAnimationFrame(() => {
    if (!Array.isArray(villagesData)) {
      status.textContent = 'Data desa wisata belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.';
      status.classList.add('is-error');
      grid.innerHTML = '';
      grid.setAttribute('aria-busy', 'false');
      return;
    }

    const filtered = villagesData.filter((v) => {
      const matchCat = state.selectedCategory === 'all' || v.category === state.selectedCategory;
      const matchReg = state.selectedRegion === 'all' || v.region === state.selectedRegion;
      return matchCat && matchReg;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="panel-hint" role="status">Belum ada desa wisata pada kombinasi filter tersebut. Silakan pilih kategori atau wilayah lainnya.</p>`;
    } else {
      grid.innerHTML = filtered
        .map((v) => {
          const remaining = Math.max(0, v.maxQuota - v.bookedQuota);
          const isLow = remaining <= 5;
          return `
            <article class="village-card">
              <div class="card-cover ${v.coverClass}">
                <span class="card-cat-tag">${v.categoryBadge}</span>
                <span class="card-slot-pill mono ${isLow ? 'low-slot' : ''}">Sisa ${remaining}/${v.maxQuota} slot</span>
              </div>
              <div class="card-body">
                <div class="card-meta">${v.locationLabel} &bull; Contoh &#9733; ${v.rating} (${v.reviews})</div>
                <h3 class="card-title">${v.name}</h3>
                <p class="card-services">${v.servicesSummary}</p>
                <div class="card-footer">
                  <div class="card-price mono">${formatRupiah(v.basePrice)} <span>/ paket</span></div>
                  <button type="button" class="link-btn" data-open-village="${v.id}">Lihat Detail &rarr;</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }

    const totalBooked = villagesData.reduce((acc, v) => acc + v.bookedQuota, 0);
    const totalMax = villagesData.reduce((acc, v) => acc + v.maxQuota, 0);
    document.getElementById('globalQuotaSummary').textContent = `${totalBooked} / ${totalMax} Slot`;
    const featured = villagesData.find((v) => v.id === 'cisarua-asri');
    document.getElementById('heroFeaturedQuota').textContent =
      `Kuota ${featured.bookedQuota}/${featured.maxQuota}`;

    status.classList.add('hidden');
    grid.setAttribute('aria-busy', 'false');
  });
}

/* RENDER DETAIL & BOOKING VIEW */
function renderBookingView() {
  const v = getActiveVillage();
  const readableDate = formatReadableDate(state.visitDate);

  document.getElementById('detailUrlBreadcrumb').textContent = `wisatakita.id/reservasi/${v.slug}`;
  document.getElementById('detailCategoryBadge').textContent = v.categoryBadge;
  document.getElementById('detailLocationRating').innerHTML = `${v.locationLabel} &bull; Contoh &#9733; ${v.rating} (${v.reviews} ulasan)`;
  document.getElementById('detailVillageName').textContent = v.name;
  document.getElementById('detailVillageDesc').textContent = v.description;
  document.getElementById('detailHeroQuota').textContent = `${v.bookedQuota} / ${v.maxQuota} Wisatawan`;

  document.getElementById('bundlingHeading').textContent = `1. Paket Bundling UMKM - ${v.name}`;
  document.getElementById('bookingDateBadge').textContent = readableDate;
  document.getElementById('quotaDateInline').textContent = readableDate;

  // Render bundling items
  const listEl = document.getElementById('bundlingItemsList');
  listEl.innerHTML = v.bundlingItems
    .map(
      (item, idx) => `
      <label class="bundling-item">
        <span class="bundling-item-left">
          <input type="checkbox" data-bundle-idx="${idx}" ${item.checked ? 'checked' : ''} />
          <span>
            <strong class="bundling-item-title">${item.title}</strong>
            <span class="bundling-item-sub">${item.subtitle}</span>
          </span>
        </span>
        <span class="bundling-item-price mono">${formatRupiah(item.price)}</span>
      </label>
    `
    )
    .join('');

  // Render Eco-Pledge rules
  document.getElementById('pledgeRulesList').innerHTML = v.pledgeRules.map((r) => `<li>${r}</li>`).join('');
  document.getElementById('ecoPledgeLabel').textContent = `Saya membaca dan berkomitmen mematuhi Panduan Etika Lingkungan & Budaya ${v.name}.`;
  document.getElementById('ecoPledgeCheck').checked = false;
  document.getElementById('pledgeErrorMsg').classList.add('hidden');

  updateQuotaAndPricingUI();
}

function updateQuotaAndPricingUI() {
  const v = getActiveVillage();
  const remaining = Math.max(0, v.maxQuota - v.bookedQuota);
  if (remaining <= 0) {
    state.visitorCount = 0;
  } else {
    state.visitorCount = Math.min(Math.max(1, state.visitorCount), remaining);
  }

  document.getElementById('visitorCountInput').value = state.visitorCount;
  document.getElementById('visitorCountInput').min = remaining > 0 ? '1' : '0';
  document.getElementById('visitorCountInput').max = String(remaining);
  document.getElementById('summaryVisitorCount').textContent = state.visitorCount;
  document.getElementById('quotaFractionText').textContent = `${v.bookedQuota} / ${v.maxQuota} Wisatawan`;
  document.getElementById('detailHeroQuota').textContent = `${v.bookedQuota} / ${v.maxQuota} Wisatawan`;

  const pct = Math.min(100, Math.round((v.bookedQuota / v.maxQuota) * 100));
  document.getElementById('quotaProgressBar').style.width = `${pct}%`;

  const badge = document.getElementById('quotaStatusBadge');
  if (remaining <= 0) {
    badge.textContent = 'PENUH';
    badge.className = 'status-badge status-warn';
  } else if (remaining <= 5) {
    badge.textContent = `SISA ${remaining} SLOT`;
    badge.className = 'status-badge status-warn';
  } else {
    badge.textContent = 'AMAN';
    badge.className = 'status-badge status-safe';
  }

  const selectedItems = v.bundlingItems.filter((i) => i.checked);
  const perPersonSum = selectedItems.reduce((acc, i) => acc + i.price, 0);
  const subtotal = perPersonSum * state.visitorCount;
  const donation = state.includeDonation ? state.donationAmount : 0;
  const total = subtotal + donation;

  const umkmSplit = subtotal * 0.85;
  const desaSplit = subtotal * 0.07;
  const platformSplit = subtotal * 0.08;

  document.getElementById('selectedServiceCount').textContent = selectedItems.length;
  document.getElementById('subtotalAmount').textContent = formatRupiah(subtotal);
  document.getElementById('totalPaymentAmount').textContent = formatRupiah(total);

  document.getElementById('splitUmkmVal').textContent = formatRupiah(umkmSplit);
  document.getElementById('splitDesaVal').textContent = formatRupiah(desaSplit);
  document.getElementById('splitPlatVal').textContent = formatRupiah(platformSplit);

  const decButton = document.getElementById('btnDecVisitor');
  const incButton = document.getElementById('btnIncVisitor');
  const payButton = document.getElementById('btnPayQris');
  decButton.disabled = state.visitorCount <= 1;
  incButton.disabled = remaining <= 0 || state.visitorCount >= remaining;
  payButton.disabled = remaining <= 0 || selectedItems.length === 0;
}

/* RENDER POKDARWIS & UMKM DASHBOARD */
function renderDashboard() {
  const cisarua = villagesData[0];
  document.getElementById('dashKunjunganVal').textContent = `${cisarua.bookedQuota} / ${cisarua.maxQuota} Slot`;
  document.getElementById('adminMaxQuotaVal').textContent = `${cisarua.maxQuota} Wisatawan / Hari`;
  document.getElementById('adminQuotaDisplay').value = cisarua.maxQuota;
  document.getElementById('qrTicketInput').value = state.latestTicketCode;

  const totalUmkm = state.reservations.reduce((acc, r) => acc + r.umkmShare, 0);
  const totalDesa = state.reservations.reduce((acc, r) => acc + r.desaShare, 0);
  document.getElementById('dashOmzetUmkmVal').textContent = formatRupiah(totalUmkm + 5559000);
  document.getElementById('dashDanaDesaVal').textContent = formatRupiah(totalDesa + 757800);

  const tbody = document.getElementById('dashBookingTableBody');
  tbody.innerHTML = state.reservations
    .map(
      (r) => `
      <tr>
        <td class="mono"><strong>${r.code}</strong></td>
        <td>${r.guest}</td>
        <td>${r.packageName}</td>
        <td class="mono">${r.visitors} org</td>
        <td class="mono">${formatRupiah(r.umkmShare)}</td>
        <td class="mono">${formatRupiah(r.desaShare)}</td>
        <td>
          <span class="badge-sage">${r.checkedIn ? '&#10003; Hadir (Verified)' : '&#10003; Eco-Pledge OK'}</span>
        </td>
      </tr>
    `
    )
    .join('');
}

/* EVENT LISTENERS */
document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  document.addEventListener('keydown', handleModalKeyboard);

  const mobileMenuButton = document.getElementById('btnMobileMenu');
  const primaryNav = document.getElementById('primaryNav');
  mobileMenuButton.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
    mobileMenuButton.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  });

  document.getElementById('btnMobilePortal').addEventListener('click', () => {
    primaryNav.classList.remove('open');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileMenuButton.setAttribute('aria-label', 'Buka menu navigasi');
    state.currentRole = 'pokdarwis';
    document.getElementById('activeRoleBadge').textContent = 'Peran: Pokdarwis';
    document.getElementById('activeRoleBadge').classList.remove('hidden');
    switchView('dashboard');
  });

  // Category filter pills
  document.querySelectorAll('.cat-pill[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill[data-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedCategory = btn.dataset.cat;
      btn.setAttribute('aria-pressed', 'true');
      document.querySelectorAll('.cat-pill[data-cat]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderCatalog();
    });
  });

  // Search form submit
  document.getElementById('searchFilterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.selectedRegion = document.getElementById('filterRegion').value;
    const catSelect = document.getElementById('filterCategory').value;
    state.selectedCategory = catSelect;
    state.visitDate = document.getElementById('filterDate').value || '2026-12-14';

    document.querySelectorAll('.cat-pill[data-cat]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === catSelect);
    });

    renderCatalog();
    document.getElementById('eksplorasi').scrollIntoView({ behavior: getScrollBehavior() });
  });

  // Open village detail & booking
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-village]');
    if (trigger) {
      state.activeVillageId = trigger.dataset.openVillage;
      state.visitorCount = 2;
      switchView('booking');
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(document.getElementById(closeBtn.dataset.closeModal));
    }

    if (e.target.classList.contains('modal-backdrop')) {
      closeModal(e.target);
    }
  });

  // Navbar shortcuts
  document.querySelectorAll('[data-nav="home"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('home');
    });
  });

  document.getElementById('navBundling').addEventListener('click', (e) => {
    e.preventDefault();
    state.activeVillageId = 'cisarua-asri';
    switchView('booking');
  });

  document.querySelector('[data-nav="agenda"]').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('home');
    setTimeout(() => {
      document.getElementById('agenda-budaya').scrollIntoView({ behavior: getScrollBehavior() });
    }, 60);
  });

  document.querySelector('[data-nav="impact"]').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('home');
    setTimeout(() => {
      document.getElementById('dampak-konservasi').scrollIntoView({ behavior: getScrollBehavior() });
    }, 60);
  });

  document.getElementById('btnBackToExplore').addEventListener('click', () => switchView('home'));
  document.getElementById('btnExitDashboard').addEventListener('click', () => switchView('home'));

  // Bundling item toggle
  document.getElementById('bundlingItemsList').addEventListener('change', (e) => {
    if (e.target.matches('[data-bundle-idx]')) {
      const idx = parseInt(e.target.dataset.bundleIdx, 10);
      const v = getActiveVillage();
      v.bundlingItems[idx].checked = e.target.checked;
      updateQuotaAndPricingUI();
    }
  });

  // Visitor count stepper
  document.getElementById('btnDecVisitor').addEventListener('click', () => {
    if (state.visitorCount > 1) {
      state.visitorCount -= 1;
      updateQuotaAndPricingUI();
    }
  });

  document.getElementById('btnIncVisitor').addEventListener('click', () => {
    const v = getActiveVillage();
    const remaining = Math.max(0, v.maxQuota - v.bookedQuota);
    if (state.visitorCount < remaining) {
      state.visitorCount += 1;
      updateQuotaAndPricingUI();
    }
  });

  // Conservation donation toggle
  document.getElementById('conservationDonateCheck').addEventListener('change', (e) => {
    state.includeDonation = e.target.checked;
    updateQuotaAndPricingUI();
  });

  // Pay via QRIS button
  document.getElementById('btnPayQris').addEventListener('click', () => {
    const pledgeChecked = document.getElementById('ecoPledgeCheck').checked;
    const errEl = document.getElementById('pledgeErrorMsg');
    const selectedItems = getActiveVillage().bundlingItems.filter((i) => i.checked);
    if (selectedItems.length === 0) {
      errEl.textContent = 'Pilih minimal satu layanan sebelum melanjutkan pembayaran.';
      errEl.classList.remove('hidden');
      document.querySelector('[data-bundle-idx]')?.focus();
      return;
    }
    if (!pledgeChecked) {
      errEl.textContent = 'Silakan centang persetujuan Eco & Cultural Pledge terlebih dahulu sebelum melanjutkan pembayaran.';
      errEl.classList.remove('hidden');
      document.getElementById('ecoPledgeCheck').focus();
      return;
    }
    errEl.classList.add('hidden');

    const totalText = document.getElementById('totalPaymentAmount').textContent;
    document.getElementById('modalPayTotal').textContent = totalText;
    document.getElementById('qrisStepPay').classList.remove('hidden');
    document.getElementById('qrisStepTicket').classList.add('hidden');
    openModal(document.getElementById('qrisModal'));
  });

  // Simulate QRIS Payment Success
  document.getElementById('btnSimulateSuccessPay').addEventListener('click', () => {
    const v = getActiveVillage();
    const selectedItems = v.bundlingItems.filter((i) => i.checked);
    if (state.visitorCount <= 0 || selectedItems.length === 0) return;
    const subtotal = selectedItems.reduce((acc, i) => acc + i.price, 0) * state.visitorCount;
    const donation = state.includeDonation ? state.donationAmount : 0;

    const umkmShare = subtotal * 0.85;
    const desaShare = subtotal * 0.07 + donation;

    v.bookedQuota = Math.min(v.maxQuota, v.bookedQuota + state.visitorCount);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newCode = `WK-2026-${randomNum}`;
    state.latestTicketCode = newCode;

    state.reservations.unshift({
      code: newCode,
      guest: 'Wisatawan Simulasi',
      villageId: v.id,
      packageName: `${v.name} (${selectedItems.length} Layanan)`,
      visitors: state.visitorCount,
      umkmShare,
      desaShare,
      checkedIn: false
    });

    document.getElementById('ticketVillageTitle').textContent = v.name;
    document.getElementById('ticketCodeDisplay').textContent = `Kode Booking: ${newCode}`;
    document.getElementById('ticketDateVal').textContent = formatReadableDate(state.visitDate);
    document.getElementById('ticketVisitorVal').textContent = `${state.visitorCount} Orang`;
    document.getElementById('ticketUmkmVal').textContent = formatRupiah(umkmShare);
    document.getElementById('ticketDesaVal').textContent = formatRupiah(desaShare);

    document.getElementById('qrisStepPay').classList.add('hidden');
    document.getElementById('qrisStepTicket').classList.remove('hidden');

    updateQuotaAndPricingUI();
  });

  document.getElementById('btnGoToDashboardFromTicket').addEventListener('click', () => {
    closeModal(document.getElementById('qrisModal'));
    switchView('dashboard');
  });

  // RBAC Login Modal
  document.getElementById('btnOpenLogin').addEventListener('click', () => {
    openModal(document.getElementById('loginModal'));
  });

  document.getElementById('btnPortalDesa').addEventListener('click', () => {
    state.currentRole = 'pokdarwis';
    const badge = document.getElementById('activeRoleBadge');
    badge.textContent = 'Peran: Pokdarwis';
    badge.classList.remove('hidden');
    switchView('dashboard');
  });

  document.getElementById('btnConfirmLogin').addEventListener('click', () => {
    const selectedRole = document.querySelector('input[name="rbacRole"]:checked').value;
    state.currentRole = selectedRole;
    closeModal(document.getElementById('loginModal'));

    const badge = document.getElementById('activeRoleBadge');
    if (selectedRole === 'wisatawan') {
      badge.textContent = 'Peran: Wisatawan';
      badge.classList.remove('hidden');
      switchView('home');
    } else if (selectedRole === 'pokdarwis') {
      badge.textContent = 'Peran: Pokdarwis';
      badge.classList.remove('hidden');
      switchView('dashboard');
    } else {
      badge.textContent = 'Peran: Mitra UMKM';
      badge.classList.remove('hidden');
      switchView('dashboard');
    }
  });

  // Dashboard Role Tabs
  document.querySelectorAll('[data-dash-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dash-role]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const role = btn.dataset.dashRole;
      if (role === 'umkm') {
        document.getElementById('dashRoleSubtitle').textContent = 'LOCAL MERCHANT HUB (MITRA UMKM DESA)';
        document.getElementById('dashTitle').textContent = 'Portal Mitra: Homestay Bale Bambu & Kuliner Sunda';
      } else {
        document.getElementById('dashRoleSubtitle').textContent = 'PANEL PENGELOLA DESA WISATA (POKDARWIS / BUMDES)';
        document.getElementById('dashTitle').textContent = 'Dashboard Desa Wisata Cisarua Asri';
      }
    });
  });

  // Admin Quota Adjuster
  document.getElementById('btnAdminDecQuota').addEventListener('click', () => {
    const cisarua = villagesData[0];
    if (cisarua.maxQuota > cisarua.bookedQuota) {
      cisarua.maxQuota -= 5;
      renderDashboard();
    }
  });

  document.getElementById('btnAdminIncQuota').addEventListener('click', () => {
    const cisarua = villagesData[0];
    cisarua.maxQuota += 5;
    renderDashboard();
  });

  // QR Ticket Verification
  document.getElementById('btnVerifyQr').addEventListener('click', () => {
    const inputCode = document.getElementById('qrTicketInput').value.trim().toUpperCase();
    const resEl = document.getElementById('qrVerifyResult');
    const found = state.reservations.find((r) => r.code.toUpperCase() === inputCode);

    resEl.classList.remove('hidden', 'is-error');
    if (!inputCode) {
      resEl.textContent = 'Masukkan kode E-Ticket untuk memulai validasi.';
      resEl.classList.add('is-error');
      return;
    }

    if (found) {
      found.checkedIn = true;
      resEl.textContent = `Check-in berhasil: ${found.code}, ${found.guest}, ${found.visitors} wisatawan tervalidasi hadir.`;
      renderDashboard();
    } else {
      resEl.textContent = `Kode ${inputCode} tidak ditemukan dalam daftar reservasi simulasi.`;
      resEl.classList.add('is-error');
    }
  });
});
