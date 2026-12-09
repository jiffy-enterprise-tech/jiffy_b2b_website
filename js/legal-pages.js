document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector("[data-legal-page]");
  if (!page || !window.jiffyLegalContent) return;

  const data = window.jiffyLegalContent[page.dataset.legalPage];
  if (!data) return;

  document.title = `${data.title} — Jiffy for Business`;
  const heading = page.querySelector("[data-legal-title]");
  const list = page.querySelector("[data-legal-list]");
  heading.textContent = data.title;

  list.innerHTML = data.sections.map((section, index) => `
    <div class="faq-accordion-item" data-state="${index === 0 ? "open" : "closed"}">
      <button class="faq-accordion-trigger" type="button" aria-expanded="${index === 0}">
        <span>${section.question}</span>
        <span class="faq-accordion-icon" aria-hidden="true">
          <i data-lucide="plus" class="icon-plus"></i>
          <span class="icon-close"><i data-lucide="x"></i></span>
        </span>
      </button>
      <div class="faq-accordion-content" style="height:${index === 0 ? "auto" : "0px"}">
        <div class="faq-accordion-content__inner">${section.answer}</div>
      </div>
    </div>
  `).join("");

  if (typeof lucide !== "undefined") lucide.createIcons();

  const items = list.querySelectorAll(".faq-accordion-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-accordion-trigger");
    const content = item.querySelector(".faq-accordion-content");
    const inner = item.querySelector(".faq-accordion-content__inner");
    trigger.addEventListener("click", () => {
      const open = item.dataset.state === "open";
      items.forEach((other) => {
        other.dataset.state = "closed";
        other.querySelector(".faq-accordion-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-accordion-content").style.height = "0px";
      });
      if (!open) {
        item.dataset.state = "open";
        trigger.setAttribute("aria-expanded", "true");
        content.style.height = `${inner.scrollHeight}px`;
      }
    });
  });
});
