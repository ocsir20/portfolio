const copyEmailCard = document.querySelector("#copyEmailCard");
const copyFeedback = document.querySelector("#copyFeedback");
const emailValue = document.querySelector("#emailValue");
const serviceTabs = document.querySelectorAll(".service-tab");
const servicePanelTitle = document.querySelector("#servicePanelTitle");
const servicePanelDescription = document.querySelector("#servicePanelDescription");
const servicePanelProject = document.querySelector("#servicePanelProject");
const servicePanelProjectTitle = document.querySelector("#servicePanelProjectTitle");
const servicePanelProjectDesc = document.querySelector("#servicePanelProjectDesc");
const servicePanelThumb = document.querySelector("#servicePanelThumb");

const serviceProjectMap = {
  "ai-design": {
    title: "The AI Workflow That Saves Me Hours Every Week",
    desc: "From Condens insights to Figma Make, ChatGPT, Figma MCP, and Cursor. An iterative loop for product design.",
    thumbClass: "thumb-ai-workflow",
    href: "blogs/ai-workflow-saves-hours.html",
  },
  "ui-ai": {
    title: "AI-powered Design System for Nabogo ApS",
    desc: "Tokens, components, and Storybook documentation for a consistent product surface across teams.",
    thumbClass: "thumb-nabogo-designsystem",
    href: "nbg-designsystem.html",
  },
  "ux-metrics": {
    title: "Designing Onboardings that convert - Nabogo ApS",
    desc: "Improving onboarding for Nabogo's app and raising the activation rate by 10%.",
    thumbClass: "thumb-nabogo-onboarding",
    href: "nbg-onboarding.html",
  },
  pm: {
    title: "University Intranet Re-design based on UX Insights",
    desc: "Research-led intranet redesign for a large university. Clearer structure, navigation, and interfaces shaped by staff and student needs.",
    thumbClass: "thumb-sdu",
    href: "sdu-intranet-project.html",
  },
  branding: {
    title: "Designing a Website and Webshop for EdTech Startup Rotoy ApS",
    desc: "Marketing site and webshop experience for an EdTech startup. Clear storytelling, product discovery, and a purchase flow parents can trust.",
    thumbClass: "thumb-rotoy",
    href: "rotoy-project.html",
  },
};

if (copyEmailCard && copyFeedback && emailValue) {
  const emailText = emailValue.textContent.trim();

  const writeClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helperInput = document.createElement("textarea");
    helperInput.value = text;
    helperInput.setAttribute("readonly", "");
    helperInput.style.position = "absolute";
    helperInput.style.left = "-9999px";
    document.body.appendChild(helperInput);
    helperInput.select();
    document.execCommand("copy");
    helperInput.remove();
  };

  copyEmailCard.addEventListener("click", async () => {
    try {
      await writeClipboard(emailText);
      copyFeedback.textContent = window.portfolioI18n
        ? window.portfolioI18n.t("copy.ok")
        : "Email copied to clipboard.";
    } catch (error) {
      copyFeedback.textContent = window.portfolioI18n
        ? window.portfolioI18n.t("copy.fail")
        : "Could not copy email. Please copy it manually.";
    }
  });
}

if (
  serviceTabs.length &&
  servicePanelTitle &&
  servicePanelDescription &&
  servicePanelProject &&
  servicePanelProjectTitle &&
  servicePanelProjectDesc &&
  servicePanelThumb
) {
  const thumbClasses = Object.values(serviceProjectMap).map((project) => project.thumbClass);

  const servicePanel = document.querySelector("#servicePanel");
  const servicePanelContent = document.querySelector("#servicePanelContent");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const usePanelFade = document.body.classList.contains("page-home") && servicePanelContent && !reduceMotion;

  const updateServicePanel = (tab) => {
    const title = tab.dataset.title || "Service";
    const description = tab.dataset.description || "";
    const serviceId = tab.dataset.serviceId || "";
    const project = serviceProjectMap[serviceId];

    servicePanelTitle.textContent = title;
    servicePanelDescription.textContent = description;
    if (servicePanel && serviceId) {
      servicePanel.setAttribute("data-service-id", serviceId);
    }

    if (project) {
      servicePanelProjectTitle.textContent = project.title;
      servicePanelProjectDesc.textContent = project.desc;
      servicePanelThumb.classList.remove(...thumbClasses);
      servicePanelThumb.classList.add(project.thumbClass);
      servicePanelProject.href = window.portfolioI18n
        ? window.portfolioI18n.localizeHref(project.href || "work.html")
        : project.href || "work.html";
    }
  };

  const applyServiceTab = (tab) => {
    serviceTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    if (!usePanelFade) {
      updateServicePanel(tab);
      return;
    }

    servicePanelContent.classList.add("is-switching");
    window.setTimeout(() => {
      updateServicePanel(tab);
      servicePanelContent.classList.remove("is-switching");
    }, 160);
  };

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyServiceTab(tab));
  });

  const initial = document.querySelector(".service-tab.active");
  if (initial) {
    applyServiceTab(initial);
  }
}

document.querySelectorAll("[data-folder-shuffle]").forEach((root) => {
  const folders = [...root.querySelectorAll("[data-folder]")];
  if (folders.length < 2) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const layout = () => {
    folders.forEach((folder, i) => {
      folder.dataset.order = String(i);
      folder.classList.toggle("is-front", i === 0);
    });
  };

  const bringToFront = (folder) => {
    const index = folders.indexOf(folder);
    if (index <= 0) return;
    folders.splice(index, 1);
    folders.unshift(folder);
    layout();
  };

  folders.forEach((folder) => {
    const tab = folder.querySelector(".project-folder__tab");
    const sheet = folder.querySelector(".project-folder__sheet");

    if (tab) {
      tab.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        bringToFront(folder);
      });
    }

    if (sheet) {
      sheet.addEventListener("click", (event) => {
        if (folder.dataset.order === "0") return;
        event.preventDefault();
        bringToFront(folder);
      });
    }
  });

  if (!reduceMotion) {
    const stage = root.querySelector(".folder-shuffle__stage");
    if (stage) {
      let startX = 0;
      stage.addEventListener("touchstart", (event) => {
        startX = event.changedTouches[0].clientX;
      }, { passive: true });
      stage.addEventListener("touchend", (event) => {
        const dx = event.changedTouches[0].clientX - startX;
        if (Math.abs(dx) < 40) return;
        if (dx < 0) {
          const first = folders.shift();
          folders.push(first);
        } else {
          const last = folders.pop();
          folders.unshift(last);
        }
        layout();
      }, { passive: true });
    }
  }

  layout();
});

document.querySelectorAll("[data-studio-slides]").forEach((root) => {
  const slides = [...root.querySelectorAll("[data-studio-slide]")];
  const dots = [...root.querySelectorAll("[data-studio-slide-dot]")];
  if (slides.length < 2) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INTERVAL = 5200;
  let index = 0;
  let timer = null;
  let startX = 0;
  let dragging = false;

  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, n) => {
      const on = n === index;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
    });
    dots.forEach((dot, n) => {
      const on = n === index;
      dot.classList.toggle("is-active", on);
      dot.setAttribute("aria-current", on ? "true" : "false");
    });
  };

  const stop = () => {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  const start = () => {
    if (reduceMotion) return;
    stop();
    timer = window.setInterval(() => show(index + 1), INTERVAL);
  };

  dots.forEach((dot, n) => {
    dot.addEventListener("click", () => {
      show(n);
      start();
    });
  });

  const pointerX = (event) => {
    if (event.changedTouches && event.changedTouches[0]) return event.changedTouches[0].clientX;
    if (event.touches && event.touches[0]) return event.touches[0].clientX;
    return event.clientX;
  };

  root.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragging = true;
    startX = pointerX(event);
    stop();
    try {
      root.setPointerCapture(event.pointerId);
    } catch (err) {}
  });

  root.addEventListener("pointerup", (event) => {
    if (!dragging) return;
    dragging = false;
    const dx = pointerX(event) - startX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    start();
  });

  root.addEventListener("pointercancel", () => {
    dragging = false;
    start();
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
      start();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
      start();
    }
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  show(0);
  start();
});

document.querySelectorAll("[data-studio-steps]").forEach((root) => {
  const tabs = [...root.querySelectorAll("[data-studio-step]")];
  const panels = [...root.querySelectorAll("[data-studio-panel]")];
  if (!tabs.length || !panels.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const showStep = (id) => {
    tabs.forEach((tab) => {
      const on = tab.getAttribute("data-studio-step") === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((panel) => {
      const on = panel.getAttribute("data-studio-panel") === id;
      panel.hidden = !on;
      panel.classList.toggle("is-in", on && !reduceMotion);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => showStep(tab.getAttribute("data-studio-step")));
  });

  const current = tabs.find((tab) => tab.classList.contains("is-active"));
  showStep((current && current.getAttribute("data-studio-step")) || "1");
});

document.querySelectorAll("[data-testimonials-carousel]").forEach((root) => {
  const track = root.querySelector(".testimonials-carousel__track");
  const prev = root.querySelector("[data-testimonials-prev]");
  const next = root.querySelector("[data-testimonials-next]");
  const slides = track ? [...track.querySelectorAll(".testimonials-carousel__slide")] : [];
  if (!track || !prev || !next || slides.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;

  const getVisibleCount = () => {
    if (window.matchMedia("(max-width: 640px)").matches) return 1;
    if (window.matchMedia("(max-width: 1024px)").matches) return 2;
    return 3;
  };

  const viewport = root.querySelector(".testimonials-carousel__viewport");

  const layoutSlides = () => {
    if (!viewport) return { step: 0, maxIndex: 0 };
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 16;
    const visible = getVisibleCount();
    const slideWidth = (viewport.clientWidth - gap * (visible - 1)) / visible;
    slides.forEach((slide) => {
      slide.style.flexBasis = `${slideWidth}px`;
    });
    const step = slideWidth + gap;
    const maxIndex = Math.max(0, slides.length - visible);
    return { step, maxIndex };
  };

  const update = () => {
    const { step, maxIndex } = layoutSlides();
    index = Math.min(index, maxIndex);
    track.style.transform = `translateX(-${index * step}px)`;
    prev.disabled = index <= 0;
    next.disabled = index >= maxIndex;
  };

  prev.addEventListener("click", () => {
    if (index > 0) {
      index -= 1;
      update();
    }
  });

  next.addEventListener("click", () => {
    const { maxIndex } = layoutSlides();
    if (index < maxIndex) {
      index += 1;
      update();
    }
  });

  window.addEventListener("resize", () => {
    window.requestAnimationFrame(update);
  });

  if (reduceMotion) {
    track.style.transition = "none";
  }

  update();
});

document.querySelectorAll("[data-more-projects]").forEach((root) => {
  const track = root.querySelector(".more-projects__track");
  const prev = root.querySelector("[data-scroll-prev]");
  const next = root.querySelector("[data-scroll-next]");
  if (!track || !prev || !next) return;

  const step = () => Math.max(260, Math.min(420, track.clientWidth * 0.45));

  prev.addEventListener("click", () => {
    track.scrollBy({ left: -step(), behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: step(), behavior: "smooth" });
  });
});

document.querySelectorAll("[data-studio-work-carousel]").forEach((root) => {
  const track = root.querySelector(".studio-work__folders");
  const prev = root.querySelector("[data-studio-work-prev]");
  const next = root.querySelector("[data-studio-work-next]");
  if (!track || !prev || !next) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const step = () => {
    const card = track.querySelector(".project-folder");
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
    return (card ? card.getBoundingClientRect().width : 320) + gap;
  };

  const sync = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    const scrollable = max > 4;
    root.classList.toggle("is-scrollable", scrollable);
    prev.disabled = !scrollable || track.scrollLeft <= 2;
    next.disabled = !scrollable || track.scrollLeft >= max;
  };

  prev.addEventListener("click", () => {
    track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
  });

  track.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", () => {
    window.requestAnimationFrame(sync);
  });
  sync();
});

/* Studio: highlight the nav link for the section in view */
(function initStudioNavSpy() {
  if (!document.body.classList.contains("page-studio")) return;

  const nav = document.querySelector(".site-header .nav-links");
  if (!nav) return;

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const items = links
    .map((link) => {
      const id = (link.getAttribute("href") || "").replace(/^#/, "");
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section, id } : null;
    })
    .filter(Boolean);
  if (!items.length) return;

  const ordered = [...items].sort((a, b) => a.section.offsetTop - b.section.offsetTop);
  const header = document.querySelector(".site-header");

  const setActive = (id) => {
    links.forEach((link) => {
      const on = !!id && link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const update = () => {
    const offset = (header ? header.getBoundingClientRect().height : 76) + 20;
    const y = window.scrollY + offset;
    const atBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12;

    let current = null;
    if (atBottom) {
      current = ordered[ordered.length - 1].id;
    } else {
      ordered.forEach((item) => {
        if (item.section.offsetTop <= y) current = item.id;
      });
    }
    setActive(current);
  };

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = window.requestAnimationFrame(() => {
      raf = 0;
      update();
    });
  };

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const id = (link.getAttribute("href") || "").replace(/^#/, "");
      setActive(id);
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
})();

/* Studio: click a package card to select it and fill the booking form */
(function initStudioPackages() {
  if (!document.body.classList.contains("page-studio")) return;

  const cards = Array.from(document.querySelectorAll(".studio-package[data-package]"));
  const select = document.querySelector('.studio-form select[name="package"]');
  if (!cards.length) return;

  const setSelected = (value, syncSelect) => {
    if (!value) return;
    cards.forEach((card) => {
      const on = card.getAttribute("data-package") === value;
      card.classList.toggle("is-selected", on);
      card.setAttribute("aria-checked", on ? "true" : "false");
    });
    if (syncSelect !== false && select) {
      select.value = value;
    }
  };

  cards.forEach((card) => {
    const pick = () => setSelected(card.getAttribute("data-package"));
    card.addEventListener("click", pick);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pick();
      }
    });
  });

  if (select) {
    select.addEventListener("change", () => setSelected(select.value, false));
  }

  const initial = cards.find((card) => card.classList.contains("is-selected")) || cards[0];
  setSelected(initial.getAttribute("data-package"));
})();

/* Scroll reveal, hero entrance, header shadow, progress, card tilt */
(function initPageMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll("[data-reveal]");
  const header = document.querySelector(".site-header");

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.prepend(progress);

  let litRaf = 0;
  const onScrollOrResize = () => {
    if (litRaf) return;
    litRaf = window.requestAnimationFrame(() => {
      litRaf = 0;
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progress.style.transform = "scaleX(" + p + ")";
    });
  };

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  onScrollOrResize();

  const revealNow = (el, delayMs = 0) => {
    window.setTimeout(() => {
      el.classList.add("is-revealed");
    }, delayMs);
  };

  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const heroEls = document.querySelectorAll("[data-reveal-hero]");
  heroEls.forEach((el, index) => {
    el.style.setProperty("--reveal-delay", `${index * 65}ms`);
    revealNow(el, 80 + index * 65);
  });

  const staggerIndex = (el) => {
    const group = el.parentElement;
    if (!group) return 0;
    const siblings = group.querySelectorAll("[data-reveal-stagger]");
    return Math.max(0, Array.from(siblings).indexOf(el));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.hasAttribute("data-reveal-stagger")) {
          el.style.setProperty("--reveal-delay", `${staggerIndex(el) * 85}ms`);
        }
        el.classList.add("is-revealed");
        observer.unobserve(el);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -48px 0px" }
  );

  revealEls.forEach((el) => {
    if (el.hasAttribute("data-reveal-hero")) return;
    observer.observe(el);
  });

  document.querySelectorAll(".studio-why__points").forEach((group) => {
    const cards = [...group.querySelectorAll(".studio-why__card[data-reveal]")];
    if (!cards.length) return;
    cards.forEach((card) => observer.unobserve(card));
    const play = () => {
      cards.forEach((card, i) => {
        card.style.setProperty("--reveal-delay", i * 320 + "ms");
        card.classList.add("is-revealed");
      });
    };
    const groupObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          play();
          groupObs.unobserve(entry.target);
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -10% 0px" }
    );
    groupObs.observe(group);
  });

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) return;

  document.querySelectorAll("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.transform =
        "perspective(900px) rotateY(" +
        px * 7 +
        "deg) rotateX(" +
        -py * 6 +
        "deg) translateY(-6px)";
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
})();

/* Back-to-top control (all pages; icon path differs under /blogs/) */
(function initBackToTop() {
  const iconSrc = "/assets/icons/arrow-up-02.svg";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "back-to-top";
  btn.setAttribute(
    "aria-label",
    window.portfolioI18n ? window.portfolioI18n.t("top.label") : "Back to top"
  );

  const img = document.createElement("img");
  img.src = iconSrc;
  img.alt = "";
  img.width = 24;
  img.height = 24;
  img.decoding = "async";
  btn.appendChild(img);

  document.body.appendChild(btn);

  const toggleVisible = () => {
    if (window.scrollY > 320) {
      btn.classList.add("back-to-top--visible");
    } else {
      btn.classList.remove("back-to-top--visible");
    }
  };

  window.addEventListener("scroll", toggleVisible, { passive: true });
  toggleVisible();

  btn.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    btn.blur();
  });
})();

/* Home + CV stack progress bars, sticky on desktop, Instagram swipe on mobile */
(function initStackStories() {
  const isHome = document.body.classList.contains("page-home");
  const isCv = document.body.classList.contains("page-cv");
  if (!isHome && !isCv) return;

  const stack = document.querySelector(isHome ? ".home-stack" : ".cv-stack");
  if (!stack) return;

  const cardClass = isHome ? "stack-card" : "cv-card";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileMq = window.matchMedia("(max-width: 820px)");
  const navSelector = isHome ? ".stack-card__stories" : ".cv-card__stories";
  const segSelector = isHome ? ".stack-card__stories-seg" : ".cv-card__stories-seg";
  const fillSelector = isHome ? ".stack-card__stories-fill" : ".cv-card__stories-fill";

  let cards = [];
  let storyNavs = [];

  const labelFor = (card, index) => {
    const heading = card.querySelector("h1, h2");
    const i18n = window.portfolioI18n;
    const sectionWord = i18n ? i18n.t("cv.section") : "Section";
    const name = heading ? heading.textContent.trim() : `${sectionWord} ${index + 1}`;
    const go = i18n ? i18n.t("nav.goto") : "Go to";
    return `${go} ${name}`;
  };

  const wrapCardBody = (card) => {
    const bodyClass = isHome ? "stack-card__body" : "cv-card__body";
    if (card.querySelector(`:scope > .${bodyClass}`)) return;
    const body = document.createElement("div");
    body.className = bodyClass;
    const keep = card.querySelector(navSelector);
    Array.from(card.childNodes).forEach((node) => {
      if (node !== keep) body.appendChild(node);
    });
    card.appendChild(body);
  };

  const rebuildStoryBars = () => {
    cards.forEach((card) => {
      let nav = card.querySelector(navSelector);
      if (!nav) {
        nav = document.createElement("div");
        nav.className = isHome ? "stack-card__stories" : "cv-card__stories";
        nav.setAttribute("role", "navigation");
        card.insertBefore(nav, card.firstChild);
      }
      nav.setAttribute(
        "aria-label",
        window.portfolioI18n
          ? window.portfolioI18n.t(isHome ? "nav.homeSections" : "cv.sectionsNav")
          : isHome
            ? "Home sections"
            : "CV sections"
      );
      nav.innerHTML = "";
      cards.forEach((target, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = isHome ? "stack-card__stories-seg" : "cv-card__stories-seg";
        btn.setAttribute(isHome ? "data-story-index" : "data-cv-story", String(index));
        btn.setAttribute("aria-label", labelFor(target, index));
        const fill = document.createElement("span");
        fill.className = isHome ? "stack-card__stories-fill" : "cv-card__stories-fill";
        fill.style.setProperty("--fill", index === 0 ? "1" : "0");
        fill.setAttribute("aria-hidden", "true");
        btn.appendChild(fill);
        nav.appendChild(btn);
      });
    });
  };

  const collectCards = () => {
    cards = Array.from(stack.children).filter((el) => el.classList.contains(cardClass));
    const storiesOff = mobileMq.matches;
    if (!storiesOff) {
      rebuildStoryBars();
      cards.forEach(wrapCardBody);
    }
    storyNavs = cards.map((card) => card.querySelector(navSelector)).filter(Boolean);
  };

  const isStorySwipe = () => false;

  const resetCardTop = (card) => {
    if (!card) return;
    card.scrollTop = 0;
    const body = card.querySelector(".stack-card__body, .cv-card__body");
    if (body) body.scrollTop = 0;
  };

  const goTo = (index) => {
    const target = cards[Math.max(0, Math.min(cards.length - 1, index))];
    if (!target) return;
    resetCardTop(target);
    if (isStorySwipe()) {
      const extra = (stack.clientWidth - target.offsetWidth) / 2;
      stack.scrollTo({
        left: Math.max(0, target.offsetLeft - extra),
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
      return;
    }
    target.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start",
      inline: "nearest",
    });
  };

  stack.addEventListener("click", (event) => {
    const btn = event.target.closest(segSelector);
    if (!btn || !stack.contains(btn)) return;
    const nav = btn.closest(navSelector);
    if (!nav) return;
    const index = Array.from(nav.querySelectorAll(segSelector)).indexOf(btn);
    if (index < 0) return;
    event.stopPropagation();
    goTo(index);
  });

  const currentIndex = () => {
    const n = cards.length;
    let active = 0;

    if (isStorySwipe()) {
      const stackMid = stack.getBoundingClientRect().left + stack.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width / 2 - stackMid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      return best;
    }

    const stickyMode = getComputedStyle(cards[0]).position === "sticky";
    if (stickyMode) {
      for (let i = 0; i < n; i += 1) {
        const card = cards[i];
        const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
        const rect = card.getBoundingClientRect();
        if (rect.top <= stickyTop + 4) active = i;
      }
    } else {
      const header = document.querySelector(".site-header");
      const headerH = header ? header.offsetHeight : 0;
      const mid = headerH + window.innerHeight * 0.28;
      for (let i = 0; i < n; i += 1) {
        if (cards[i].getBoundingClientRect().top <= mid) active = i;
      }
      if (stack.getBoundingClientRect().bottom <= window.innerHeight - 8) active = n - 1;
    }

    return Math.max(0, Math.min(n - 1, active));
  };

  let lastFront = -1;

  const update = () => {
    const active = currentIndex();

    cards.forEach((card, i) => {
      card.classList.toggle("is-front", i === active);
      const video = card.querySelector("video");
      if (video && i !== active && !video.paused) video.pause();
    });

    if (isStorySwipe() && active !== lastFront) {
      resetCardTop(cards[active]);
      lastFront = active;
    }

    storyNavs.forEach((nav, cardIndex) => {
      const segs = nav.querySelectorAll(segSelector);
      segs.forEach((seg, i) => {
        const fill = seg.querySelector(fillSelector);
        if (fill) fill.style.setProperty("--fill", i <= active ? "1" : "0");
        seg.classList.toggle("is-complete", i <= active);
        if (i === active) seg.setAttribute("aria-current", "step");
        else seg.removeAttribute("aria-current");
        seg.tabIndex = cardIndex === active ? 0 : -1;
      });
    });

  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  stack.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerStartT = 0;
  let pointerTracking = false;

  const isInteractive = (node) =>
    Boolean(
      node.closest(
        "a, button, input, textarea, select, label, video, .cv-intro-film, [role='tab'], [data-testimonials-carousel] button, [data-balloon-play]"
      )
    );

  stack.addEventListener(
    "pointerdown",
    (event) => {
      if (!isStorySwipe()) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerTracking = true;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      pointerStartT = Date.now();
    },
    { passive: true }
  );

  stack.addEventListener("pointerup", (event) => {
    if (!pointerTracking || !isStorySwipe()) return;
    pointerTracking = false;
    const dx = event.clientX - pointerStartX;
    const dy = event.clientY - pointerStartY;
    const dt = Date.now() - pointerStartT;
    if (dt > 450) return;
    if (Math.abs(dx) > 12 || Math.abs(dy) > 12) return;
    if (isInteractive(event.target)) return;

    const active = currentIndex();
    const card = cards[active];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    if (x < rect.width * 0.3) goTo(active - 1);
    else goTo(active + 1);
  });

  stack.addEventListener("pointercancel", () => {
    pointerTracking = false;
  });

  let swipeX = 0;
  let swipeY = 0;
  let swipeAxis = "";
  let swipeActive = false;

  stack.addEventListener(
    "touchstart",
    (event) => {
      if (!isStorySwipe() || event.touches.length !== 1) return;
      swipeActive = true;
      swipeAxis = "";
      swipeX = event.touches[0].clientX;
      swipeY = event.touches[0].clientY;
    },
    { passive: true }
  );

  stack.addEventListener(
    "touchmove",
    (event) => {
      if (!swipeActive || !isStorySwipe() || event.touches.length !== 1) return;
      const dx = event.touches[0].clientX - swipeX;
      const dy = event.touches[0].clientY - swipeY;
      if (!swipeAxis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
        swipeAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
      if (swipeAxis === "x") event.preventDefault();
    },
    { passive: false }
  );

  stack.addEventListener("touchend", (event) => {
    if (!swipeActive || !isStorySwipe()) return;
    swipeActive = false;
    if (swipeAxis !== "x") {
      swipeAxis = "";
      return;
    }
    const dx = event.changedTouches[0].clientX - swipeX;
    swipeAxis = "";
    if (Math.abs(dx) < 46) return;
    const active = currentIndex();
    if (dx < 0) goTo(active + 1);
    else goTo(active - 1);
  });

  const bootStories = () => {
    collectCards();
    if (cards.length < 2) return false;
    if (!mobileMq.matches && !storyNavs.length) return false;
    stack.scrollTo({ left: 0, top: 0 });
    update();
    return true;
  };

  if (typeof mobileMq.addEventListener === "function") {
    mobileMq.addEventListener("change", () => {
      bootStories();
    });
  }

  bootStories();
  document.addEventListener("portfolio-lang", () => {
    bootStories();
  });
})();

(function initCvIntroFilm() {
  const wrap = document.querySelector(".cv-intro-film");
  const video = wrap ? wrap.querySelector("video") : null;
  const playBtn = wrap ? wrap.querySelector(".cv-intro-film__play") : null;
  if (!wrap || !video || !playBtn) return;

  const sync = () => {
    const playing = !video.paused && !video.ended;
    wrap.classList.toggle("is-playing", playing);
    video.controls = playing;
    playBtn.hidden = playing;
    playBtn.setAttribute("aria-hidden", playing ? "true" : "false");
    playBtn.tabIndex = playing ? -1 : 0;
  };

  playBtn.addEventListener("click", () => {
    const play = video.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  });

  video.addEventListener("play", sync);
  video.addEventListener("playing", sync);
  video.addEventListener("pause", sync);
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    sync();
  });
  sync();
})();

(function initFooterDogColorCycle() {
  const logos = document.querySelectorAll("img.site-footer__logo");
  if (!logos.length) return;

  logos.forEach((img) => {
    const src = img.getAttribute("src");
    if (!src) return;

    fetch(src)
      .then((response) => {
        if (!response.ok) throw new Error("logo fetch failed");
        return response.text();
      })
      .then((markup) => {
        const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
        const svg = parsed.documentElement;
        if (!svg || svg.nodeName.toLowerCase() !== "svg") return;

        const styleEl = svg.querySelector("style");
        if (styleEl) styleEl.remove();

        svg.querySelectorAll("path[fill]").forEach((path) => {
          const fill = path.getAttribute("fill");
          if (fill && fill.toLowerCase() !== "none") {
            path.classList.add("site-footer__logo-fill");
          }
        });

        svg.setAttribute("class", img.className);
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        img.replaceWith(svg);
      })
      .catch(() => {});
  });
})();

(function initBlogFilters() {
  const filters = document.querySelectorAll("[data-blog-filter]");
  const cards = document.querySelectorAll(".blog-card[data-blog-cat]");
  if (!filters.length || !cards.length) return;

  const applyFilter = (value) => {
    const all = !value || value === "all";
    filters.forEach((btn) => {
      const key = btn.getAttribute("data-blog-filter");
      const on = all ? key === "all" : key === value;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    cards.forEach((card) => {
      const cats = (card.getAttribute("data-blog-cat") || "").split(/\s+/);
      card.hidden = !all && !cats.includes(value);
    });
  };

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-blog-filter"));
    });
  });
})();

(function initContactForm() {
  const form = document.querySelector(".contact-form");
  const status = document.querySelector("#contactStatus");
  if (!form || !status) return;

  const showStatus = (kind, key) => {
    status.hidden = false;
    status.classList.remove("is-success", "is-error");
    status.classList.add(kind === "success" ? "is-success" : "is-error");
    status.setAttribute("data-i18n", key);
    const fallback =
      kind === "success"
        ? "Thank you. I will reply as soon as I can."
        : "The message could not be sent. Please try again, or email me directly.";
    status.textContent = window.portfolioI18n ? window.portfolioI18n.t(key) || fallback : fallback;
    status.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (new URLSearchParams(window.location.search).get("sent") === "1") {
    showStatus("success", "contact.thanks");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    status.hidden = true;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      let payload = null;
      try {
        payload = await response.json();
      } catch (err) {
        payload = null;
      }
      const failed =
        !response.ok ||
        (payload && (payload.success === false || payload.success === "false"));
      if (failed) throw new Error("send failed");
      form.reset();
      showStatus("success", "contact.thanks");
    } catch (err) {
      showStatus("error", "contact.error");
    } finally {
      window.clearTimeout(timeoutId);
      if (submit) submit.disabled = false;
    }
  });
})();

/* Message field: Web Speech API dictation.
   On a phone the mic tap must start recognition immediately. iOS drops the
   gesture if we blur the field first, and it often sends only interim text. */
(function initSpeechMessage() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const buttons = document.querySelectorAll("[data-speech-target]");
  if (!buttons.length || !SpeechRecognition) return;

  const langMap = { en: "en-US", fr: "fr-FR", da: "da-DK", ro: "ro-RO" };
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const mobile = ios || window.matchMedia("(pointer: coarse)").matches;

  const labelFor = (listening) => {
    const key = listening ? "contact.form.speech.stop" : "contact.form.speech.start";
    if (window.portfolioI18n) return window.portfolioI18n.t(key);
    return listening ? "Stop dictation" : "Dictate message";
  };

  buttons.forEach((btn) => {
    const field = document.getElementById(btn.getAttribute("data-speech-target"));
    if (!field) return;

    btn.hidden = false;

    let recognition = null;
    let listening = false;
    let base = "";
    let fromTouch = false;

    const setListening = (on) => {
      listening = on;
      btn.classList.toggle("is-listening", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", labelFor(on));
    };

    const writeTranscript = (event) => {
      let spoken = "";
      const results = event.results;
      if (!results) return;
      for (let i = 0; i < results.length; i += 1) {
        const alt = results[i] && results[i][0];
        const piece = alt && alt.transcript ? alt.transcript.trim() : "";
        if (!piece) continue;
        spoken = spoken ? spoken + " " + piece : piece;
      }
      if (!spoken) return;
      field.value = base ? base + " " + spoken : spoken;
    };

    const stop = () => {
      if (!recognition) {
        setListening(false);
        return;
      }
      try {
        recognition.stop();
      } catch (err) {
        setListening(false);
      }
    };

    const start = () => {
      const htmlLang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
      recognition = new SpeechRecognition();
      recognition.lang = langMap[htmlLang] || "en-US";
      recognition.continuous = !mobile;
      recognition.interimResults = true;
      base = field.value.trim();

      /* Android Chrome often stays silent until the mic permission exists.
         Ask for it in this same tap, but do not wait: iOS only allows
         recognition.start() while the tap is still the current gesture. */
      if (!ios && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then((stream) => {
            stream.getTracks().forEach((track) => track.stop());
          })
          .catch(() => {});
      }

      recognition.addEventListener("start", () => setListening(true));
      recognition.addEventListener("end", () => setListening(false));
      recognition.addEventListener("error", (event) => {
        if (event && event.error === "aborted") return;
        setListening(false);
      });
      recognition.addEventListener("result", writeTranscript);

      try {
        recognition.start();
      } catch (err) {
        setListening(false);
      }
    };

    const toggle = (event) => {
      event.preventDefault();
      if (listening) {
        stop();
        return;
      }
      start();
    };

    btn.addEventListener(
      "touchend",
      (event) => {
        fromTouch = true;
        toggle(event);
      },
      { passive: false }
    );

    btn.addEventListener("click", (event) => {
      if (fromTouch) {
        fromTouch = false;
        event.preventDefault();
        return;
      }
      toggle(event);
    });
  });
})();

(function initStudioHeroVideo() {
  const stage = document.querySelector("[data-studio-hero-video]");
  if (!stage) return;

  const layers = Array.from(stage.querySelectorAll(".studio-hero__video"));
  if (layers.length < 2) return;

  const clips = [
    "assets/studio/hero/01-desk-portrait.mp4",
    "assets/studio/hero/03-hands.mp4",
    "assets/studio/hero/04-figma.mp4",
    "assets/studio/hero/05-screen.mp4",
    "assets/studio/hero/06-desk.mp4",
  ];
  const fadeMs = 1600;
  const lead = 1.65;

  let current = layers[0];
  let incoming = layers[1];
  let index = 0;
  let swapping = false;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const armInline = (el) => {
    el.muted = true;
    el.defaultMuted = true;
    el.loop = false;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    el.setAttribute("muted", "");
    el.removeAttribute("loop");
  };
  layers.forEach(armInline);

  const kick = (el) => {
    if (!el) return Promise.resolve();
    armInline(el);
    const play = el.play();
    return play && play.catch ? play.catch(() => {}) : Promise.resolve();
  };

  const stopPlayback = () => {
    layers.forEach((layer) => {
      layer.pause();
      layer.removeAttribute("autoplay");
    });
  };

  const ready = (el) =>
    new Promise((resolve) => {
      if (el.readyState >= 3) {
        resolve();
        return;
      }
      const done = () => {
        el.removeEventListener("canplaythrough", done);
        el.removeEventListener("canplay", done);
        resolve();
      };
      el.addEventListener("canplaythrough", done, { once: true });
      el.addEventListener("canplay", done, { once: true });
    });

  const preloadNext = () => {
    const nextSrc = clips[(index + 1) % clips.length];
    if (incoming.dataset.src === nextSrc && incoming.readyState >= 2) return;
    incoming.dataset.src = nextSrc;
    incoming.src = nextSrc;
  };

  const keepGoing = () => {
    if (reduceMotion.matches || document.hidden || swapping) return;
    if (current.paused || current.ended) kick(current);
  };

  const swap = async () => {
    if (swapping) return;
    swapping = true;
    const nextIndex = (index + 1) % clips.length;
    const nextSrc = clips[nextIndex];
    if (incoming.dataset.src !== nextSrc) {
      incoming.dataset.src = nextSrc;
      incoming.src = nextSrc;
    }
    await ready(incoming);
    if (incoming.currentTime > 0.12) {
      try {
        incoming.currentTime = 0.08;
      } catch (err) {}
    }
    try {
      await incoming.play();
    } catch (err) {
      swapping = false;
      keepGoing();
      return;
    }
    incoming.classList.add("is-active");
    current.classList.remove("is-active");
    window.setTimeout(() => {
      current.pause();
      const outgoing = current;
      current = incoming;
      incoming = outgoing;
      index = nextIndex;
      swapping = false;
      preloadNext();
    }, fadeMs);
  };

  if (reduceMotion.matches) {
    stopPlayback();
    return;
  }

  kick(current);
  window.setInterval(keepGoing, 1000);
  current.addEventListener("playing", preloadNext, { once: true });

  layers.forEach((layer) => {
    layer.addEventListener("timeupdate", () => {
      if (layer !== current || swapping || !layer.duration) return;
      if (layer.duration - layer.currentTime <= lead) swap();
    });
    layer.addEventListener("ended", () => {
      if (layer !== current) return;
      if (!swapping) swap();
      keepGoing();
    });
    layer.addEventListener("pause", () => {
      if (layer === current && !swapping) keepGoing();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) keepGoing();
  });
  window.addEventListener("pageshow", keepGoing);
  window.addEventListener("focus", keepGoing);
  stage.addEventListener("pointerdown", keepGoing);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) keepGoing();
      },
      { threshold: 0.05 }
    ).observe(stage);
  }

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) stopPlayback();
    else keepGoing();
  });
})();

(function initDesignCompare() {
  document.querySelectorAll("[data-ds-compare]").forEach((root) => {
    const frame = root.querySelector(".ds-compare__frame");
    const input = root.querySelector(".ds-compare__input");
    if (!frame || !input) return;

    const apply = (value) => {
      const next = Math.min(100, Math.max(0, Number(value)));
      frame.style.setProperty("--pos", next + "%");
      input.value = String(Math.round(next));
    };

    const fromPointer = (event) => {
      const rect = frame.getBoundingClientRect();
      if (!rect.width) return;
      apply(((event.clientX - rect.left) / rect.width) * 100);
    };

    apply(input.value || 52);

    frame.addEventListener("pointerdown", (event) => {
      if (event.target === input) return;
      frame.setPointerCapture(event.pointerId);
      fromPointer(event);
    });
    frame.addEventListener("pointermove", (event) => {
      if (!frame.hasPointerCapture(event.pointerId)) return;
      fromPointer(event);
    });
    input.addEventListener("input", () => apply(input.value));
  });
})();
