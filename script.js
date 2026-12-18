(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Footer year ---
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- Mobile menu ---
  var header = document.querySelector(".header");
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");

  if (menuBtn && nav && header) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      header.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        header.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Header: solid once the page leaves the top (or past the hero) ---
  var hero = document.querySelector(".hero");
  var heroMedia = document.querySelector(".hero-media");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (header) {
      var threshold = hero ? hero.offsetHeight - header.offsetHeight : 8;
      header.classList.toggle("is-scrolled", y > threshold);
    }
    // Slow parallax drift on the hero image
    if (heroMedia && !reduceMotion && y < window.innerHeight * 1.2) {
      heroMedia.style.translate = "0 " + (y * 0.3).toFixed(1) + "px";
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  // --- Project pages: reveal the header block and each section as it scrolls in ---
  document
    .querySelectorAll(".project-detail__header, .project-detail__section, .project-detail__figure")
    .forEach(function (el) {
      if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
    });

  // --- Scroll reveal ---
  var targets = document.querySelectorAll("[data-reveal], [data-reveal-lines]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0 }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
