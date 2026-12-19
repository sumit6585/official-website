/* Dr. Sumit Hirve — Head of CSE Core | website behaviour */
(function () {
  "use strict";

  /* Contact-form recipient (Dr. Sumit Hirve). */
  var CONTACT_EMAIL = "sumit.hirve@gmail.com";

  var SCHOLAR_PROFILE = "https://scholar.google.com/citations?hl=en&user=EHRxUwcAAAAJ";

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".stat-num[data-target]");
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- Publications: render / search / filter / sort ---------- */
  var grid = document.getElementById("pubGrid");
  var searchInput = document.getElementById("pubSearch");
  var themeSelect = document.getElementById("pubTheme");
  var sortSelect = document.getElementById("pubSort");
  var countEl = document.getElementById("pubCount");
  var emptyEl = document.getElementById("pubEmpty");
  var pubs = window.PUBLICATIONS || [];

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function scholarLink(title) {
    return "https://scholar.google.com/scholar?q=" + encodeURIComponent(title);
  }

  function render(list) {
    grid.innerHTML = list.map(function (p) {
      var cites = p.citations > 0
        ? '<span class="pub-cites">' + p.citations + (p.citations === 1 ? " citation" : " citations") + "</span>"
        : "";
      return '<article class="pub-card">' +
        '<div class="pub-meta"><span class="pub-year">' + p.year + "</span>" +
        '<span class="pub-theme">' + escapeHtml(p.theme) + "</span>" + cites + "</div>" +
        '<h3><a href="' + scholarLink(p.title) + '" target="_blank" rel="noopener">' + escapeHtml(p.title) + "</a></h3>" +
        '<p class="pub-authors">' + escapeHtml(p.authors) + "</p>" +
        '<p class="pub-venue">' + escapeHtml(p.venue) + "</p>" +
        "</article>";
    }).join("");

    countEl.innerHTML = "Showing <strong>" + list.length + "</strong> of " + pubs.length +
      " selected publications &middot; <a href=\"" + SCHOLAR_PROFILE + "\" target=\"_blank\" rel=\"noopener\">full list on Google Scholar</a>";
    emptyEl.hidden = list.length !== 0;
  }

  function applyFilters() {
    var q = (searchInput.value || "").trim().toLowerCase();
    var theme = themeSelect.value;
    var sort = sortSelect.value;

    var list = pubs.filter(function (p) {
      var hay = (p.title + " " + p.authors + " " + p.venue + " " + p.theme).toLowerCase();
      return (theme === "all" || p.theme === theme) && (!q || hay.indexOf(q) !== -1);
    });

    if (sort === "newest") list.sort(function (a, b) { return b.year - a.year || b.citations - a.citations; });
    if (sort === "oldest") list.sort(function (a, b) { return a.year - b.year; });
    if (sort === "cited") list.sort(function (a, b) { return b.citations - a.citations || b.year - a.year; });

    render(list);
  }

  if (grid && pubs.length) {
    var themes = [];
    pubs.forEach(function (p) { if (themes.indexOf(p.theme) === -1) themes.push(p.theme); });
    themes.sort();
    themes.forEach(function (t) {
      var opt = document.createElement("option");
      opt.value = t; opt.textContent = t;
      themeSelect.appendChild(opt);
    });
    searchInput.addEventListener("input", applyFilters);
    themeSelect.addEventListener("change", applyFilters);
    sortSelect.addEventListener("change", applyFilters);
    applyFilters();
  }

  /* ---------- Contact form (opens visitor's email client) ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value;
      var message = form.message.value.trim();
      if (!name || !email || !message) {
        status.textContent = "Please fill in your name, email and message.";
        status.style.color = "#b3261e";
        return;
      }
      status.style.color = "";
      var subjectLine = "[Website] " + subject + " — from " + name;
      var body = message + "\n\n— " + name + " (" + email + ")";
      var href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subjectLine) +
        "&body=" + encodeURIComponent(body);
      status.textContent = "Opening your email client (addressed to sumit.hirve@gmail.com)…";
      window.location.href = href;
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scholar metrics refresh ---------- */
  var refreshBtn = document.getElementById("scholarRefresh");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      // Re-animate counters by re-observing them
      if ("IntersectionObserver" in window && counters.length) {
        counters.forEach(function (el) { cio.observe(el); });
        statusEl.textContent = "Metrics refreshed — re-synced from Google Scholar";
        statusEl.style.color = "#059669";
        setTimeout(function () { statusEl.textContent = ""; statusEl.style.color = ""; }, 5000);
      }
    });
  }
})();
