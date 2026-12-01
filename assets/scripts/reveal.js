(function () {
  "use strict";

  var supports = typeof CSS !== "undefined" && typeof CSS.supports === "function";
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Adaptive glassmorphism header (zero scroll listener on Home via Hero IO) */
  var fixedHeader = document.querySelector(".site-header");
  var hero = document.querySelector(".hero");
  if (fixedHeader && hero && "IntersectionObserver" in window) {
    var syncHeroHeader = function () {
      fixedHeader.classList.toggle("is-scrolled", hero.getBoundingClientRect().bottom <= 88);
    };
    syncHeroHeader();
    new IntersectionObserver(
      function (entries) {
        fixedHeader.classList.toggle("is-scrolled", !entries[0].isIntersecting);
      },
      { rootMargin: "-88px 0px 0px 0px", threshold: 0 }
    ).observe(hero);
  }

  /* Fallback for sticky FAQ header when CSS scroll-state queries are unsupported */
  var stickyHeader = document.querySelector(".site-header--sticky");
  if (stickyHeader && !(supports && CSS.supports("container-type", "scroll-state"))) {
    var onStickyScroll = function () {
      stickyHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onStickyScroll();
    window.addEventListener("scroll", onStickyScroll, { passive: true });
  }

  if (reduceMotion) return;

  /* 2. Minimal IntersectionObserver reveal (< 30 lines, unobserves immediately) */
  var revealNodes = document.querySelectorAll("[data-reveal]");
  if (revealNodes.length && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var revealIO = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting || entries[i].boundingClientRect.top < vh) {
            entries[i].target.classList.add("is-revealed");
            revealIO.unobserve(entries[i].target);
          }
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 }
    );
    for (var j = 0; j < revealNodes.length; j++) {
      if (revealNodes[j].getBoundingClientRect().top < vh * 0.96) {
        revealNodes[j].classList.add("is-revealed");
      } else {
        revealIO.observe(revealNodes[j]);
      }
    }
  }

  /* 3. Reading progress fallback ONLY when CSS scroll() timeline is unsupported */
  var progressBar = document.querySelector(".reading-progress");
  if (progressBar && !(supports && CSS.supports("animation-timeline", "scroll()"))) {
    var rafPending = false;
    var updateProgress = function () {
      rafPending = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };
    updateProgress();
    window.addEventListener(
      "scroll",
      function () {
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
  }

  /* 4. Subtle tactile magnetic drift (<= 4px, fine pointer devices only) */
  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    var magneticButtons = document.querySelectorAll("[data-magnetic]");
    for (var k = 0; k < magneticButtons.length; k++) {
      (function (btn) {
        var reset = function () {
          btn.style.setProperty("--mag-x", "0px");
          btn.style.setProperty("--mag-y", "0px");
        };
        btn.addEventListener("pointermove", function (event) {
          var rect = btn.getBoundingClientRect();
          var dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
          var dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
          btn.style.setProperty("--mag-x", dx.toFixed(2) + "px");
          btn.style.setProperty("--mag-y", dy.toFixed(2) + "px");
        });
        btn.addEventListener("pointerleave", reset);
        btn.addEventListener("pointercancel", reset);
        btn.addEventListener("blur", reset);
      })(magneticButtons[k]);
    }
  }
})();
