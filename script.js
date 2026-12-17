document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav)
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  const box = document.querySelector(".lightbox");
  if (box) {
    const image = box.querySelector("img");
    const close = () => {
      box.classList.remove("open");
      box.setAttribute("aria-hidden", "true");
    };
    document.querySelectorAll("[data-lightbox]").forEach((button) =>
      button.addEventListener("click", () => {
        image.src = button.dataset.lightbox;
        image.alt = button.dataset.alt || "Project image";
        box.classList.add("open");
        box.setAttribute("aria-hidden", "false");
      }),
    );
    box.querySelector("button").addEventListener("click", close);
    box.addEventListener("click", (event) => {
      if (event.target === box) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }
});
