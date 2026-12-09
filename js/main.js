(function () {
  "use strict";

  const header = document.querySelector(".header");
  const menuBtn = document.querySelector(".header__menu-btn");
  const mobileNav = document.querySelector(".header__mobile-nav");

  function setMenuOpen(open) {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      setMenuOpen(!mobileNav?.classList.contains("is-open"));
    });
  }

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  function onScroll() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const faqItems = document.querySelectorAll("#faqs .faq-accordion-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-accordion-trigger");
    const content = item.querySelector(".faq-accordion-content");
    const inner = item.querySelector(".faq-accordion-content__inner");
    if (!trigger || !content || !inner) return;

    function setOpen(open) {
      item.setAttribute("data-state", open ? "open" : "closed");
      trigger.setAttribute("aria-expanded", String(open));

      if (open) {
        content.style.height = inner.scrollHeight + "px";
      } else {
        content.style.height = "0px";
      }
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-state") === "open";

      faqItems.forEach((other) => {
        if (other !== item) {
          const otherTrigger = other.querySelector(".faq-accordion-trigger");
          const otherContent = other.querySelector(".faq-accordion-content");
          other.setAttribute("data-state", "closed");
          otherTrigger?.setAttribute("aria-expanded", "false");
          if (otherContent) otherContent.style.height = "0px";
        }
      });

      setOpen(!isOpen);
    });

    window.addEventListener("resize", () => {
      if (item.getAttribute("data-state") === "open") {
        content.style.height = inner.scrollHeight + "px";
      }
    });
  });

  const firstFaq = faqItems[0];
  if (firstFaq) {
    const trigger = firstFaq.querySelector(".faq-accordion-trigger");
    trigger?.click();
  }

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  document.querySelectorAll(".logistics-card").forEach((card) => {
    const iconColor = getComputedStyle(card).getPropertyValue("--card-bg").trim();
    if (!iconColor) return;
    card.querySelectorAll(".logistics-card__icon svg").forEach((svg) => {
      svg.style.stroke = iconColor;
      svg.querySelectorAll("[stroke]").forEach((node) => {
        node.setAttribute("stroke", iconColor);
      });
    });
  });
})();
