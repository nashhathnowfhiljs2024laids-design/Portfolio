(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-toggle");
  var menu = document.querySelector(".navigation-links");

  function closeMenu() {
    if (!menuButton || !menu) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menu.classList.remove("is-open");
  }

  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      menu.classList.toggle("is-open", !isOpen);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 640) closeMenu();
    });
  }

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("in");
    });
  }

  document.querySelectorAll(".accordion details").forEach(function (details) {
    details.addEventListener("toggle", function () {
      var summary = details.querySelector("summary");
      if (summary) summary.setAttribute("aria-expanded", String(details.open));
    });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var canvas = document.getElementById("particles");
  var context = canvas && canvas.getContext("2d");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canvas || !context || reducedMotion) return;

  var width = 0;
  var height = 0;
  var pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var frame = 0;
  var isVisible = !document.hidden;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function createParticles() {
    particles = [];
    for (var index = 0; index < 18; index += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2 + Math.random() * 4,
        speed: 0.12 + Math.random() * 0.24,
        drift: (Math.random() - 0.5) * 0.35,
        opacity: 0.2 + Math.random() * 0.35
      });
    }
  }

  function drawParticles() {
    if (!isVisible) return;
    context.clearRect(0, 0, width, height);
    particles.forEach(function (particle) {
      particle.y += particle.speed;
      particle.x += particle.drift;
      if (particle.y > height + 10) {
        particle.y = -10;
        particle.x = Math.random() * width;
      }

      context.globalAlpha = particle.opacity;
      context.fillStyle = "#c8ff00";
      context.beginPath();
      context.ellipse(particle.x, particle.y, particle.size, particle.size * 0.48, -0.5, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
    frame = window.requestAnimationFrame(drawParticles);
  }

  function updateVisibility() {
    isVisible = !document.hidden;
    if (isVisible && !frame) frame = window.requestAnimationFrame(drawParticles);
    if (!isVisible && frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  resizeCanvas();
  createParticles();
  frame = window.requestAnimationFrame(drawParticles);
  window.addEventListener("resize", function () {
    resizeCanvas();
    createParticles();
  });
  document.addEventListener("visibilitychange", updateVisibility);
})();
