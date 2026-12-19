/* =========================================================
   Mirakeh Simms — HRM Seminar I Portfolio
   main.js — ONE script shared by every page.

   Each part checks that its elements exist on the current
   page before doing anything, so the same file works everywhere.

   Contents
     1. Full-screen menu
     2. Reflection tabs (Part 1 / Part 2)
     3. Timeline month filter
     4. Evidence register search
     5. Image viewer (click a photo to see it larger)
     6. Print buttons (appendix pages)
   ========================================================= */

(function () {
  "use strict";

  // Helpers: $ finds one element, $$ finds a list of elements.
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));


  /* ---------------------------------------------------------
     1. FULL-SCREEN MENU
     The "Menu" button opens a navy panel listing every page.
     --------------------------------------------------------- */
  const menu = $("#menu");
  const openButton = $("#menuOpen");
  const closeButton = $("#menuClose");

  if (menu && openButton && closeButton) {
    function openMenu() {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      openButton.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";   // stop the page scrolling behind
      closeButton.focus();
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      openButton.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openButton.focus();
    }

    openButton.addEventListener("click", openMenu);
    closeButton.addEventListener("click", closeMenu);

    // Escape key closes the menu.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }


  /* ---------------------------------------------------------
     2. REFLECTION TABS
     Each tab button's aria-controls names the panel it shows.
     --------------------------------------------------------- */
  $$("[data-tabs]").forEach((group) => {
    const tabs = $$("[role='tab']", group);

    function choose(chosen) {
      tabs.forEach((tab) => {
        const on = tab === chosen;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        $("#" + tab.getAttribute("aria-controls")).hidden = !on;
      });
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => choose(tab));

      // Arrow keys move between tabs.
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (event.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { event.preventDefault(); next.focus(); choose(next); }
      });
    });
  });


  /* ---------------------------------------------------------
     3. TIMELINE MONTH FILTER
     Buttons have data-month="nov"; tickets have data-month="nov".
     --------------------------------------------------------- */
  const filterButtons = $$(".filters button");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const month = button.dataset.month;

      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));

      $$(".ticket").forEach((ticket) => {
        const hide = month !== "all" && ticket.dataset.month !== month;
        ticket.classList.toggle("is-hidden", hide);
      });
    });
  });


  /* ---------------------------------------------------------
     4. EVIDENCE REGISTER SEARCH
     Hides rows that don't contain the typed words.
     --------------------------------------------------------- */
  const search = $("#registerSearch");

  if (search) {
    const rows = $$(".register li");
    const empty = $("#registerEmpty");

    search.addEventListener("input", () => {
      const words = search.value.trim().toLowerCase();
      let shown = 0;

      rows.forEach((row) => {
        const match = !words || row.textContent.toLowerCase().includes(words);
        row.classList.toggle("is-hidden", !match);
        if (match) shown++;
      });

      empty.hidden = shown > 0;
    });
  }


  /* ---------------------------------------------------------
     5. IMAGE VIEWER
     Any <img data-view data-caption="..."> opens larger.
     Works with mouse, keyboard (arrows / Escape) and swipes.
     --------------------------------------------------------- */
  const viewer = $("#viewer");

  if (viewer) {
    const pictures = $$("img[data-view]");
    const bigPicture = $("#viewerImg");
    const caption = $("#viewerCaption");
    let current = 0;
    let returnFocusTo = null;

    function show(index) {
      current = (index + pictures.length) % pictures.length;   // wrap around
      const pic = pictures[current];
      bigPicture.src = pic.currentSrc || pic.src;
      bigPicture.alt = pic.alt;
      caption.textContent = pic.dataset.caption || pic.alt;
    }

    function open(index) {
      returnFocusTo = document.activeElement;
      show(index);
      viewer.hidden = false;
      document.body.style.overflow = "hidden";
      $(".v-close", viewer).focus();
    }

    function close() {
      viewer.hidden = true;
      document.body.style.overflow = "";
      if (returnFocusTo) returnFocusTo.focus();
    }

    pictures.forEach((pic, index) => {
      pic.tabIndex = 0;
      pic.setAttribute("role", "button");
      pic.addEventListener("click", () => open(index));
      pic.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(index); }
      });
    });

    $(".v-close", viewer).addEventListener("click", close);
    $(".v-prev", viewer).addEventListener("click", () => show(current - 1));
    $(".v-next", viewer).addEventListener("click", () => show(current + 1));
    viewer.addEventListener("click", (event) => { if (event.target === viewer) close(); });

    document.addEventListener("keydown", (event) => {
      if (viewer.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") show(current + 1);
      if (event.key === "ArrowLeft") show(current - 1);
    });

    let startX = 0;
    viewer.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
    viewer.addEventListener("touchend", (event) => {
      const moved = event.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
    });
  }


  /* ---------------------------------------------------------
     6. PRINT BUTTONS
     Any button with data-print opens Print / Save as PDF.
     --------------------------------------------------------- */
  $$("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });
})();
