/**
 * Lucifer Pin Organizer — Public Website UI Script
 * Minimal vanilla JavaScript for accessible mobile navigation.
 * No cookies, no localStorage, no tracking, and no external requests.
 */
(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("primary-navigation");

  if (!navToggle || !navMenu) {
    return;
  }

  function setMenuState(isOpen) {
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", function () {
    var currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!currentlyOpen);
  });

  // Close mobile menu when a navigation link is activated
  navMenu.addEventListener("click", function (event) {
    if (event.target && event.target.closest("a")) {
      setMenuState(false);
    }
  });

  // Close mobile menu with Escape and return focus to toggle button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuState(false);
      navToggle.focus();
    }
  });

  // Close mobile menu when clicking outside header
  document.addEventListener("click", function (event) {
    if (!navMenu.classList.contains("is-open")) {
      return;
    }
    var target = event.target;
    if (!navMenu.contains(target) && !navToggle.contains(target)) {
      setMenuState(false);
    }
  });

  // Reset mobile menu state when resizing to desktop layout
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768 && navMenu.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
})();
