(() => {
  const doc = document.documentElement;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MOBILE_NAV_BREAKPOINT = 1060;

  /* Sombra del header al hacer scroll */
  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Menú móvil accesible */
  if (toggle && nav) {
    const isOpen = () => nav.classList.contains("is-open");

    const setNav = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => setNav(!isOpen()));

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setNav(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (isOpen() && !event.target.closest(".header-inner")) setNav(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= MOBILE_NAV_BREAKPOINT && isOpen()) setNav(false);
    });
  }

  /* Aparición progresiva de bloques al hacer scroll */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length && "IntersectionObserver" in window && !reduceMotion.matches) {
    doc.classList.add("reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* Enlace activo en la navegación según la sección visible */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav__list a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => link.removeAttribute("aria-current"));
          const active = navLinks.find(
            (link) => link.getAttribute("href") === `#${entry.target.id}`
          );
          if (active) active.setAttribute("aria-current", "location");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }
})();
