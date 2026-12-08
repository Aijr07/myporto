document.addEventListener("DOMContentLoaded", function () {
  var header = document.getElementById("header");
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section[id]");
  var backToTop = document.getElementById("back-to-top");
  var year = document.getElementById("year");
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  var navTargets = new Set(
    Array.prototype.map.call(navLinks, function (link) {
      return link.getAttribute("href");
    })
  );

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  function highlightNav() {
    var scrollY = window.scrollY + 130;
    var current = "home";
    sections.forEach(function (section) {
      var hash = "#" + section.id;
      if (navTargets.has(hash) && scrollY >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 16);
    }
    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 400);
    }
    highlightNav();
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  }

  initImageZoom();

  function initImageZoom() {
    var zoomIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/>' +
      '<path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/></svg>';

    var mediaContainers = document.querySelectorAll(".media");
    if (!mediaContainers.length) return;

    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.id = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Penampil gambar");
    lightbox.hidden = true;
    lightbox.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Tutup">&times;</button>' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Gambar sebelumnya">&#8249;</button>' +
      '<figure class="lightbox__figure">' +
      '<img class="lightbox__img" alt="">' +
      '<figcaption class="lightbox__caption"></figcaption>' +
      "</figure>" +
      '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Gambar berikutnya">&#8250;</button>';
    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector(".lightbox__img");
    var lbCaption = lightbox.querySelector(".lightbox__caption");
    var closeBtn = lightbox.querySelector(".lightbox__close");
    var prevBtn = lightbox.querySelector(".lightbox__nav--prev");
    var nextBtn = lightbox.querySelector(".lightbox__nav--next");
    var items = [];
    var currentIndex = 0;
    var lastFocused = null;

    mediaContainers.forEach(function (media) {
      var img = media.querySelector("img");
      if (!img || !img.getAttribute("src")) return;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "image-zoom-btn";
      btn.setAttribute("aria-label", "Lihat gambar lebih besar: " + (img.alt || "Dokumentasi"));
      btn.title = "Perbesar gambar";
      btn.innerHTML = zoomIcon;
      btn._zoomImg = img;

      media.classList.add("media--zoomable");
      media.appendChild(btn);

      img.addEventListener("error", function () {
        btn.remove();
        media.classList.remove("media--zoomable");
      });

      function open() {
        if (btn.isConnected) openLightbox(btn);
      }

      btn.addEventListener("click", function (event) {
        event.stopPropagation();
        open();
      });
      media.addEventListener("click", open);
    });

    function collectItems() {
      items = Array.prototype.map.call(document.querySelectorAll(".image-zoom-btn"), function (b) {
        return {
          src: b._zoomImg.currentSrc || b._zoomImg.src,
          alt: b._zoomImg.alt || ""
        };
      });
    }

    function showCurrent() {
      var item = items[currentIndex];
      if (!item) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.alt;
    }

    function openLightbox(btn) {
      collectItems();
      var buttons = Array.prototype.slice.call(document.querySelectorAll(".image-zoom-btn"));
      currentIndex = Math.max(0, buttons.indexOf(btn));
      prevBtn.hidden = nextBtn.hidden = items.length < 2;
      lastFocused = document.activeElement;
      showCurrent();
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      lbImg.removeAttribute("src");
      if (lastFocused && lastFocused.focus) {
        lastFocused.focus();
      }
    }

    function navigate(step) {
      if (items.length < 2) return;
      currentIndex = (currentIndex + step + items.length) % items.length;
      showCurrent();
    }

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      navigate(-1);
    });
    nextBtn.addEventListener("click", function () {
      navigate(1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      else if (event.key === "ArrowLeft") navigate(-1);
      else if (event.key === "ArrowRight") navigate(1);
    });
  }
});
