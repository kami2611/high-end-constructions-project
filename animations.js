document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("[data-site-nav]");
  const sections = Array.from(document.querySelectorAll("section[id], main[id]"));
  const revealTargets = [
    ...document.querySelectorAll(
      "main > div, section .container > *, section article, section img, footer > div"
    ),
  ].filter((element) => {
    if (element.closest("nav")) {
      return false;
    }

    const className = typeof element.className === "string" ? element.className : "";
    const isLargeGroupingBlock =
      element.matches("section .container > div") &&
      (className.includes("space-y-") ||
        className.includes("grid") ||
        element.querySelector("article"));

    return !isLargeGroupingBlock;
  });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-ready");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 8, 7) * 70}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));

  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sectionById = new Map(sections.map((section) => [section.id, section]));

  const setActiveNav = () => {
    const scrollY = window.scrollY;

    if (nav) {
      nav.classList.toggle("nav-scrolled", scrollY > 40);
    }

    let activeId = "";

    sections.forEach((section) => {
      const top = section.offsetTop - 180;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        activeId = section.getAttribute("data-nav-section") || section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("data-nav-link") === activeId;
      link.classList.toggle("text-white", isActive);
      link.classList.toggle("text-slate-300", !isActive);
      link.classList.toggle("border-b-2", isActive);
      link.classList.toggle("border-primary-container", isActive);
      link.classList.toggle("pb-1", isActive);
    });
  };

  setActiveNav();
  window.addEventListener("scroll", setActiveNav, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("data-nav-link");
      const target = sectionById.get(targetId) || document.getElementById(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
});