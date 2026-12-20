/* Gadget Nest animations: scroll-reveal, category filter, count-up, header shadow.
   Vanilla JS, no libraries. Respects prefers-reduced-motion. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sticky header shadow on scroll */
  var header = document.querySelector("header.site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Scroll-reveal for cards, product blocks, trust tiles, yt box */
  var revealEls = document.querySelectorAll(
    ".card, .product, .trust .t, .ytbox, .follow-strip, .section-head, .disclosure, .reveal"
  );
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      io.observe(el);
    });
    /* Safety net: never leave in-viewport content blank if observer misses */
    setTimeout(function () {
      revealEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("revealed");
      });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  }

  /* Animated rating stars: wrap leading star glyphs so CSS can pop them */
  document.querySelectorAll(".stars").forEach(function (el) {
    var text = el.textContent;
    var match = text.match(/^(\s*)(★+)(.*)$/);
    if (match) {
      var stars = match[2].split("").map(function (s) {
        return '<span class="star" aria-hidden="true">' + s + "</span>";
      }).join("");
      el.innerHTML = stars + match[3].replace(/</g, "&lt;");
    }
  });

  /* Count-up hero stats */
  var counters = document.querySelectorAll("[data-count]");
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    if (reduced || !target) { el.textContent = target.toFixed(decimals); return; }
    var start = null, dur = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { countUp(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* Category filter chips: filter [data-cat] cards */
  var chips = document.querySelectorAll(".chip[data-filter]");
  if (chips.length) {
    var cards = document.querySelectorAll("[data-cat]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.classList.toggle("active", c === chip);
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        var f = chip.getAttribute("data-filter");
        cards.forEach(function (card) {
          var show = f === "all" || card.getAttribute("data-cat") === f;
          card.classList.toggle("hide", !show);
          if (show && !reduced) {
            card.classList.remove("filter-in");
            void card.offsetWidth; /* restart animation */
            card.classList.add("filter-in");
          }
        });
      });
    });
  }
})();
