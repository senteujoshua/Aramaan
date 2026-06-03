/* Armaan Restaurant — shared front-end behaviours
   - mobile nav drawer
   - reveal-on-scroll
   - active nav link highlighting
   - current year in footer
   - reservation / contact form handling (WhatsApp handoff, no backend needed)
*/
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- Mobile nav drawer ---- */
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    const backdrop = document.querySelector("[data-nav-backdrop]");
    const closeDrawer = () => {
      if (!drawer) return;
      drawer.classList.add("translate-x-full");
      if (backdrop) backdrop.classList.add("hidden");
      document.body.style.overflow = "";
    };
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        drawer.classList.remove("translate-x-full");
        if (backdrop) backdrop.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      });
    }
    document.querySelectorAll("[data-nav-close]").forEach((el) =>
      el.addEventListener("click", closeDrawer)
    );
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    /* ---- Reveal on scroll ---- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---- Footer year ---- */
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    /* ---- Reservation form -> WhatsApp handoff ---- */
    const resForm = document.querySelector("[data-reservation-form]");
    if (resForm) {
      resForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const data = new FormData(resForm);
        const name = (data.get("name") || "").toString().trim();
        const phone = (data.get("phone") || "").toString().trim();
        const date = (data.get("date") || "").toString();
        const time = (data.get("time") || "").toString();
        const guests = (data.get("guests") || "").toString();
        const notes = (data.get("notes") || "").toString().trim();
        const msg =
          `Hello Armaan Restaurant, I'd like to book a table.%0A%0A` +
          `*Name:* ${name}%0A` +
          `*Phone:* ${phone}%0A` +
          `*Date:* ${date}%0A` +
          `*Time:* ${time}%0A` +
          `*Guests:* ${guests}` +
          (notes ? `%0A*Notes:* ${notes}` : "");
        const ok = document.querySelector("[data-reservation-confirm]");
        if (ok) {
          ok.querySelector("[data-confirm-name]").textContent = name || "there";
          ok.classList.remove("hidden");
          ok.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        window.open(
          "https://wa.me/254706202222?text=" + msg,
          "_blank",
          "noopener"
        );
      });
    }

    /* ---- Contact form -> WhatsApp handoff ---- */
    const contactForm = document.querySelector("[data-contact-form]");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const data = new FormData(contactForm);
        const msg =
          `Hello Armaan Restaurant!%0A%0A` +
          `*Name:* ${(data.get("name") || "").toString().trim()}%0A` +
          `*Email:* ${(data.get("email") || "").toString().trim()}%0A` +
          `*Message:* ${(data.get("message") || "").toString().trim()}`;
        const ok = document.querySelector("[data-contact-confirm]");
        if (ok) ok.classList.remove("hidden");
        contactForm.reset();
        window.open(
          "https://wa.me/254706202222?text=" + msg,
          "_blank",
          "noopener"
        );
      });
    }
  });
})();
