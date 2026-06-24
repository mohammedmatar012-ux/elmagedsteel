(function(){
"use strict";

/* ===================== CONTENT DATA ===================== */
var CATEGORIES = [
  {id:"structures",  folder:"work/structures",   icon:"🏗️", ar:"هياكل ومنشآت معدنية",      en:"Steel Structures & Hangars",
    images:["structures-01-roof-install.jpg","structures-02-frame-erection.jpg","structures-03-roof-corner.jpg","structures-04-panel-lift.jpg","structures-05-fabrication.jpg","structures-06-fabrication.jpg","structures-07-fabrication.jpg","structures-08-fabrication.jpg","structures-09-fabrication.jpg","structures-10-fabrication.jpg","structures-11-fabrication.jpg","structures-12-fabrication.jpg","structures-13-fabrication.jpg","structures-14-fabrication.jpg","structures-15-fabrication.jpg","structures-16-fabrication.jpg","structures-17-fabrication.jpg","structures-18-fabrication.jpg","structures-19-fabrication.jpg","structures-20-fabrication.jpg","structures-21-fabrication.jpg","structures-22-fabrication.jpg","structures-23-fabrication.jpg","structures-24-fabrication.jpg","structures-25-fabrication.jpg","structures-26-fabrication.jpg","structures-27-fabrication.jpg","structures-28-fabrication.jpg","structures-29-fabrication.jpg","structures-30-fabrication.jpg","structures-31-fabrication.jpg","structures-32-fabrication.jpg","structures-33-fabrication.jpg","structures-34-fabrication.jpg","structures-35-fabrication.jpg","structures-36-fabrication.jpg","structures-37-fabrication.jpg","structures-38-fabrication.jpg"]},
  {id:"welding",      folder:"work/welding",      icon:"🔥", ar:"لحام وتصنيع هياكل حديد",   en:"Structural Welding & Fabrication",
    images:["welding-01-beam-welding-day.jpg","welding-02-beams-night.jpg","welding-03-plate-welding-night.jpg","welding-04-sparks-night.jpg"]},
  {id:"tanks",        folder:"work/tanks",        icon:"🛢️", ar:"خزانات وصوامع معدنية",     en:"Tanks & Silos",
    images:["tanks-01-fuel-tank.jpg","tanks-02-silo-warehouse.jpg","tanks-03-silo-transport.jpg"]},
  {id:"cold-storage", folder:"work/cold-storage", icon:"❄️", ar:"غرف تبريد وتجميد",         en:"Cold Storage Rooms",
    images:["cold-storage-01-install.jpg","cold-storage-02-finished-room.jpg"]},
  {id:"gates",        folder:"work/gates",        icon:"🚪", ar:"بوابات حديد مشغول",        en:"Decorative Iron Gates",
    images:["gates-01-villa-gate.jpg","gates-02-ironwork.jpg","gates-03-ironwork.jpg","gates-04-ironwork.jpg","gates-05-ironwork.jpg","gates-06-ironwork.jpg","gates-07-ironwork.jpg","gates-08-ironwork.jpg","gates-09-ironwork.jpg","gates-10-ironwork.jpg","gates-11-ironwork.jpg","gates-12-ironwork.jpg","gates-13-ironwork.jpg","gates-14-ironwork.jpg","gates-15-ironwork.jpg","gates-16-ironwork.jpg","gates-17-ironwork.jpg","gates-18-ironwork.jpg","gates-19-ironwork.jpg","gates-20-ironwork.jpg","gates-21-ironwork.jpg","gates-22-ironwork.jpg"]},
  {id:"shutters",     folder:"work/shutters",     icon:"🔒", ar:"سحارات ورولوكاسات",        en:"Roller Shutters",
    images:["shutters-01-install.jpg","shutters-02-closeup.jpg"]},
  {id:"posts",        folder:"work/posts",        icon:"🔩", ar:"أعمدة ودعامات معدنية",     en:"Metal Posts & Bollards",
    images:["posts-01-batch-small.jpg","posts-02-batch-large.jpg"]},
  {id:"canopies",     folder:"work/canopies",     icon:"⛺", ar:"مظلات",                    en:"Canopies & Tent Structures",
    images:["canopies-01-tent-structure.jpg"]},
  {id:"storage-pallets", folder:"work/storage-pallets", icon:"📦", ar:"بالتة تخزين معدنية", en:"Steel Storage Pallets",
    images:["storage-pallets-01-arm-component.jpg","storage-pallets-02-base-component.jpg","storage-pallets-03-anti-shaking-component.jpg","storage-pallets-04-product-overview.jpg","storage-pallets-05-side-component.jpg","storage-pallets-06-assembled-render.jpg","storage-pallets-07-finished-stacked-wrapped.jpg","storage-pallets-08-warehouse-stacked-01.jpg","storage-pallets-09-fabrication-legs-painted.jpg","storage-pallets-10-warehouse-stacked-02.jpg","storage-pallets-11-fabrication-arms-painted.jpg","storage-pallets-12-assembled-finished-unit.jpg","storage-pallets-13-fabrication-frames-stacked.jpg","storage-pallets-14-raw-welding-closeup.jpg","storage-pallets-15-raw-welding-night.jpg","storage-pallets-16-raw-base-plate.jpg","storage-pallets-17-raw-base-finished.jpg","storage-pallets-18-fabrication-frames-stacked-02.jpg","storage-pallets-19-painted-frames-vertical.jpg","storage-pallets-20-painted-side-panel.jpg","storage-pallets-21-racking.jpg","storage-pallets-22-racking.jpg","storage-pallets-23-racking.jpg","storage-pallets-24-racking.jpg","storage-pallets-25-racking.jpg","storage-pallets-26-racking.jpg","storage-pallets-27-racking.jpg","storage-pallets-28-racking.jpg","storage-pallets-29-racking.jpg","storage-pallets-30-racking.jpg","storage-pallets-31-racking.jpg","storage-pallets-32-racking.jpg"]}
];



var I18N = {
  ar:{
    nav_home:"الرئيسية", nav_about:"من نحن", nav_services:"خدماتنا", nav_gallery:"معرض الأعمال", nav_contact:"تواصل معنا",
    key_hint:"⌨️ استخدم الأسهم ↑ ↓ للتنقل بين الأقسام",
    hero_eyebrow:"⚙️ المجد للهياكل المعدنية والتصنيع المعدني",
    hero_title:"نبني بقوة… ونصنع الثقة",
    hero_tagline:"تصميم وتصنيع وتركيب الهياكل المعدنية، الجمالونات، الخزانات، المظلات والبوابات بأعلى معايير الجودة.",
    cta_whatsapp:"واتساب", cta_call:"اتصل بنا", cta_email:"إيميل",
    scroll_cue:"تابع للأسفل",
    about_eyebrow:"من نحن",
    about_title:"خبرة ميدانية في الحديد والتصنيع",
    about_body:"شركة المجد للهياكل المعدنية والتصنيع المعدني متخصصة في تصميم وتصنيع وتركيب الهياكل المعدنية والجمالونات والخزانات والمظلات والبوابات، بفريق عمل ميداني يتابع المشروع من اللحام حتى التسليم.",
    about_point1:"تصنيع دقيق وتشكيل حسب الطلب",
    about_point2:"تركيب ميداني كامل للهياكل والمنشآت",
    about_point3:"لحام واجهات وتشطيب بجودة صناعية",
    services_eyebrow:"خدماتنا", services_title:"اضغط على أي قسم لعرض صوره",
    gallery_eyebrow:"معرض الأعمال", gallery_title:"شاهد أعمالنا — اضغط على الصورة لتكبيرها",
    filter_all:"الكل",
    contact_eyebrow:"تواصل معنا", contact_title:"جاهزون لبدء مشروعك",
    contact_body:"تواصل معنا عبر واتساب أو اتصال مباشر أو الإيميل، وسيتم الرد عليك بأقرب وقت.",
    footer_note:"EL MAGD Steel Structures & Fabrication © جميع الحقوق محفوظة",
    map_label:"موقع شركة المجد استيل",
map_address:"محافظة المنوفية، مدينة السادات، المنطقة الصناعية 7، أمام مصنع الأسكندرية للغزل، قبل كمين تويوتا.",
    lang_switch_label:"EN"
  },
  en:{
    nav_home:"Home", nav_about:"About", nav_services:"Services", nav_gallery:"Gallery", nav_contact:"Contact",
    key_hint:"⌨️ Use ↑ ↓ arrow keys to flip between sections",
    hero_eyebrow:"⚙️ EL MAGD Steel Structures & Fabrication",
    hero_title:"Building Strength. Creating Trust.",
    hero_tagline:"Design, fabrication and on-site installation of steel structures, trusses, tanks, canopies and gates.",
    cta_whatsapp:"WhatsApp", cta_call:"Call Us", cta_email:"Email",
    scroll_cue:"Scroll down",
    about_eyebrow:"About Us",
    about_title:"Field-tested steel expertise",
    about_body:"EL MAGD Steel Structures & Fabrication specializes in designing, manufacturing and installing steel structures, trusses, tanks, canopies and gates — with a field crew that follows every project from welding to handover.",
    about_point1:"Precision fabrication & custom forming",
    about_point2:"Full on-site structural installation",
    about_point3:"Industrial-grade welding & finishing",
    services_eyebrow:"Our Services", services_title:"Tap any service to see its work",
    gallery_eyebrow:"Project Gallery", gallery_title:"See our work — click any photo to zoom in",
    filter_all:"All",
    contact_eyebrow:"Get In Touch", contact_title:"Ready to start your project",
    contact_body:"Reach us on WhatsApp, by phone, or by email — we usually reply quickly.",
    footer_note:"EL MAGD Steel Structures & Fabrication © All rights reserved",
    map_label:"EL MAGD Steel — Location",
map_address:"Sadat City, Industrial Zone 7, Menofia Governorate — facing Alexandria Spinning Factory, before the Toyota checkpoint.",
    lang_switch_label:"AR"
  }
};

var SLIDE_ORDER = ["hero","about","services","gallery","contact"];
var state = { lang:"ar", current:0, lightboxList:[], lightboxIndex:0 };

/* ===================== HELPERS ===================== */
function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.prototype.slice.call(document.querySelectorAll(sel)); }

function applyI18n(lang){
  state.lang = lang;
  var dict = I18N[lang];
  var html = document.getElementById("html-root");
  html.setAttribute("lang", lang);
  html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  $all(".i18n").forEach(function(el){
    var key = el.getAttribute("data-k");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  $("#lang-switch-label").textContent = dict.lang_switch_label;
  buildServices();
  buildGalleryFilters();
  buildGallery();
  highlightActiveFilter("all");
}

/* ===================== SERVICES GRID ===================== */
function buildServices(){
  var grid = $("#services-grid");
  grid.innerHTML = "";
  CATEGORIES.forEach(function(cat){
    var card = document.createElement("button");
    card.type = "button";
    card.className = "service-card";
    card.setAttribute("data-cat", cat.id);
    card.innerHTML =
      '<span class="service-icon">' + cat.icon + '</span>' +
      '<span class="service-name">' + (state.lang === "ar" ? cat.ar : cat.en) + '</span>' +
      '<span class="service-count">' + cat.images.length + (state.lang === "ar" ? " صورة" : (cat.images.length === 1 ? " photo" : " photos")) + '</span>';
    card.addEventListener("click", function(){
      goTo("gallery");
      setTimeout(function(){
        filterGallery(cat.id);
      }, 350);
    });
    grid.appendChild(card);
  });
}

/* ===================== GALLERY ===================== */
function buildGalleryFilters(){
  var wrap = $("#gallery-filters");
  wrap.innerHTML = "";
  var allBtn = document.createElement("button");
  allBtn.className = "filter-btn";
  allBtn.setAttribute("data-filter", "all");
  allBtn.textContent = I18N[state.lang].filter_all;
  allBtn.addEventListener("click", function(){ filterGallery("all"); });
  wrap.appendChild(allBtn);

  CATEGORIES.forEach(function(cat){
    var btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.setAttribute("data-filter", cat.id);
    btn.textContent = cat.icon + " " + (state.lang === "ar" ? cat.ar : cat.en);
    btn.addEventListener("click", function(){ filterGallery(cat.id); });
    wrap.appendChild(btn);
  });
}

function buildGallery(){
  var grid = $("#gallery-grid");
  grid.innerHTML = "";
  CATEGORIES.forEach(function(cat){
    cat.images.forEach(function(img){
      var item = document.createElement("div");
      item.className = "gallery-item";
      item.setAttribute("data-cat", cat.id);
      var path = "images/" + cat.folder + "/" + img;
      item.innerHTML =
        '<img src="' + path + '" alt="' + (state.lang === "ar" ? cat.ar : cat.en) + '" loading="lazy">' +
        '<span class="gallery-zoom-mark">🔍</span>';
      item.addEventListener("click", function(){
        openLightbox(cat.id, path);
      });
      grid.appendChild(item);
    });
  });
}

function filterGallery(catId){
  highlightActiveFilter(catId);
  $all(".gallery-item").forEach(function(item){
    var match = (catId === "all") || (item.getAttribute("data-cat") === catId);
    item.classList.toggle("hidden-item", !match);
  });
  var grid = $("#gallery-grid");
  if (grid) grid.scrollTop = 0;
}

function highlightActiveFilter(catId){
  $all(".filter-btn").forEach(function(btn){
    btn.classList.toggle("active", btn.getAttribute("data-filter") === catId);
  });
}

/* ===================== LIGHTBOX ===================== */
function currentGalleryPaths(){
  var activeFilter = $(".filter-btn.active");
  var catId = activeFilter ? activeFilter.getAttribute("data-filter") : "all";
  var list = [];
  CATEGORIES.forEach(function(cat){
    if (catId !== "all" && cat.id !== catId) return;
    cat.images.forEach(function(img){
      list.push({ path:"images/" + cat.folder + "/" + img, label: state.lang === "ar" ? cat.ar : cat.en });
    });
  });
  return list;
}

function openLightbox(catId, path){
  state.lightboxList = currentGalleryPaths();
  var idx = state.lightboxList.findIndex(function(it){ return it.path === path; });
  state.lightboxIndex = idx >= 0 ? idx : 0;
  renderLightbox();
  $("#lightbox").classList.add("open");
}

function renderLightbox(){
  var item = state.lightboxList[state.lightboxIndex];
  if (!item) return;
  $("#lightbox-img").src = item.path;
  $("#lightbox-img").alt = item.label;
  $("#lightbox-caption").innerHTML = item.label + '  <span dir="ltr">(' + (state.lightboxIndex+1) + "/" + state.lightboxList.length + ")</span>";
}

function lightboxStep(dir){
  if (!state.lightboxList.length) return;
  state.lightboxIndex = (state.lightboxIndex + dir + state.lightboxList.length) % state.lightboxList.length;
  renderLightbox();
}

function closeLightbox(){
  $("#lightbox").classList.remove("open");
}

/* ===================== SLIDE FLIP NAVIGATION ===================== */
function goTo(slideId){
  var idx = SLIDE_ORDER.indexOf(slideId);
  if (idx === -1 || idx === state.current) return;
  var dir = idx > state.current ? 1 : -1;
  transitionTo(idx, dir);
}

function next(){
  if (state.current < SLIDE_ORDER.length - 1) transitionTo(state.current + 1, 1);
}
function prev(){
  if (state.current > 0) transitionTo(state.current - 1, -1);
}

function transitionTo(newIdx, dir){
  var slides = $all(".slide");
  var oldSlide = slides[state.current];
  var newSlide = slides[newIdx];

  oldSlide.classList.remove("is-active");
  newSlide.classList.remove("leave-left","leave-right","enter-from-right","enter-from-left");

  if (dir === 1){
    // التالي: القديم يروح شمال، الجديد يجي من اليمين
    oldSlide.classList.add("leave-left");
    newSlide.classList.add("enter-from-right");
  } else {
    // السابق: القديم يروح يمين، الجديد يجي من الشمال
    oldSlide.classList.add("leave-right");
    newSlide.classList.add("enter-from-left");
  }

  var flash = $("#spark-flash");
  flash.classList.remove("flash");
  void flash.offsetWidth;
  flash.classList.add("flash");

  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      newSlide.classList.remove("enter-from-right","enter-from-left");
      newSlide.classList.add("is-active");
    });
  });

  setTimeout(function(){
    oldSlide.classList.remove("leave-left","leave-right");
  }, 700);

  state.current = newIdx;
  updateNavUI();
}

function updateNavUI(){
  var activeId = SLIDE_ORDER[state.current];
  $all(".dot").forEach(function(dot){
    dot.classList.toggle("active", dot.getAttribute("data-goto") === activeId);
  });
  $all("#main-links button").forEach(function(btn){
    btn.classList.toggle("active", btn.getAttribute("data-goto") === activeId);
  });
}

/* ===================== EVENTS ===================== */
function bindEvents(){
  $all("[data-goto]").forEach(function(el){
    el.addEventListener("click", function(){
      goTo(el.getAttribute("data-goto"));
    });
  });

  document.addEventListener("keydown", function(e){
    if ($("#lightbox").classList.contains("open")){
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") lightboxStep(state.lang === "ar" ? -1 : 1);
      if (e.key === "ArrowLeft") lightboxStep(state.lang === "ar" ? 1 : -1);
      return;
    }
    if (!$("#lang-gate").classList.contains("hidden")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown"){
      e.preventDefault(); next(); hideKeyHint();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp"){
      e.preventDefault(); prev(); hideKeyHint();
    }
  });

  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox-prev").addEventListener("click", function(){ lightboxStep(-1); });
  $("#lightbox-next").addEventListener("click", function(){ lightboxStep(1); });
  $("#lightbox").addEventListener("click", function(e){
    if (e.target.id === "lightbox") closeLightbox();
  });

  $("#lang-switch").addEventListener("click", function(){
    applyI18n(state.lang === "ar" ? "en" : "ar");
  });

  $all(".lang-choice").forEach(function(btn){
    btn.addEventListener("click", function(){
      var lang = btn.getAttribute("data-lang");
      applyI18n(lang);
      $("#lang-gate").classList.add("hidden");
      var flash = $("#spark-flash");
      flash.classList.remove("flash"); void flash.offsetWidth; flash.classList.add("flash");
      var firstSlide = $all(".slide")[0];
      firstSlide.classList.add("is-active");
      updateNavUI();
      try{ localStorage.setItem("elmagd_lang", lang); }catch(err){}
    });
  });

  // swipe للتنقل بين الصفحات (يمين/شمال) + swipe في lightbox للصور
  var touchStartX = null;
  var touchStartY = null;
  document.addEventListener("touchstart", function(e){
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, {passive:true});
  document.addEventListener("touchend", function(e){
    if (touchStartX === null) return;
    var dx = touchStartX - e.changedTouches[0].clientX;
    var dy = touchStartY - e.changedTouches[0].clientY;
    touchStartX = null;
    touchStartY = null;

    // لو الـ lightbox مفتوح — swipe بين الصور
    if ($("#lightbox").classList.contains("open")){
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)){
        if (dx > 0) lightboxStep(state.lang === "ar" ? -1 : 1);
        else lightboxStep(state.lang === "ar" ? 1 : -1);
      }
      return;
    }

    if (!$("#lang-gate").classList.contains("hidden")) return;

    // swipe أفقي للتنقل بين الصفحات
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)){
      var activeSlide = $all(".slide")[state.current];
      var atStart = activeSlide.scrollLeft <= 2;
      var atEnd = activeSlide.scrollLeft + activeSlide.clientWidth >= activeSlide.scrollWidth - 2;
      if (dx > 0 && atEnd) next();
      else if (dx < 0 && atStart) prev();
    }
  }, {passive:true});
}

function hideKeyHint(){
  var hint = $("#key-hint");
  if (hint) hint.classList.add("fade");
}

/* ===================== INIT ===================== */
function init(){
  var savedLang = null;
  try{ savedLang = localStorage.getItem("elmagd_lang"); }catch(err){}
  // دايما بنبدأ بالعربي كـ default بس لو اللغة اتحفظت نطبقها من غير ما نخفي شاشة اللغة
  applyI18n(savedLang === "en" ? "en" : "ar");
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
})();
