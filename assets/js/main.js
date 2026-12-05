/* ==========================================================
   main.js — بيقرأ البيانات من config.js ويبني الصفحة
   مفيش حاجة هنا محتاجة تعديل في الاستخدام العادي
   ========================================================== */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("config.js غير محمّل");
    return;
  }

  /* ---------- أدوات مساعدة ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function formatPrice(n) {
    var num = Number(n).toLocaleString(cfg.locale || "en-US");
    return num + " " + cfg.currency;
  }

  /* ---------- واتساب ---------- */
  function waNumber() {
    // نشيل أي رموز غير الأرقام (+ ، مسافات ، شرطات)
    return String(cfg.whatsapp.number).replace(/\D/g, "");
  }

  function waLink(message) {
    return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(message);
  }

  function greeting() {
    return String(cfg.whatsapp.greeting || "").replace("{brand}", cfg.brand.name);
  }

  function productMessage(p) {
    return [
      greeting(),
      "",
      "العطر: " + p.name + " (" + p.size + " - " + p.concentration + ")",
      "السعر: " + formatPrice(p.price),
      "",
      "ممكن أعرف تفاصيل الطلب؟"
    ].join("\n");
  }

  function generalMessage() {
    return greeting() + "\n\nحابب أستفسر عن العطور المتاحة.";
  }

  function offerMessage(o) {
    return greeting() + "\n\n" + o.message;
  }

  /* ---------- أيقونات ---------- */
  var ICONS = {
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/>',
    whatsapp: '<path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 12 22 11 11 0 0 0 20.5 3.5z"/><path d="M9 8.500c0 3 2.500 6 6 6.500l1.500-1.500-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500v.01"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.500A.5.5 0 0 1 14 8z"/>',
    tiktok: '<path d="M14 3v11.500a3.500 3.500 0 1 1-3.500-3.500"/><path d="M14 3c.3 2.600 2 4.300 5 4.500"/>'
  };

  function icon(name, size) {
    size = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  var WA_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.500 3.500A11 11 0 0 0 3.200 17.300L2 22l4.800-1.200A11 11 0 0 0 12 22h.1A11 11 0 0 0 20.500 3.500zM12 20.200a9 9 0 0 1-4.600-1.300l-.3-.2-2.800.7.8-2.700-.2-.3A9 9 0 1 1 12 20.200zm5-6.700c-.3-.1-1.600-.8-1.900-.9s-.5-.1-.7.1-.8.9-.9 1.100-.3.2-.6.1a7.400 7.400 0 0 1-3.700-3.200c-.3-.5.3-.5.8-1.600a.6.6 0 0 0 0-.5c-.1-.1-.7-1.600-.9-2.200s-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.4 3.700 3.700 0 0 0-1.100 2.700 6.400 6.400 0 0 0 1.300 3.400 14.600 14.600 0 0 0 5.600 5c2 .8 2.800.9 3.800.7a3.200 3.200 0 0 0 2.100-1.500 2.600 2.600 0 0 0 .2-1.500c-.1-.1-.3-.2-.6-.3z"/></svg>';

  /* ---------- زجاجة العطر (SVG) لما مفيش صورة ---------- */
  function bottleSVG(p) {
    var c = p.accent || "#8a5a2b";
    var id = "b-" + p.id;
    return (
      '<svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="صورة مؤقتة للمنتج">' +
      "<defs>" +
      '<linearGradient id="' + id + '-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>' +
      '<linearGradient id="' + id + '-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + esc(c) + '" stop-opacity=".75"/><stop offset="1" stop-color="' + esc(c) + '"/></linearGradient>' +
      '<linearGradient id="' + id + '-c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f7020"/><stop offset=".5" stop-color="#f0d77a"/><stop offset="1" stop-color="#8f7020"/></linearGradient>' +
      "</defs>" +
      '<rect x="62" y="6" width="36" height="32" rx="5" fill="url(#' + id + '-c)"/>' +
      '<rect x="70" y="38" width="20" height="12" fill="#b8962e"/>' +
      '<rect x="28" y="50" width="104" height="160" rx="16" fill="url(#' + id + '-g)" stroke="#d4af37" stroke-opacity=".6" stroke-width="1.5"/>' +
      '<rect x="35" y="96" width="90" height="107" rx="10" fill="url(#' + id + '-l)"/>' +
      '<rect x="48" y="118" width="64" height="48" rx="4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>' +
      '<text x="80" y="146" text-anchor="middle" direction="ltr" font-family="Amiri, serif" font-size="11" fill="#fff" fill-opacity=".92">' + esc(cfg.brand.name) + "</text>" +
      '<path d="M42 66c0 28 0 62 6 100" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      "</svg>"
    );
  }

  /* ---------- بناء الأقسام ---------- */
  function renderBrand() {
    document.title = cfg.brand.name + " | " + cfg.brand.tagline;
    $$("[data-brand-name]").forEach(function (el) { el.textContent = cfg.brand.name; });
    var meta = $('meta[name="description"]');
    if (meta && cfg.brand.description) meta.setAttribute("content", cfg.brand.description);
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  function renderProducts() {
    var grid = $("#productsGrid");
    if (!grid) return;
    grid.innerHTML = cfg.products.map(function (p) {
      var imgSrc = p.image || (cfg.images ? cfg.images.dir + p.id + cfg.images.ext : "");
      var media = bottleSVG(p) +
        (imgSrc ? '<img src="' + esc(imgSrc) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' : "");
      var old = p.oldPrice ? '<span class="price__old">' + esc(formatPrice(p.oldPrice)) + "</span>" : "";
      var badge = p.badge ? '<span class="card__badge">' + esc(p.badge) + "</span>" : "";
      return (
        '<article class="card reveal">' +
        badge +
        '<div class="card__media">' + media + "</div>" +
        '<div class="card__body">' +
        '<span class="card__type">' + esc(p.type) + "</span>" +
        '<h3 class="card__name">' + esc(p.name) + "</h3>" +
        '<p class="card__desc">' + esc(p.desc) + "</p>" +
        '<div class="card__meta"><span class="chip">' + esc(p.size) + '</span><span class="chip">' + esc(p.concentration) + "</span></div>" +
        '<p class="card__notes"><b>النوتات:</b> ' + esc(p.notes) + "</p>" +
        '<div class="card__foot">' +
        '<div class="price"><span class="price__now">' + esc(formatPrice(p.price)) + "</span>" + old + "</div>" +
        '<a class="btn btn--wa" href="' + esc(waLink(productMessage(p))) + '" target="_blank" rel="noopener noreferrer" data-product="' + esc(p.id) + '">' +
        WA_ICON + " اطلب عبر واتساب</a>" +
        "</div></div></article>"
      );
    }).join("");
  }

  /* لو صورة المنتج مش موجودة بنشيلها وتفضل الزجاجة المرسومة */
  function initProductImages() {
    $$(".card__media img").forEach(function (img) {
      function dropImg() { if (img.parentNode) img.parentNode.removeChild(img); }
      function dropPlaceholder() {
        var svg = img.parentNode && img.parentNode.querySelector("svg");
        if (svg) svg.parentNode.removeChild(svg);
      }
      img.addEventListener("load", dropPlaceholder);
      img.addEventListener("error", dropImg);
      if (img.complete) { if (img.naturalWidth > 0) dropPlaceholder(); else dropImg(); }
    });
  }

  function renderOffers() {
    var grid = $("#offersGrid");
    if (!grid) return;
    grid.innerHTML = cfg.offers.map(function (o) {
      return (
        '<article class="offer reveal">' +
        '<span class="offer__badge">' + esc(o.badge) + "</span>" +
        "<h3>" + esc(o.title) + "</h3>" +
        '<div class="offer__hl">' + esc(o.highlight) + "</div>" +
        "<p>" + esc(o.text) + "</p>" +
        '<a class="btn btn--gold" href="' + esc(waLink(offerMessage(o))) + '" target="_blank" rel="noopener noreferrer">' + esc(o.cta) + "</a>" +
        "</article>"
      );
    }).join("");
  }

  function renderFeatures() {
    var grid = $("#featuresGrid");
    if (!grid) return;
    grid.innerHTML = cfg.features.map(function (f) {
      return (
        '<div class="feature reveal">' +
        '<div class="feature__icon">' + icon(f.icon, 26) + "</div>" +
        "<h3>" + esc(f.title) + "</h3>" +
        "<p>" + esc(f.text) + "</p></div>"
      );
    }).join("");
  }

  function renderReviews() {
    var grid = $("#reviewsGrid");
    if (!grid) return;
    grid.innerHTML = cfg.reviews.map(function (r) {
      var stars = new Array(Math.max(0, Math.min(5, r.stars || 5)) + 1).join("★");
      return (
        '<figure class="review reveal" style="margin:0">' +
        '<div class="stars" aria-label="' + esc(r.stars || 5) + ' من 5">' + stars + "</div>" +
        "<p>" + esc(r.text) + "</p>" +
        '<figcaption class="review__by"><strong>' + esc(r.name) + "</strong><span>" + esc(r.city) + "</span></figcaption>" +
        "</figure>"
      );
    }).join("");
  }

  function renderFaq() {
    var list = $("#faqList");
    if (!list) return;
    list.innerHTML = cfg.faq.map(function (item) {
      return (
        '<details class="reveal"><summary>' + esc(item.q) + '</summary><div class="faq__a">' + esc(item.a) + "</div></details>"
      );
    }).join("");
  }

  function renderContact() {
    var list = $("#contactList");
    if (!list) return;
    var c = cfg.contact;
    var items = [];

    items.push(
      '<a class="contact__item reveal" href="' + esc(waLink(generalMessage())) + '" target="_blank" rel="noopener noreferrer">' +
      icon("whatsapp", 30) + "<strong>واتساب</strong><span class=\"ltr\">" + esc(c.phone) + "</span></a>"
    );
    items.push(
      '<a class="contact__item reveal" href="tel:+' + esc(waNumber()) + '">' +
      icon("phone", 30) + "<strong>اتصال</strong><span class=\"ltr\">" + esc(c.phone) + "</span></a>"
    );
    if (c.email) {
      items.push(
        '<a class="contact__item reveal" href="mailto:' + esc(c.email) + '">' +
        icon("mail", 30) + "<strong>البريد الإلكتروني</strong><span>" + esc(c.email) + "</span></a>"
      );
    }
    if (c.address) {
      items.push(
        '<div class="contact__item reveal">' + icon("pin", 30) + "<strong>العنوان</strong><span>" + esc(c.address) + "</span></div>"
      );
    }
    if (c.hours) {
      items.push(
        '<div class="contact__item reveal">' + icon("time", 30) + "<strong>مواعيد العمل</strong><span>" + esc(c.hours) + "</span></div>"
      );
    }
    list.innerHTML = items.join("");
  }

  function renderSocial() {
    var box = $("#socialLinks");
    if (!box) return;
    var labels = { instagram: "إنستجرام", facebook: "فيسبوك", tiktok: "تيك توك" };
    var html = Object.keys(labels).map(function (key) {
      var url = cfg.social && cfg.social[key];
      if (!url) return "";
      return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + labels[key] + '">' + icon(key, 20) + "</a>";
    }).join("");
    if (html) box.innerHTML = html; else box.remove();
  }

  /* ---------- أزرار واتساب العامة ---------- */
  function bindGeneralWhatsApp() {
    var href = waLink(generalMessage());
    $$(".js-wa-general").forEach(function (a) {
      a.setAttribute("href", href);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ---------- الوضع الداكن / الفاتح ---------- */
  function initTheme() {
    var root = document.documentElement;
    var btn = $("#themeToggle");
    var meta = $('meta[name="theme-color"]');

    function apply(theme) {
      root.setAttribute("data-theme", theme);
      if (meta) meta.setAttribute("content", theme === "light" ? "#faf7f1" : "#0c0b0a");
    }

    apply(root.getAttribute("data-theme") || "dark");

    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        apply(next);
        try { localStorage.setItem("theme", next); } catch (e) {}
      });
    }
  }

  /* ---------- قائمة الموبايل ---------- */
  function initMenu() {
    var btn = $("#menuBtn");
    var nav = $("#nav");
    if (!btn || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- ظهور تدريجي ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (typeof window.IntersectionObserver !== "function") {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- تشغيل ---------- */
  function init() {
    initTheme();
    renderBrand();
    renderProducts();
    initProductImages();
    renderOffers();
    renderFeatures();
    renderReviews();
    renderFaq();
    renderContact();
    renderSocial();
    bindGeneralWhatsApp();
    initMenu();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
