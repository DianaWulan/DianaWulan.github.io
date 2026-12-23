(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let currentLang = localStorage.getItem("portfolio_lang") || "en";
  let currentTheme = localStorage.getItem("portfolio_theme") || "light";
  let activeCategory = "ALL";

  const root = document.documentElement;
  const langToggle = document.getElementById("lang-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function flashClicked(el, duration = 600) {
    el.classList.add("is-clicked");
    setTimeout(() => el.classList.remove("is-clicked"), duration);
  }

  function setTheme(theme) {
    currentTheme = theme;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    const label = themeToggle.querySelector(".theme-label");
    if (label) {
      label.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function renderNav(t) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n").split(".");
      if (key[0] === "nav" && t.nav[key[1]]) {
        el.textContent = t.nav[key[1]];
      }
    });
  }

  function renderHero(t) {
    document.getElementById("hero-badge").textContent = t.hero.badge;
    document.getElementById("hero-title").textContent = t.hero.title;
    document.getElementById("hero-subtitle").textContent = t.hero.subtitle;
    document.getElementById("hero-cta-primary").textContent = t.hero.ctaPrimary;
    document.getElementById("hero-cta-secondary").textContent = t.hero.ctaSecondary;

    const profileMini = document.getElementById("profile-mini");
    if (profileMini && t.hero.profileCard) {
      profileMini.innerHTML = "";
      const avatar = createEl("div", "profile-avatar", t.hero.profileCard.initials);
      avatar.setAttribute("aria-hidden", "true");
      const meta = createEl("div", "profile-meta");
      meta.appendChild(createEl("h2", "", data.profile.name));
      meta.appendChild(createEl("p", "profile-role", t.hero.profileCard.role));
      meta.appendChild(createEl("p", "profile-status", t.hero.profileCard.status));
      profileMini.appendChild(avatar);
      profileMini.appendChild(meta);
    }

    const statsEl = document.getElementById("quick-stats");
    statsEl.innerHTML = "";
    t.hero.stats.forEach((item) => {
      const wrapper = createEl("div", "stat-item");
      wrapper.appendChild(createEl("dt", "", item.label));
      wrapper.appendChild(createEl("dd", "", item.value));
      statsEl.appendChild(wrapper);
    });
  }

  function renderAbout(t) {
    document.getElementById("about-heading").textContent = t.about.heading;
    const body = document.getElementById("about-body");
    body.innerHTML = "";
    t.about.paragraphs.forEach((p) => {
      body.appendChild(createEl("p", "", p));
    });
  }

  function renderSkills(t) {
    document.getElementById("skills-heading").textContent = t.skills.heading;
    document.getElementById("skills-lead").textContent = t.skills.lead;
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = "";

    t.skills.groups.forEach((group) => {
      const card = createEl("article", "skill-card");
      card.appendChild(createEl("h3", "", group.title));
      const ul = createEl("ul", "tag-list");
      group.items.forEach((skill) => {
        ul.appendChild(createEl("li", "tag", skill));
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  function renderProjects(t) {
    document.getElementById("projects-heading").textContent = t.projects.heading;
    document.getElementById("projects-lead").textContent = t.projects.lead;

    const categories = ["ALL", ...new Set(t.projects.items.map((p) => p.category))];
    if (!categories.includes(activeCategory)) activeCategory = "ALL";

    const filterGroup = document.getElementById("project-filters");
    filterGroup.innerHTML = "";
    categories.forEach((cat) => {
      const btn = createEl(
        "button",
        "filter-btn",
        cat === "ALL" ? t.projects.allFilter : cat
      );
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(activeCategory === cat));
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderProjects(t);
      });
      filterGroup.appendChild(btn);
    });

    const grid = document.getElementById("projects-grid");
    grid.innerHTML = "";
    const filtered =
      activeCategory === "ALL"
        ? t.projects.items
        : t.projects.items.filter((p) => p.category === activeCategory);

    filtered.forEach((proj) => {
      const card = createEl("article", "project-card");
      const top = createEl("div");

      const meta = createEl("div", "project-meta");
      meta.appendChild(createEl("span", "project-badge", proj.category));
      meta.appendChild(createEl("span", "", proj.year));
      top.appendChild(meta);

      top.appendChild(createEl("h3", "", proj.title));
      if (proj.impact) {
        top.appendChild(createEl("p", "project-impact", proj.impact));
      }
      top.appendChild(createEl("p", "", proj.description));

      const tags = createEl("ul", "tag-list");
      proj.tags.forEach((tag) => tags.appendChild(createEl("li", "tag", tag)));
      top.appendChild(tags);

      card.appendChild(top);

      if (proj.links && proj.links.length > 0) {
        const linksEl = createEl("div", "project-links");
        proj.links.forEach((lnk) => {
          const a = createEl("a", "", lnk.label);
          a.href = lnk.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          linksEl.appendChild(a);
        });
        card.appendChild(linksEl);
      }

      grid.appendChild(card);
    });
  }

  function renderExperience(t) {
    document.getElementById("experience-heading").textContent = t.experience.heading;
    const list = document.getElementById("experience-list");
    list.innerHTML = "";

    t.experience.items.forEach((item) => {
      const card = createEl("article", "timeline-item");
      const header = createEl("div", "timeline-header");
      header.appendChild(createEl("h3", "", item.role));
      header.appendChild(createEl("span", "timeline-period", item.period));
      card.appendChild(header);

      card.appendChild(createEl("p", "timeline-org", item.org));

      const ul = createEl("ul", "timeline-points");
      item.points.forEach((pt) => ul.appendChild(createEl("li", "", pt)));
      card.appendChild(ul);
      list.appendChild(card);
    });
  }

  function renderContact(t) {
    document.getElementById("contact-heading").textContent = t.contact.heading;
    document.getElementById("contact-lead").textContent = t.contact.lead;

    const actions = document.getElementById("contact-actions");
    const status = document.getElementById("copy-status");
    actions.innerHTML = "";
    status.textContent = "";

    const linkedin = createEl("a", "btn btn-primary", t.contact.linkedinLabel);
    linkedin.href = data.profile.linkedin;
    linkedin.target = "_blank";
    linkedin.rel = "noopener noreferrer";

    const github = createEl("a", "btn btn-primary", t.contact.githubLabel);
    github.href = data.profile.github;
    github.target = "_blank";
    github.rel = "noopener noreferrer";

    const copyBtn = createEl("button", "btn btn-primary", t.contact.copyEmailLabel);
    copyBtn.type = "button";
    let copyTimer = null;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.profile.email);
        status.textContent = t.contact.copiedMessage;
      } catch {
        status.textContent = data.profile.email;
      }
      copyBtn.classList.add("btn-copied");
      copyBtn.textContent = currentLang === "id" ? "Tersalin!" : "Copied!";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove("btn-copied");
        copyBtn.textContent = t.contact.copyEmailLabel;
      }, 1800);
    });

    [linkedin, github].forEach((btn) => {
      btn.addEventListener("click", () => flashClicked(btn, 900));
    });

    actions.appendChild(linkedin);
    actions.appendChild(github);
    actions.appendChild(copyBtn);

    if (data.profile.cvUrl) {
      const cvLink = createEl("a", "btn btn-primary", t.contact.downloadCvLabel);
      cvLink.href = data.profile.cvUrl;
      cvLink.setAttribute("download", "");
      cvLink.addEventListener("click", () => flashClicked(cvLink, 900));
      actions.appendChild(cvLink);
    } else {
      const cvBtn = createEl("button", "btn btn-primary", t.contact.downloadCvLabel);
      cvBtn.type = "button";
      cvBtn.addEventListener("click", () => {
        flashClicked(cvBtn, 900);
        status.textContent = t.contact.cvUnavailableMessage;
      });
      actions.appendChild(cvBtn);
    }
  }

  function renderFooter(t) {
    const year = new Date().getFullYear();
    document.getElementById("footer-text").textContent = `© ${year} ${t.footer.text}`;
    document.getElementById("back-to-top").textContent = t.footer.backToTop;
  }

  function renderAll() {
    const t = data.content[currentLang] || data.content.en;
    root.lang = currentLang;
    langToggle.textContent = currentLang === "en" ? "ID" : "EN";
    renderNav(t);
    renderHero(t);
    renderAbout(t);
    renderSkills(t);
    renderProjects(t);
    renderExperience(t);
    renderContact(t);
    renderFooter(t);
  }

  langToggle.addEventListener("click", () => {
    flashClicked(langToggle, 350);
    currentLang = currentLang === "en" ? "id" : "en";
    localStorage.setItem("portfolio_lang", currentLang);
    activeCategory = "ALL";
    renderAll();
  });

  themeToggle.addEventListener("click", () => {
    flashClicked(themeToggle, 350);
    setTheme(currentTheme === "light" ? "dark" : "light");
  });

  menuToggle.addEventListener("click", () => {
    flashClicked(menuToggle, 350);
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  document.querySelectorAll("#hero-cta-primary, #hero-cta-secondary").forEach((btn) => {
    btn.addEventListener("click", () => flashClicked(btn, 600));
  });

  const backToTopLink = document.getElementById("back-to-top");
  if (backToTopLink) {
    backToTopLink.addEventListener("click", (e) => {
      e.preventDefault();
      flashClicked(backToTopLink, 600);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  setTheme(currentTheme);
  renderAll();
})();
