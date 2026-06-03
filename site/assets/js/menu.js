/* Armaan Restaurant — menu page renderer.
   Reads window.ARMAAN_MENU and builds: sticky category nav, search, veg filter,
   and category sections with item cards. No framework, no build step. */
(function () {
  "use strict";

  const fmt = (n) => "KES " + n.toLocaleString("en-KE");
  const IMG = "assets/img/";

  const TAG_LABEL = {
    veg: "Veg",
    spicy: "Spicy",
    signature: "Chef's Signature",
    bestseller: "Best Seller",
    chef: "Chef's Pick",
  };
  const TAG_CLASS = {
    veg: "bg-green-50 text-green-800 border border-green-200",
    spicy: "bg-red-50 text-error border border-red-200",
    signature: "bg-primary/10 text-primary border border-primary/20",
    bestseller: "bg-gold/15 text-[#8a6d00] border border-gold/30",
    chef: "bg-clay-earth/10 text-clay-earth border border-clay-earth/20",
  };

  function tagChip(t) {
    const label = TAG_LABEL[t] || t;
    const cls = TAG_CLASS[t] || "bg-ivory-base text-secondary border border-outline-variant";
    return `<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider ${cls}">${label}</span>`;
  }

  function itemCard(item) {
    const tags = (item.tags || []).map(tagChip).join(" ");
    const img = item.img
      ? `<div class="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden border border-outline-variant">
           <img src="${IMG}${item.img}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover">
         </div>`
      : "";
    const searchText = (item.name + " " + (item.desc || "") + " " + (item.tags || []).join(" ")).toLowerCase();
    const isVeg = (item.tags || []).includes("veg") ? "1" : "0";
    return `
      <article class="menu-item flex gap-4 p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/60 hover:border-primary/40 hover:shadow-md transition-all"
               data-search="${searchText.replace(/"/g, "")}" data-veg="${isVeg}">
        ${img}
        <div class="flex-1 min-w-0">
          <div class="flex items-baseline justify-between gap-3">
            <h4 class="font-serif text-lg sm:text-xl font-medium text-on-surface leading-snug">${item.name}</h4>
            <span class="font-sans font-bold text-clay-earth whitespace-nowrap">${fmt(item.price)}</span>
          </div>
          ${item.desc ? `<p class="font-sans text-sm text-secondary mt-1 leading-relaxed">${item.desc}</p>` : ""}
          ${tags ? `<div class="flex flex-wrap gap-1.5 mt-2">${tags}</div>` : ""}
        </div>
      </article>`;
  }

  function drinkRow(item) {
    const searchText = item.name.toLowerCase();
    return `<div class="menu-item flex items-baseline justify-between gap-3 py-2 border-b border-dashed border-outline-variant/60"
                 data-search="${searchText}" data-veg="0">
      <span class="font-sans text-on-surface">${item.name}</span>
      <span class="font-sans font-semibold text-clay-earth whitespace-nowrap">${fmt(item.price)}</span>
    </div>`;
  }

  function renderCategory(cat) {
    let body;
    if (cat.groups) {
      body = `<div class="grid sm:grid-cols-2 gap-x-10 gap-y-8">
        ${cat.groups
          .map(
            (g) => `<div>
              <h3 class="font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3">${g.name}</h3>
              <div>${g.items.map(drinkRow).join("")}</div>
            </div>`
          )
          .join("")}
      </div>`;
    } else {
      body = `<div class="grid md:grid-cols-2 gap-4">${cat.items.map(itemCard).join("")}</div>`;
    }
    return `
      <section id="cat-${cat.id}" class="menu-category scroll-mt-40 mb-16">
        <div class="flex items-end justify-between border-b border-outline-variant pb-3 mb-6">
          <div>
            <h2 class="font-serif text-3xl md:text-4xl font-semibold text-on-surface">${cat.name}</h2>
            ${cat.blurb ? `<p class="font-sans text-secondary mt-1">${cat.blurb}</p>` : ""}
          </div>
        </div>
        ${body}
        <p class="menu-empty hidden text-center text-secondary py-8 font-sans">No dishes match your search in this section.</p>
      </section>`;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const data = window.ARMAAN_MENU || [];
    const tabsEl = document.querySelector("[data-menu-tabs]");
    const listEl = document.querySelector("[data-menu-list]");
    if (!listEl) return;

    // Tabs
    if (tabsEl) {
      tabsEl.innerHTML = data
        .map(
          (c, i) =>
            `<a href="#cat-${c.id}" data-tab="${c.id}"
               class="menu-tab shrink-0 px-4 py-2 rounded-full border border-outline-variant text-sm font-sans font-medium text-secondary hover:border-primary hover:text-primary transition-colors ${
                 i === 0 ? "active" : ""
               }">${c.name}</a>`
        )
        .join("");
    }

    // Sections
    listEl.innerHTML = data.map(renderCategory).join("");

    // Search + veg filter
    const search = document.querySelector("[data-menu-search]");
    const vegToggle = document.querySelector("[data-veg-only]");

    function applyFilters() {
      const q = (search ? search.value : "").trim().toLowerCase();
      const vegOnly = vegToggle ? vegToggle.checked : false;
      document.querySelectorAll(".menu-category").forEach((sec) => {
        let visible = 0;
        sec.querySelectorAll(".menu-item").forEach((item) => {
          const matchQ = !q || item.dataset.search.includes(q);
          const matchVeg = !vegOnly || item.dataset.veg === "1";
          const show = matchQ && matchVeg;
          item.classList.toggle("hidden", !show);
          if (show) visible++;
        });
        const empty = sec.querySelector(".menu-empty");
        if (empty) empty.classList.toggle("hidden", visible !== 0);
      });
    }
    if (search) search.addEventListener("input", applyFilters);
    if (vegToggle) vegToggle.addEventListener("change", applyFilters);

    // Scroll-spy for active tab
    const tabLinks = Array.from(document.querySelectorAll(".menu-tab"));
    const sections = data.map((c) => document.getElementById("cat-" + c.id));
    if ("IntersectionObserver" in window && tabLinks.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id.replace("cat-", "");
              tabLinks.forEach((t) => t.classList.toggle("active", t.dataset.tab === id));
              const activeTab = tabLinks.find((t) => t.dataset.tab === id);
              if (activeTab && tabsEl)
                activeTab.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
            }
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      sections.forEach((s) => s && spy.observe(s));
    }
  });
})();
