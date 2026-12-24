/* ============================================================
   المنطق العام: اللغة، القائمة، الحركات، الطلبات
   ============================================================ */

let LANG = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || "ar";

function T(key) { return (I18N[LANG] && I18N[LANG][key]) || key; }
function L(obj) { return obj[LANG] || obj.ar; } // للنصوص الثنائية في data.js

/* ---------- تطبيق اللغة على الصفحة ---------- */
function applyLang(lang) {
  LANG = lang;
  localStorage.setItem("lang", lang);
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;

  // نصوص ثابتة
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k] !== undefined) el.innerHTML = dict[k];
  });
  // Placeholders
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const k = el.dataset.i18nPh;
    if (dict[k] !== undefined) el.placeholder = dict[k];
  });
  // عنوان الصفحة
  const titleKey = document.body.dataset.titleKey;
  if (titleKey && dict[titleKey]) document.title = dict[titleKey];

  // أزرار مبدل اللغة
  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  // إعادة بناء المحتوى الديناميكي
  if (typeof renderPage === "function") renderPage();
}

/* ---------- تنسيق السعر ---------- */
function fmtPrice(n) {
  return new Intl.NumberFormat(LANG === "ar" ? "ar-DZ" : "en-US").format(n);
}
function priceLabel(n) {
  return `${fmtPrice(n)} <small>${T("currency")}</small>`;
}

/* ---------- تعبئة قائمة الولايات ---------- */
function fillWilayas(selectEl) {
  if (!selectEl) return;
  selectEl.innerHTML = `<option value="">${T("f_choose")}</option>` +
    WILAYAS.map(w => `<option value="${w.c}">${w.c} — ${L(w)}</option>`).join("");
}
function wilayaByCode(c) { return WILAYAS.find(w => w.c === Number(c)); }

/* ---------- بناء نص الطلب وإرساله ---------- */
function buildOrderText(lines) {
  const header = LANG === "ar"
    ? "🌸 طلب جديد من موقع hadeel.embroideryy"
    : "🌸 New order from hadeel.embroideryy";
  return [header, "--------------------", ...lines].join("\n");
}
function sendWhatsApp(text) {
  window.open(`https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
}
function sendInstagram(text) {
  navigator.clipboard.writeText(text).then(() => alert(T("copied")));
  window.open(`https://www.instagram.com/${STORE_SETTINGS.instagramUsername}/`, "_blank");
}

/* ---------- القائمة + السنة + حركات الظهور ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year") && (document.getElementById("year").textContent = new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => applyLang(b.dataset.lang));
  });

  STORE_READY.then(() => applyLang(LANG));

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
});

/* ============================================================
   نافذة طلب منتج (صفحة المنتجات)
   ============================================================ */
let currentOrder = null;

function openOrderModal(model, catName, icon) {
  currentOrder = { model, catName, icon };
  const overlay = document.getElementById("orderModal");
  const imgBox = document.getElementById("modalImgBox");
  imgBox.innerHTML = model.image
    ? `<img id="modalImg" src="${model.image}" alt="">`
    : `<div class="ph" style="width:86px;height:86px;border-radius:18px;">${currentOrder.icon || "🧶"}</div>`;
  document.getElementById("modalCat").textContent = catName;
  document.getElementById("modalTitle").textContent = L(model.name);
  document.getElementById("modalPrice").innerHTML = priceLabel(model.price);
  document.getElementById("orderForm").style.display = "";
  document.getElementById("orderSuccess").classList.remove("show");
  fillWilayas(document.getElementById("orderWilaya"));
  updateOrderSummary();
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeOrderModal() {
  document.getElementById("orderModal").classList.remove("open");
  document.body.style.overflow = "";
}

function updateOrderSummary() {
  if (!currentOrder) return;
  const wSel = document.getElementById("orderWilaya");
  const dType = document.querySelector('input[name="orderDelivery"]:checked');
  const w = wilayaByCode(wSel.value);
  const dPrice = w ? (dType.value === "home" ? w.h : w.o) : null;
  document.getElementById("sumProduct").innerHTML = priceLabel(currentOrder.model.price);
  document.getElementById("sumDelivery").innerHTML = dPrice !== null ? priceLabel(dPrice) : "—";
  document.getElementById("sumTotal").innerHTML = dPrice !== null ? priceLabel(currentOrder.model.price + dPrice) : "—";
}

function initOrderModal() {
  const overlay = document.getElementById("orderModal");
  if (!overlay) return;
  overlay.querySelector(".modal-close").addEventListener("click", closeOrderModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeOrderModal(); });
  document.getElementById("orderWilaya").addEventListener("change", updateOrderSummary);
  document.querySelectorAll('input[name="orderDelivery"]').forEach(r => r.addEventListener("change", updateOrderSummary));

  document.getElementById("orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("orderName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const w = wilayaByCode(document.getElementById("orderWilaya").value);
    const commune = document.getElementById("orderCommune").value.trim();
    if (!name || !phone || !w || !commune) { alert(T("alert_fill")); return; }
    const dType = document.querySelector('input[name="orderDelivery"]:checked').value;
    const note = document.getElementById("orderNote").value.trim();
    const dPrice = dType === "home" ? w.h : w.o;
    const total = currentOrder.model.price + dPrice;
    const ar = LANG === "ar";
    const lines = [
      `${ar ? "🧶 المنتج" : "🧶 Product"}: ${currentOrder.model.name.ar} / ${currentOrder.model.name.en}`,
      `${ar ? "💰 سعر المنتج" : "💰 Product price"}: ${currentOrder.model.price} ${ar ? "دج" : "DZD"}`,
      `${ar ? "👤 الاسم" : "👤 Name"}: ${name}`,
      `${ar ? "📞 الهاتف" : "📞 Phone"}: ${phone}`,
      `${ar ? "📍 الولاية" : "📍 Wilaya"}: ${w.ar} / ${w.en} (${w.c})`,
      `${ar ? "🏘️ البلدية" : "🏘️ Commune"}: ${commune}`,
      `${ar ? "🚚 التوصيل" : "🚚 Delivery"}: ${dType === "home" ? (ar ? "إلى المنزل" : "To home") : (ar ? "إلى المكتب" : "To office")} — ${dPrice} ${ar ? "دج" : "DZD"}`,
      `${ar ? "💵 المجموع" : "💵 Total"}: ${total} ${ar ? "دج" : "DZD"}`
    ];
    if (note) lines.push(`${ar ? "📝 ملاحظات" : "📝 Notes"}: ${note}`);
    currentOrder.text = buildOrderText(lines);
    document.getElementById("orderForm").style.display = "none";
    document.getElementById("orderSuccess").classList.add("show");
  });

  document.getElementById("orderSendWhatsapp").addEventListener("click", () => sendWhatsApp(currentOrder.text));
  document.getElementById("orderSendInstagram").addEventListener("click", () => sendInstagram(currentOrder.text));
}

/* ============================================================
   استمارة "اطلبي بالصورة" (الرئيسية)
   ============================================================ */
let pinText = null;

function initPinForm() {
  const form = document.getElementById("pinForm");
  if (!form) return;

  const fileInput = document.getElementById("pinFile");
  const preview = document.getElementById("pinPreview");
  fileInput.addEventListener("change", () => {
    preview.innerHTML = "";
    [...fileInput.files].slice(0, 4).forEach(f => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(f);
      preview.appendChild(img);
    });
  });

  const wSel = document.getElementById("pinWilaya");
  fillWilayas(wSel);

  function updatePinPrice() {
    const w = wilayaByCode(wSel.value);
    const dType = document.querySelector('input[name="pinDelivery"]:checked').value;
    const dPrice = w ? (dType === "home" ? w.h : w.o) : null;
    document.getElementById("pinDeliveryPrice").innerHTML = dPrice !== null ? priceLabel(dPrice) : "—";
    document.getElementById("pinTotal").innerHTML = dPrice !== null
      ? priceLabel(dPrice) + ` + ${T("price_piece")}` : "—";
  }
  wSel.addEventListener("change", updatePinPrice);
  document.querySelectorAll('input[name="pinDelivery"]').forEach(r => r.addEventListener("change", updatePinPrice));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const link = document.getElementById("pinLink").value.trim();
    const hasFile = fileInput.files.length > 0;
    if (!link && !hasFile) { alert(T("alert_image_or_link")); return; }
    const name = document.getElementById("pinName").value.trim();
    const phone = document.getElementById("pinPhone").value.trim();
    const w = wilayaByCode(wSel.value);
    const commune = document.getElementById("pinCommune").value.trim();
    if (!name || !phone || !w || !commune) { alert(T("alert_fill")); return; }
    const desc = document.getElementById("pinDesc").value.trim();
    const dType = document.querySelector('input[name="pinDelivery"]:checked').value;
    const dPrice = dType === "home" ? w.h : w.o;
    const ar = LANG === "ar";
    const lines = [
      ar ? "📌 طلب تصميم بالصورة (بنترست)" : "📌 Order by photo (Pinterest)",
      `${ar ? "🔗 الرابط" : "🔗 Link"}: ${link || (ar ? "(صورة مرفقة في المحادثة)" : "(photo attached in chat)")}`,
      `${ar ? "📝 الوصف" : "📝 Description"}: ${desc || "—"}`,
      `${ar ? "👤 الاسم" : "👤 Name"}: ${name}`,
      `${ar ? "📞 الهاتف" : "📞 Phone"}: ${phone}`,
      `${ar ? "📍 الولاية" : "📍 Wilaya"}: ${w.ar} / ${w.en} (${w.c})`,
      `${ar ? "🏘️ البلدية" : "🏘️ Commune"}: ${commune}`,
      `${ar ? "🚚 التوصيل" : "🚚 Delivery"}: ${dType === "home" ? (ar ? "إلى المنزل" : "To home") : (ar ? "إلى المكتب" : "To office")} — ${dPrice} ${ar ? "دج" : "DZD"}`
    ];
    pinText = buildOrderText(lines);
    form.style.display = "none";
    document.getElementById("pinSuccess").classList.add("show");
  });

  document.getElementById("pinSendWhatsapp").addEventListener("click", () => sendWhatsApp(pinText));
  document.getElementById("pinSendInstagram").addEventListener("click", () => sendInstagram(pinText));
}

document.addEventListener("DOMContentLoaded", () => {
  initOrderModal();
  initPinForm();
});
