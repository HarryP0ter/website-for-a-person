(function () {
  "use strict";

  const SITE = window.PORTFOLIO;
  if (!SITE) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.2 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4H17V5.2c-.3 0-1.1-.2-2.2-.2-2.2 0-3.6 1.3-3.6 3.8v2.2H8.6v2.8h2.6V21h3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.7 10.4 21.4 3h-1.6l-5.8 6.4L9.2 3H3.4l7 9.9L3.4 21h1.6l6.2-6.8L14.6 21h5.8l-7.3-10.6Zm-2.2 2.4-.7-1L5.6 4.2h2.4l4.6 6.4.7 1 6 8.2h-2.4l-4.8-6.9-.6-.9Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 4c.4 2.4 1.8 4 4.2 4.3v2.2c-1.4 0-2.7-.4-4-1.2v6.4c0 3.3-2.5 5.7-5.8 5.7S2.6 18.9 2.6 15.6c0-3.2 2.4-5.6 5.6-5.7v2.4c-1.7.1-3 1.5-3 3.3 0 1.8 1.4 3.3 3.2 3.3s3.2-1.5 3.2-3.4V4H14z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.2V9.2l5.2 3-5.2 3z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 4-1.3 6.9-5.1 6.9-9.6C22 6.6 17.5 2 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.5 9.5H3.7V20h2.8V9.5zM5.1 4C4.1 4 3.3 4.8 3.3 5.8S4.1 7.6 5.1 7.6 6.9 6.8 6.9 5.8 6.1 4 5.1 4zM20.3 20h-2.8v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H10.7s.1-9.3 0-10.5h2.8v1.7c.4-.6 1.1-1.9 3-1.9 2.1 0 3.8 1.4 3.8 4.5V20z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.1 3.2A8.7 8.7 0 0 0 4.6 16.3L3.5 20.7l4.5-1.1A8.7 8.7 0 1 0 12.1 3.2zm5 12.3c-.2.6-1.2 1.1-1.6 1.1-.4.1-.9.2-3-.7-2.5-1-4.1-3.6-4.2-3.8-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.9-.4h.6c.2 0 .4 0 .6.5.2.6.8 2 .8 2.1.1.2.1.3 0 .5-.1.2-.2.3-.3.5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.3.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1.2.1 1.6.8 1.9.9.3.2.4.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    website: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3.8 12h16.4M12 3.8c2.2 2.3 3.3 5.1 3.3 8.2S14.2 17.9 12 20.2C9.8 17.9 8.7 15.1 8.7 12S9.8 6.1 12 3.8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M4 7l8 6 8-6"/></svg>',
    vibe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M5 15c2-6 4-6 6 0s4 6 6 0"/><circle cx="12" cy="7" r="1.3" fill="currentColor"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M8 8 4.5 12 8 16M16 8l3.5 4L16 16M13 6l-2 12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 3.5 19 6.2v5.4c0 4-2.8 6.8-7 8.4-4.2-1.6-7-4.4-7-8.4V6.2L12 3.5z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M9 12.2 11 14l4-4.2"/></svg>',
    layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path stroke="currentColor" stroke-width="1.6" d="M3.5 8.5h17M9 8.5V20"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M8 7.5 9.2 5h5.6L16 7.5h3.2v11H4.8v-11H8z"/><circle cx="12" cy="13" r="3.1" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function safeUrl(url) {
    const value = String(url || "").trim();
    if (!value) return "";
    if (value.startsWith("#") || value.startsWith("./") || value.startsWith("/")) return value;
    try {
      const parsed = new URL(value);
      if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
        return parsed.href;
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  function icon(name) {
    return ICONS[name] || ICONS.website;
  }

  function activeSocials() {
    return (SITE.socials || []).filter(function (item) {
      return safeUrl(item.url);
    });
  }

  function applyText() {
    document.querySelectorAll("[data-bind]").forEach(function (node) {
      const key = node.dataset.bind;
      if (SITE[key] == null) return;
      node.textContent = SITE[key];
    });
    document.querySelectorAll("[data-mail]").forEach(function (node) {
      node.setAttribute("href", "mailto:" + SITE.email);
    });
    document.title = SITE.name + " — Coder, Creator, Photographer";
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    const ld = document.getElementById("person-ld");
    if (ld) {
      const data = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: SITE.name,
        email: "mailto:" + SITE.email,
        jobTitle: SITE.headline,
        description: SITE.intro,
        sameAs: activeSocials().map(function (item) { return safeUrl(item.url); })
      };
      ld.textContent = JSON.stringify(data);
    }
  }

  function socialLink(item, extraClass) {
    const url = safeUrl(item.url);
    if (!url) return "";
    return (
      '<a class="social-link ' + (extraClass || "") + '" href="' + esc(url) + '" target="_blank" rel="me noopener noreferrer">' +
        icon(item.icon) +
        '<span>' + esc(item.name) + '</span>' +
      "</a>"
    );
  }

  function renderSocial(targetId, className) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const html = activeSocials().map(function (item) {
      return socialLink(item, className);
    }).join("");
    target.innerHTML = html;
  }

  function renderFacts() {
    const list = document.getElementById("fact-list");
    if (!list) return;
    list.innerHTML = (SITE.facts || []).map(function (fact) {
      const href = safeUrl(fact.href);
      const value = href
        ? '<a href="' + esc(href) + '"' + (href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(fact.value) + "</a>"
        : esc(fact.value);
      return '<article class="fact"><p>' + esc(fact.label) + "</p><strong>" + value + "</strong></article>";
    }).join("");
  }

  function renderInterests() {
    const list = document.getElementById("interest-list");
    if (!list) return;
    list.innerHTML = (SITE.interests || []).map(function (item) {
      return "<li>" + esc(item) + "</li>";
    }).join("");
  }

  function renderPath() {
    const list = document.getElementById("path-list");
    if (!list) return;
    list.innerHTML = (SITE.path || []).map(function (item) {
      return (
        '<article class="path-card">' +
          '<span>' + esc(item.label) + "</span>" +
          "<h3>" + esc(item.title) + "</h3>" +
          "<p>" + esc(item.text) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderServices() {
    const list = document.getElementById("service-list");
    if (!list) return;
    list.innerHTML = (SITE.services || []).map(function (service, index) {
      return (
        '<article class="service-card reveal">' +
          '<div class="service-icon">' + icon(service.icon) + "</div>" +
          '<p class="index">0' + (index + 1) + "</p>" +
          "<h3>" + esc(service.title) + "</h3>" +
          "<p>" + esc(service.text) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderSkills() {
    const list = document.getElementById("skill-list");
    if (!list) return;
    list.innerHTML = (SITE.skills || []).map(function (group) {
      const rows = (group.items || []).map(function (item) {
        const level = Math.max(0, Math.min(100, Number(item.level) || 0));
        return (
          '<div class="skill">' +
            '<div class="skill-top"><span>' + esc(item.name) + '</span><strong data-level="' + level + '">0%</strong></div>' +
            '<div class="track" role="meter" aria-label="' + esc(item.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + level + '">' +
              '<span style="--level:' + level + '%"></span>' +
            "</div>" +
          "</div>"
        );
      }).join("");
      return '<article class="skill-card reveal"><h3>' + esc(group.group) + "</h3>" + rows + "</article>";
    }).join("");
  }

  function projectAction(url, label) {
    const href = safeUrl(url);
    if (href) {
      return '<a class="btn btn-sm" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>";
    }
    return '<button class="btn btn-sm btn-quiet" type="button" data-soon="' + esc(label) + '">' + esc(label) + "</button>";
  }

  function renderProjects() {
    const list = document.getElementById("project-list");
    if (!list) return;
    list.innerHTML = (SITE.projects || []).map(function (project) {
      return (
        '<article class="project-card" data-category="' + esc(project.category) + '">' +
          '<div class="project-media">' +
            '<img src="' + esc(project.image) + '" width="' + Number(project.width) + '" height="' + Number(project.height) + '" alt="' + esc(project.alt) + '" loading="lazy" decoding="async">' +
            '<span>' + esc(project.category) + "</span>" +
          "</div>" +
          '<div class="project-body">' +
            "<h3>" + esc(project.title) + "</h3>" +
            "<p>" + esc(project.summary) + "</p>" +
            '<ul class="tags">' + (project.tags || []).map(function (tag) { return "<li>" + esc(tag) + "</li>"; }).join("") + "</ul>" +
            '<div class="project-actions">' +
              projectAction(project.demo, "Live demo") +
              projectAction(project.github, "GitHub") +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderGallery() {
    const list = document.getElementById("gallery-list");
    if (!list) return;
    list.innerHTML = (SITE.gallery || []).map(function (photo, index) {
      return (
        "<figure>" +
          '<button class="shot" type="button" data-index="' + index + '" aria-label="Open photo: ' + esc(photo.caption) + '">' +
            '<img src="' + esc(photo.src) + '" width="' + Number(photo.w) + '" height="' + Number(photo.h) + '" alt="' + esc(photo.alt) + '" loading="lazy" decoding="async">' +
          "</button>" +
          "<figcaption>" + esc(photo.caption) + "</figcaption>" +
        "</figure>"
      );
    }).join("");
  }

  function renderFilters() {
    const wrap = document.getElementById("project-filters");
    if (!wrap) return;
    const categories = ["All"].concat(
      (SITE.projects || []).map(function (project) { return project.category; }).filter(function (category, index, all) {
        return category && all.indexOf(category) === index;
      })
    );
    wrap.innerHTML = categories.map(function (category, index) {
      return '<button type="button" class="chip-btn' + (index === 0 ? " is-on" : "") + '" data-filter="' + esc(category) + '" aria-pressed="' + (index === 0 ? "true" : "false") + '">' + esc(category) + "</button>";
    }).join("");
  }

  const toast = document.getElementById("toast");
  let toastTimer = 0;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function bindProjects() {
    const filters = document.getElementById("project-filters");
    const list = document.getElementById("project-list");
    const empty = document.getElementById("project-empty");
    if (!filters || !list) return;

    filters.addEventListener("click", function (event) {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      const filter = button.dataset.filter;
      filters.querySelectorAll("[data-filter]").forEach(function (item) {
        const on = item === button;
        item.classList.toggle("is-on", on);
        item.setAttribute("aria-pressed", on ? "true" : "false");
      });
      let shown = 0;
      list.querySelectorAll(".project-card").forEach(function (card) {
        const match = filter === "All" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    });

    list.addEventListener("click", function (event) {
      const button = event.target.closest("[data-soon]");
      if (!button) return;
      showToast(button.dataset.soon + " link coming soon. Add it in js/config.js.");
    });
  }

  let galleryIndex = 0;
  const dialog = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function showPhoto(index) {
    const photos = SITE.gallery || [];
    if (!photos.length || !dialog || !lightboxImage) return;
    galleryIndex = (index + photos.length) % photos.length;
    const photo = photos[galleryIndex];
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = photo.caption + " · " + (galleryIndex + 1) + " / " + photos.length;
    if (!dialog.open) dialog.showModal();
  }

  function bindGallery() {
    const list = document.getElementById("gallery-list");
    if (!list || !dialog) return;
    list.addEventListener("click", function (event) {
      const button = event.target.closest("[data-index]");
      if (!button) return;
      showPhoto(Number(button.dataset.index));
    });
    dialog.addEventListener("click", function (event) {
      const action = event.target.closest("[data-lightbox]");
      if (action) {
        const type = action.dataset.lightbox;
        if (type === "close") dialog.close();
        if (type === "next") showPhoto(galleryIndex + 1);
        if (type === "prev") showPhoto(galleryIndex - 1);
        return;
      }
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(galleryIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPhoto(galleryIndex - 1);
      }
    });
    if (lightboxImage) {
      let startX = 0;
      lightboxImage.addEventListener("touchstart", function (event) {
        startX = event.changedTouches[0].clientX;
      }, { passive: true });
      lightboxImage.addEventListener("touchend", function (event) {
        const delta = event.changedTouches[0].clientX - startX;
        if (Math.abs(delta) < 40) return;
        showPhoto(galleryIndex + (delta < 0 ? 1 : -1));
      }, { passive: true });
    }
  }

  function bindNav() {
    const header = document.querySelector(".nav");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav-menu");
    if (!header || !toggle || !menu) return;

    function setOpen(open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-lock", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-open"));
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    const links = Array.prototype.slice.call(menu.querySelectorAll("a[href^='#']"));
    const sections = links.map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            const on = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", on);
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 });
      sections.forEach(function (section) { spy.observe(section); });
    }
  }

  function bindReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      document.querySelectorAll(".track > span").forEach(function (bar) { bar.classList.add("is-in"); });
      document.querySelectorAll("[data-level]").forEach(function (node) {
        node.textContent = node.dataset.level + "%";
      });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    nodes.forEach(function (node) {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) node.classList.add("is-in");
      else observer.observe(node);
    });

    document.querySelectorAll(".skill-card").forEach(function (card) {
      const skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          card.querySelectorAll(".track > span").forEach(function (bar) { bar.classList.add("is-in"); });
          card.querySelectorAll("[data-level]").forEach(function (node) {
            const target = Number(node.dataset.level) || 0;
            const start = performance.now();
            const duration = 900;
            function tick(now) {
              const progress = Math.min(1, (now - start) / duration);
              node.textContent = Math.round(target * progress) + "%";
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
          skillObserver.unobserve(card);
        });
      }, { threshold: 0.35 });
      skillObserver.observe(card);
    });
  }

  function bindForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      let valid = true;

      form.querySelectorAll("[data-error]").forEach(function (node) { node.textContent = ""; });
      form.querySelectorAll("input, textarea").forEach(function (field) { field.removeAttribute("aria-invalid"); });

      function fail(field, text) {
        valid = false;
        field.setAttribute("aria-invalid", "true");
        const error = form.querySelector('[data-error="' + field.name + '"]');
        if (error) error.textContent = text;
      }

      if (name.length < 2) fail(form.name, "Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(form.email, "Enter a valid email address.");
      if (message.length < 8) fail(form.message, "Write a short message so I know how to help.");
      if (!valid) {
        status.textContent = "";
        const first = form.querySelector("[aria-invalid='true']");
        if (first) first.focus();
        return;
      }

      const subject = encodeURIComponent("Portfolio message from " + name);
      const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
      window.location.href = "mailto:" + SITE.email + "?subject=" + subject + "&body=" + body;
      status.textContent = "Your email app should open with this message to " + SITE.email + ". If it does not, copy the address and write directly.";
      form.reset();
    });
  }

  function bindField() {
    const canvas = document.getElementById("field");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let running = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 720 ? 26 : 52;
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          r: Math.random() * 1.4 + 0.4
        };
      });
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        if (!reduceMotion && running) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }
        context.beginPath();
        context.fillStyle = "rgba(186, 168, 255, 0.75)";
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fill();
      }
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            context.strokeStyle = "rgba(94, 184, 255," + ((1 - dist / 130) * 0.22) + ")";
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }
      if (!reduceMotion && running) frame = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", function () {
      resize();
      if (reduceMotion) draw();
    });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running && !reduceMotion) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    });
  }

  applyText();
  renderSocial("hero-social", "social-link-icon");
  renderSocial("band-social", "social-tile");
  renderSocial("contact-social", "social-link-icon");
  renderSocial("footer-social", "social-link-icon");
  renderFacts();
  renderInterests();
  renderPath();
  renderServices();
  renderSkills();
  renderFilters();
  renderProjects();
  renderGallery();
  bindProjects();
  bindGallery();
  bindNav();
  bindForm();
  bindField();
  bindReveal();

  const socialSection = document.getElementById("social");
  if (socialSection && !activeSocials().length) socialSection.hidden = true;
})();
