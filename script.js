(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var sidebar = document.getElementById("sidebar-nav");
  var backdrop = document.querySelector(".sidebar-backdrop");
  var mobileBar = document.querySelector(".mobile-bar");
  var yearEl = document.getElementById("year");
  var toTop = document.querySelector(".to-top");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function isMobileNav() {
    return window.matchMedia("(max-width: 899px)").matches;
  }

  function setNavOpen(open) {
    if (!navToggle) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("sidebar-open", open);
    document.body.style.overflow = open && isMobileNav() ? "hidden" : "";
    if (backdrop) {
      backdrop.setAttribute("tabindex", open ? "0" : "-1");
    }
  }

  if (navToggle && sidebar) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!expanded);
    });

    sidebar.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setNavOpen(false);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("sidebar-open")) {
        setNavOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 900px)").matches) {
        setNavOpen(false);
      }
    });
  }

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function updateMobileBarScrolled() {
    if (!mobileBar) return;
    mobileBar.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateMobileBarScrolled();
  window.addEventListener("scroll", updateMobileBarScrolled, { passive: true });

  var prefersReduce =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduce) {
    var revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length && typeof IntersectionObserver !== "undefined") {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -48px 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
