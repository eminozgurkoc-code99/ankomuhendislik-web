const SITE_CONFIG = {
  company: "Anko Mühendislik",
  email: "info@ankomuhendislik.com",
  formEndpoint: "https://formsubmit.co/ajax/info@ankomuhendislik.com",
  whatsapp: "905332077291",
  phoneDisplay: "0533 207 72 91",
  eposUrl: "https://tahsilat.radyal.com/",
  // Google Ads Dönüşüm Takibi: Google Ads hesabınızdan aldığınız AW-... kodunu buraya yapıştırın
  googleAdsId: "",          // Örn: "AW-123456789"
  adsLabelWhatsapp: "",     // Örn: "AbCdEfGhIjKlMnOp"
  adsLabelCalc: "",         // Örn: "QrStUvWxYz123456"
  adsLabelB2B: ""           // Örn: "ZyXwVuTsRqPoNmLk"
};

// Google Ads gtag.js Dinamik Yükleyici & Dönüşüm Tetikleyici
(function initGoogleAds() {
  if (!SITE_CONFIG.googleAdsId) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.googleAdsId}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", SITE_CONFIG.googleAdsId);
})();

function trackAdsConversion(label) {
  if (typeof window.gtag === "function" && SITE_CONFIG.googleAdsId && label) {
    window.gtag("event", "conversion", {
      send_to: `${SITE_CONFIG.googleAdsId}/${label}`
    });
  }
}

// 2026 Radyal E-Ticaret Öncelikli Ürün Kataloğu (radyal_eticaret_import_v3.xlsx verileriyle uyumlu)
const PRODUCTS = [
  {
    sku: "RDY-TWL-180005-STD",
    modelId: "TWL",
    series: "Tower Line",
    name: "Tower Line Dikey Alüminyum Radyatör",
    category: "dikey",
    catLabel: "Dikey Dekoratif",
    badge: "En Çok Tercih Edilen",
    img: "radyal_gorseller/TWL.jpeg",
    size: "180 × 47,5 cm (5 Dilim)",
    watt: "1.410 W",
    price: "20.126 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "İnce çizgili dikey mimari profil. Salon ve antrelerde duvar sanatı etkisi yaratırken yüksek alüminyum ısıl iletkenliğiyle odayı hızla ısıtır."
  },
  {
    sku: "RDY-TWE-175005-STD",
    modelId: "TWE",
    series: "Tower Elite",
    name: "Tower Elite Dikey Alüminyum Radyatör",
    category: "dikey",
    catLabel: "Dikey Dekoratif",
    badge: "Proje Favorisi",
    img: "radyal_gorseller/TWE.jpeg",
    size: "175 × 47,5 cm (5 Dilim)",
    watt: "1.430 W",
    price: "19.757 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Düz modern yüzeyli üst segment dikey radyatör. RAL 7016 Antrasit İpek Pütürlü, Mat Siyah ve 27 özel renk seçeneğiyle siparişe özel üretilir."
  },
  {
    sku: "RDY-LFTE-180005-STD",
    modelId: "LFTE",
    series: "Loft Elite",
    name: "Loft Elite Dikey Alüminyum Radyatör",
    category: "dikey",
    catLabel: "Dikey Dekoratif",
    badge: "Özel Tasarım",
    img: "radyal_gorseller/LFTE.png",
    size: "180 × 45 cm (5 Dilim)",
    watt: "1.110 W",
    price: "16.106 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Minimalist keskin hatlar ve ahşap desen / özel pütürlü boya uyumuyla modern konut ve ofis projeleri için ideal."
  },
  {
    sku: "RDY-YL-150010-STD",
    modelId: "YL",
    series: "Yalı",
    name: "Yalı Dikey Alüminyum Radyatör",
    category: "dikey",
    catLabel: "Dikey Dekoratif",
    badge: "Yüksek Isıl Güç",
    img: "radyal_gorseller/YL.jpeg",
    size: "150 × 40 cm (10 Dilim)",
    watt: "1.530 W",
    price: "13.087 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Dar duvar alanlarında (40 cm genişlik) 1.530 W gibi yüksek ısı çıkışı sunan, fiyat/performans şampiyonu dikey alüminyum seri."
  },
  {
    sku: "RDY-YLA-1800",
    modelId: "YLA",
    series: "Aynalı Yalı",
    name: "Aynalı Yalı 1800 Boy Aynalı Radyatör",
    category: "aynali",
    catLabel: "Aynalı & Özel",
    badge: "Hem Ayna Hem Petek",
    img: "radyal_gorseller/YLA.jpeg",
    size: "180 × 54 cm (Aynalı)",
    watt: "1.960 W",
    price: "Teklif / Hesapla",
    note: "Siparişe Özel Üretim",
    desc: "Antre, giyinme odası ve geniş banyolar için tam boy ayna ile yüksek kapasiteli alüminyum radyatörü tek gövdede birleştirir."
  },
  {
    sku: "RDY-MS-600803-7016",
    modelId: "MS",
    series: "Mesken",
    name: "Mesken 600 Antrasit İpek Pütürlü (RAL 7016)",
    category: "aynali",
    catLabel: "Yatay / Klasik",
    badge: "Isı Pompası Uyumlu",
    img: "radyal_gorseller/MS.jpeg",
    size: "60 × 80,3 cm (10 Dilim)",
    watt: "1.240 W",
    price: "Hesaplayıcıda Gör",
    note: "Düşük Sıcaklık Uyumlu",
    desc: "Yoğuşmalı kombi ve ısı pompası sistemlerinde düşük su sıcaklıklarında bile hızlı tepki veren hafif, korozyona dayanıklı alüminyum gövde."
  },
  {
    sku: "RDY-KNL-60012-STD",
    modelId: "KNL",
    series: "Konak Line",
    name: "Konak Line Alüminyum Radyatör (12 Dilim)",
    category: "aynali",
    catLabel: "Yatay / Klasik",
    badge: "Yüksek Verim",
    img: "radyal_gorseller/KNL.jpeg",
    size: "60 × 96 cm (12 Dilim)",
    watt: "1.536 W",
    price: "11.729 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Klasik panel peteklerin yerine kırmadan takılabilen, çok daha estetik ve hızlı ısınan dekoratif alüminyum radyatör."
  },
  {
    sku: "RDY-MSY-300150-STD",
    modelId: "MSY",
    series: "Mesken Yatay",
    name: "Mesken Yatay Pencere Önü Radyatör",
    category: "yatay",
    catLabel: "Yatay & Pencere Önü",
    badge: "Alçak Profil",
    img: "radyal_gorseller/MSY.png",
    size: "30 × 150 cm (3 Dilim)",
    watt: "632 W",
    price: "11.055 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Boydan cam önleri ve alçak parapet duvarlar için manzarayı kapatmadan etkili ısıtma sağlayan yatay alüminyum radyatör."
  },
  {
    sku: "RDY-LFTY-300",
    modelId: "LFTY",
    series: "Loft Yatay",
    name: "Loft Yatay Alçak Profil Radyatör",
    category: "yatay",
    catLabel: "Yatay & Pencere Önü",
    badge: "Cam Önü Çözüm",
    img: "radyal_gorseller/LFTY.png",
    size: "20–30 cm Yükseklik (Özel Boy)",
    watt: "Ölçüye Özel",
    price: "Hesaplayıcıda Gör",
    note: "Özel Boy Üretim",
    desc: "Geniş cam cepheler ve teras kapıları önüne özel boylarda üretilen, modern çizgili yatay radyatör serisi."
  },
  {
    sku: "RDY-VTL-485100-STD",
    modelId: "VTL",
    series: "Violet Line",
    name: "Violet Line Alüminyum Havlupan 50×100",
    category: "havlupan",
    catLabel: "Alüminyum Havlupan",
    badge: "%29 Fiyat Avantajı",
    img: "radyal_gorseller/VTL.jpeg",
    size: "50 × 100 cm",
    watt: "460 W",
    price: "5.758 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Banyolar için paslanmaz alüminyum gövdeli, ince hatlı ve yüksek kârlı vitrin havlupan modeli. 50×70 ve 50×120 seçenekleri mevcut."
  },
  {
    sku: "RDY-VTE-485100-STD",
    modelId: "VTE",
    series: "Violet Elite",
    name: "Violet Elite Alüminyum Havlupan 50×100",
    category: "havlupan",
    catLabel: "Alüminyum Havlupan",
    badge: "Fiyat / Performans",
    img: "radyal_gorseller/VTE.png",
    size: "50 × 100 cm",
    watt: "419 W",
    price: "5.419 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Modern banyolar için sade ve şık alüminyum havlupan. Antrasit, mat siyah ve beyaz renklerde hızlı tedarik."
  },
  {
    sku: "RDY-AK-485100-STD",
    modelId: "AK",
    series: "Akasya",
    name: "Akasya Alüminyum Havlupan 50×100",
    category: "havlupan",
    catLabel: "Alüminyum Havlupan",
    badge: "Yüksek Watt (590 W)",
    img: "radyal_gorseller/AK.jpeg",
    size: "50 × 100 cm",
    watt: "590 W",
    price: "6.805 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Geniş banyolar için yüksek ısıl kapasiteli (590 W) dekoratif alüminyum havlupan."
  },
  {
    sku: "RDY-TWP-185150-STD",
    modelId: "TWP",
    series: "Tower Elips",
    name: "Tower Elips Dikey Dekoratif Havlupan",
    category: "havlupan",
    catLabel: "Alüminyum Havlupan",
    badge: "Dar Alan Tasarımı",
    img: "radyal_gorseller/TWP.jpeg",
    size: "18,5 × 150 cm (2 Dilim)",
    watt: "526 W",
    price: "10.756 ₺",
    note: "KDV + 4 Taksit Dahil",
    desc: "Sadece 18,5 cm genişliğiyle en dar banyo duvarlarına bile sığan ikonik elips kesitli dikey havlupan."
  },
  {
    sku: "RDY-ELILY-S750-STD",
    modelId: "LILYS",
    series: "Lily-S Elektrikli",
    name: "Lily-S 750 Kuru Tip Elektrikli Havlupan",
    category: "elektrikli",
    catLabel: "Elektrikli Havlupan",
    badge: "Tesisat Gerektirmez",
    img: "radyal_gorseller/LILYS.png",
    size: "80 × 50 cm (Tekli)",
    watt: "125 W (220V)",
    price: "8.046 ₺",
    note: "Kargo + 4 Taksit Dahil",
    desc: "Su tesisatı kırmadan doğrudan prize/buata bağlanan, IP45 korumalı, kuru tip elektrikli havlu kurutucu."
  },
  {
    sku: "RDY-ELILY-1000-STD",
    modelId: "LILY",
    series: "Lily Elektrikli",
    name: "Lily 50×100 Kuru Tip Elektrikli Havlupan",
    category: "elektrikli",
    catLabel: "Elektrikli Havlupan",
    badge: "IP45 Sertifikalı",
    img: "radyal_gorseller/LILY.png",
    size: "50 × 100 cm",
    watt: "175 W (220V)",
    price: "14.587 ₺",
    note: "Kargo + 4 Taksit Dahil",
    desc: "Düşük elektrik tüketimli kuru rezistans teknolojisiyle yaz-kış sıcak havlu konforu. Tüm Türkiye'ye kargo dahil sevk edilir."
  },
  {
    sku: "RDY-RUBY-1075-STD",
    modelId: "RUBY",
    series: "Ruby Elektrikli",
    name: "Ruby TW 1075 Paslanmaz Elektrikli Havlupan",
    category: "elektrikli",
    catLabel: "Elektrikli Havlupan",
    badge: "Paslanmaz Çelik",
    img: "radyal_gorseller/RUBY.png",
    size: "80 × 11 cm (Satine)",
    watt: "Kuru Tip (220V)",
    price: "10.277 ₺",
    note: "Kargo + 4 Taksit Dahil",
    desc: "Otel ve lüks banyo projelerinin gözdesi ince dikey paslanmaz çelik elektrikli havlu kurutucu."
  }
];

function buildWaLink(text) {
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

function buildGmailLink(subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Hero Quick Switcher
const HERO_ITEMS = [
  {
    img: "radyal_gorseller/MS.jpeg",
    badge: "RAL 7016 Antrasit İpek Pütürlü",
    price: "Özel Ölçü & 4 Taksit",
    title: "Mesken Alüminyum Radyatör Serisi",
    sub: "Yoğuşmalı kombi & ısı pompası uyumlu • Hızlı ısınma • 27 RAL renk"
  },
  {
    img: "radyal_gorseller/TWL.jpeg",
    badge: "Dikey Mimari Tasarım",
    price: "20.126 ₺'den başlayan",
    title: "Tower Line 1800 Dikey Radyatör",
    sub: "180×47,5 cm • 1.410 W • KDV + Vade Farksız 4 Taksit Dahil"
  },
  {
    img: "radyal_gorseller/VTL.jpeg",
    badge: "Banyo Vitrin Serisi",
    price: "5.758 ₺ (50×100)",
    title: "Violet Line Alüminyum Havlupan",
    sub: "Paslanmaz alüminyum gövde • Fabrikadan ücretsiz sevkiyat"
  },
  {
    img: "radyal_gorseller/LILY.png",
    badge: "Tesisat Gerektirmez (220V)",
    price: "8.046 ₺'den başlayan",
    title: "Lily & Ruby Elektrikli Havlupan",
    sub: "Kuru tip IP45 korumalı • Kargo dahil tüm Türkiye'ye teslimat"
  }
];

function initHeroSwitcher() {
  const wrap = document.getElementById("heroThumbs");
  const img = document.getElementById("heroMainImg");
  const badge = document.getElementById("heroMainBadge");
  const price = document.getElementById("heroMainPrice");
  const title = document.getElementById("heroMainTitle");
  const sub = document.getElementById("heroMainSub");
  if (!wrap) return;

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".hero-thumb");
    if (!btn) return;
    const idx = parseInt(btn.dataset.heroIdx, 10);
    const item = HERO_ITEMS[idx];
    if (!item) return;
    wrap.querySelectorAll(".hero-thumb").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    img.src = item.img;
    img.alt = item.title;
    badge.textContent = item.badge;
    price.textContent = item.price;
    title.textContent = item.title;
    sub.textContent = item.sub;
  });
}

// Product Catalog Rendering & Filtering
let activeCat = "all";
let searchQuery = "";

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === "all" || p.category === activeCat;
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q ||
      p.name.toLowerCase().includes(q) ||
      p.series.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.catLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;background:#fff;padding:32px;border-radius:16px;text-align:center;border:1px solid var(--line);color:var(--muted);">Aradığınız kriterde model bulunamadı. Tüm 50+ model ve özel ölçü hesabı için <a href="hesaplayici.html" style="color:var(--copper-dark);font-weight:700;text-decoration:underline;">3D Hesaplayıcı'yı</a> açabilirsiniz.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, idx) => {
    const waMsg = `Merhaba Anko Mühendislik, ${p.name} (${p.sku} - ${p.size}) hakkında mühendislik ısı hesabı ve güncel fiyat teklifi almak istiyorum.`;
    return `
      <article class="product-card">
        <div class="product-img-box" onclick="openProductModal('${p.sku}')">
          <span class="product-cat-badge">${p.catLabel}</span>
          <span class="product-tag-badge">${p.badge}</span>
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-series">${p.series} • ${p.sku}</div>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-specs">
            <span class="spec-chip">${p.size}</span>
            <span class="spec-chip">${p.watt}</span>
            <span class="spec-chip">27 RAL Renk</span>
          </div>
          <div class="product-price-row">
            <div class="product-price">${p.price}</div>
            <div class="product-price-note">${p.note}</div>
          </div>
          <div class="product-actions">
            <a href="hesaplayici.html?model=${encodeURIComponent(p.modelId)}" class="btn btn-navy btn-sm">3D Hesapla &amp; Al</a>
            <a href="${buildWaLink(waMsg)}" target="_blank" rel="noopener" class="btn btn-wa btn-sm">WhatsApp Teklif</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openProductModal(sku) {
  const p = PRODUCTS.find(x => x.sku === sku);
  if (!p) return;
  const waMsg = `Merhaba Anko Mühendislik, ${p.name} (${p.sku} / ${p.size}) için oda m²'me göre dilim hesabı ve teklif almak istiyorum.`;
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalImg").alt = p.name;
  document.getElementById("modalSeries").textContent = `${p.series} • ${p.sku}`;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalSize").textContent = p.size;
  document.getElementById("modalWatt").textContent = p.watt;
  document.getElementById("modalPrice").textContent = `${p.price} (${p.note})`;
  const calcBtn = document.getElementById("modalCalcBtn");
  if (calcBtn) calcBtn.href = `hesaplayici.html?model=${encodeURIComponent(p.modelId)}`;
  document.getElementById("modalWaBtn").href = buildWaLink(waMsg);
  const gmailBtn = document.getElementById("modalGmailBtn");
  if (gmailBtn) {
    gmailBtn.href = buildGmailLink(`Teklif Talebi: ${p.name} (${p.sku})`, waMsg);
  }
  document.getElementById("productModal").classList.add("open");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("open");
}

// B2B Form Handling (Zero-backend: WhatsApp + Mailto)
function getB2BText() {
  const name = document.getElementById("b2bName").value.trim() || "-";
  const company = document.getElementById("b2bCompany").value.trim() || "-";
  const role = document.getElementById("b2bRole").value;
  const city = document.getElementById("b2bCity").value.trim() || "-";
  const phone = document.getElementById("b2bPhone").value.trim() || "-";
  const note = document.getElementById("b2bNote").value.trim() || "2026 Katalog ve B2B proje iskontosu talep ediyorum.";
  return `ANKO MÜHENDİSLİK — B2B PROJE & BAYİ TALEBİ\n• Ad Soyad: ${name}\n• Firma / Ofis: ${company}\n• Unvan: ${role}\n• Şehir: ${city}\n• Telefon: ${phone}\n• Talep / Proje Detayı: ${note}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Google Ads Reklam Grubu Derin Link Desteği (?kategori=dikey&arama=antrasit)
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get("kategori");
  const urlSearch = params.get("arama");
  if (urlCat && ["all", "dikey", "yatay", "havlupan", "elektrikli", "aynali"].includes(urlCat)) {
    activeCat = urlCat;
    document.querySelectorAll(".filter-pill").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === urlCat);
    });
  }
  if (urlSearch) {
    searchQuery = urlSearch;
    const si = document.getElementById("catalogSearch");
    if (si) si.value = urlSearch;
  }

  initHeroSwitcher();
  renderProducts();

  // Google Ads Dönüşüm Dinleyicileri (WhatsApp & 3D Hesaplayıcı tıklamaları)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.includes("wa.me/")) trackAdsConversion(SITE_CONFIG.adsLabelWhatsapp);
    if (href.includes("hesaplayici.html")) trackAdsConversion(SITE_CONFIG.adsLabelCalc);
  });

  // Filter buttons
  document.querySelectorAll(".filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderProducts();
    });
  });

  // Search
  const searchInput = document.getElementById("catalogSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  // Modal close on backdrop click
  const modal = document.getElementById("productModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProductModal();
    });
  }

  // B2B Buttons (WhatsApp + Direct Web Email + Gmail + Copy)
  const b2bWaBtn = document.getElementById("b2bSendWa");
  const b2bMailBtn = document.getElementById("b2bSendMail");
  const b2bGmailBtn = document.getElementById("b2bOpenGmail");
  const b2bCopyBtn = document.getElementById("b2bCopyText");
  const b2bStatus = document.getElementById("b2bStatus");

  function showB2BStatus(msg, ok) {
    if (!b2bStatus) return;
    b2bStatus.style.display = "block";
    b2bStatus.style.background = ok ? "#e7f6ed" : "#fff5e3";
    b2bStatus.style.color = ok ? "#147a43" : "#97581f";
    b2bStatus.style.border = ok ? "1px solid #b9e4c9" : "1px solid #f0d1a0";
    b2bStatus.textContent = msg;
  }

  function validateB2B() {
    const name = document.getElementById("b2bName").value.trim();
    const phone = document.getElementById("b2bPhone").value.trim();
    if (!name || !phone) {
      showB2BStatus("⚠ Lütfen en azından Ad Soyad ve Telefon alanlarını doldurun.", false);
      return false;
    }
    return true;
  }

  if (b2bWaBtn) {
    b2bWaBtn.addEventListener("click", () => {
      if (!validateB2B()) return;
      trackAdsConversion(SITE_CONFIG.adsLabelB2B);
      showB2BStatus("✓ WhatsApp teklif mesajınız hazırlandı, yönlendiriliyorsunuz...", true);
      window.open(buildWaLink(getB2BText()), "_blank", "noopener");
    });
  }
  if (b2bMailBtn) {
    b2bMailBtn.addEventListener("click", async () => {
      if (!validateB2B()) return;
      trackAdsConversion(SITE_CONFIG.adsLabelB2B);
      const subject = "B2B Proje / Katalog ve İskonto Talebi — Anko Mühendislik";
      const bodyText = getB2BText();
      b2bMailBtn.disabled = true;
      b2bMailBtn.textContent = "Gönderiliyor...";
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            Ad_Soyad: document.getElementById("b2bName").value.trim(),
            Firma: document.getElementById("b2bCompany").value.trim() || "-",
            Faaliyet_Alani: document.getElementById("b2bRole").value,
            Sehir: document.getElementById("b2bCity").value.trim() || "-",
            Telefon: document.getElementById("b2bPhone").value.trim(),
            Proje_Notu: document.getElementById("b2bNote").value.trim() || "2026 Katalog ve B2B proje iskontosu talebi."
          })
        });
        if (res.ok) {
          showB2BStatus("✓ Talebiniz info@ankomuhendislik.com adresimize iletildi! En kısa sürede dönüş yapacağız.", true);
        } else {
          throw new Error("HTTP " + res.status);
        }
      } catch (err) {
        showB2BStatus("ℹ Otomatik form servisi yanıt vermedi — aşağıdaki 'Gmail ile Aç' veya 'WhatsApp ile Gönder' butonunu kullanabilirsiniz.", false);
        window.open(buildGmailLink(subject, bodyText), "_blank", "noopener");
      } finally {
        b2bMailBtn.disabled = false;
        b2bMailBtn.textContent = "E-Posta Gönder (info@)";
      }
    });
  }
  if (b2bGmailBtn) {
    b2bGmailBtn.addEventListener("click", () => {
      if (!validateB2B()) return;
      const subject = "B2B Proje / Katalog ve İskonto Talebi — Anko Mühendislik";
      window.open(buildGmailLink(subject, getB2BText()), "_blank", "noopener");
    });
  }
  if (b2bCopyBtn) {
    b2bCopyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(getB2BText())
        .then(() => showB2BStatus("✓ Proje talep metni panoya kopyalandı — info@ankomuhendislik.com adresine yapıştırabilirsiniz.", true))
        .catch(() => showB2BStatus("⚠ Kopyalama izni verilemedi, metni seçip kopyalayabilirsiniz.", false));
    });
  }
});
