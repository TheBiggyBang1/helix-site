// Helix: small enhancements. The page works without this file.
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // ---------- Mobile menu ----------
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close the menu after picking a link, or with Escape.
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // ---------- Navbar line once scrolled ----------
  var nav = document.querySelector(".nav");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Fade-in on scroll ----------
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---------- Buttons that preselect the contact type ----------
  document.querySelectorAll("[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var radio = document.querySelector('input[name="type"][value="' + btn.dataset.type + '"]');
      if (radio) radio.checked = true;
    });
  });

  // ---------- Contact form (front-end only, sends nothing) ----------
  var form = document.getElementById("contact-form");
  var errorBox = document.getElementById("form-error");
  var thanks = document.getElementById("form-thanks");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // form.name would return the form's own name, so look the inputs up by id.
    var fields = ["name", "email", "message"].map(function (id) {
      return document.getElementById(id);
    });
    var firstBad = null;

    fields.forEach(function (field) {
      var ok = field.value.trim() !== "" && field.checkValidity();
      field.setAttribute("aria-invalid", String(!ok));
      if (!ok && !firstBad) firstBad = field;
    });

    if (firstBad) {
      errorBox.hidden = false;
      firstBad.focus();
      return;
    }

    // No data leaves the browser: just show the thank-you message.
    errorBox.hidden = true;
    form.reset();
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
})();
