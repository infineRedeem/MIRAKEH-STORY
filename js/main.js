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
     7. Evidence page: photo gallery filter
     8. Evidence page: gallery photo viewer
     9. Evidence page: video clips (one plays at a time)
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


/* =========================================================
   EVIDENCE PAGE: PHOTO GALLERY AND VIDEO CLIPS
   Kept in its own function so its names can't clash with
   the code above. It only uses elements whose class starts
   with "gx-", and gallery photos don't use data-view, so the
   image viewer in part 5 ignores them.
   ========================================================= */
(function () {
  "use strict";

  const gallery = document.querySelector(".gx-gallery");
  const clips = Array.from(document.querySelectorAll(".gx-clip video"));

  // Nothing to do on pages without the add-on.
  if (!gallery && !clips.length) return;


  /* ---------------------------------------------------------
     7. PHOTO GALLERY FILTER
     Buttons have data-gx-group="walkathon";
     photos have data-gx-group="walkathon".
     --------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll(".gx-filters button"));
  const photos = Array.from(document.querySelectorAll(".gx-photo"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.gxGroup;

      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));

      photos.forEach((photo) => {
        const hide = group !== "all" && photo.dataset.gxGroup !== group;
        photo.classList.toggle("gx-hidden", hide);
      });
    });
  });


  /* ---------------------------------------------------------
     8. GALLERY PHOTO VIEWER
     Builds its own viewer the first time it's needed, so no
     extra HTML is required. Previous / Next only move through
     the photos that the filter is currently showing.
     --------------------------------------------------------- */
  if (gallery) {
    const images = Array.from(gallery.querySelectorAll(".gx-photo img"));
    let viewer = null;
    let bigImage = null;
    let caption = null;
    let current = 0;
    let returnFocusTo = null;

    // Only the photos that are showing right now.
    const showing = () => images.filter((img) => !img.closest(".gx-photo").classList.contains("gx-hidden"));

    function buildViewer() {
      viewer = document.createElement("div");
      viewer.className = "gx-viewer";
      viewer.hidden = true;
      viewer.setAttribute("role", "dialog");
      viewer.setAttribute("aria-modal", "true");
      viewer.setAttribute("aria-label", "Gallery photo viewer");
      viewer.innerHTML =
        '<button class="gx-close" type="button">Close</button>' +
        '<button class="gx-prev" type="button">Previous</button>' +
        '<figure><img alt="" /><figcaption></figcaption></figure>' +
        '<button class="gx-next" type="button">Next</button>';
      document.body.appendChild(viewer);

      bigImage = viewer.querySelector("img");
      caption = viewer.querySelector("figcaption");

      viewer.querySelector(".gx-close").addEventListener("click", closeViewer);
      viewer.querySelector(".gx-prev").addEventListener("click", () => showPhoto(current - 1));
      viewer.querySelector(".gx-next").addEventListener("click", () => showPhoto(current + 1));

      // Clicking the dark background closes the viewer.
      viewer.addEventListener("click", (event) => { if (event.target === viewer) closeViewer(); });

      // Swipe left / right on phones.
      let startX = 0;
      viewer.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
      viewer.addEventListener("touchend", (event) => {
        const moved = event.changedTouches[0].clientX - startX;
        if (Math.abs(moved) > 50) showPhoto(current + (moved < 0 ? 1 : -1));
      });
    }

    function showPhoto(index) {
      const list = showing();
      current = (index + list.length) % list.length;   // wrap around
      const img = list[current];
      bigImage.src = img.currentSrc || img.src;
      bigImage.alt = img.alt;
      caption.textContent = img.dataset.gxCaption || img.alt;
    }

    function openViewer(img) {
      if (!viewer) buildViewer();
      returnFocusTo = document.activeElement;
      showPhoto(showing().indexOf(img));
      viewer.hidden = false;
      document.body.style.overflow = "hidden";
      viewer.querySelector(".gx-close").focus();
    }

    function closeViewer() {
      viewer.hidden = true;
      document.body.style.overflow = "";
      if (returnFocusTo) returnFocusTo.focus();
    }

    // Make each gallery photo clickable and keyboard-friendly.
    images.forEach((img) => {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.addEventListener("click", () => openViewer(img));
      img.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openViewer(img); }
      });
    });

    // Keyboard controls (only while this viewer is open).
    document.addEventListener("keydown", (event) => {
      if (!viewer || viewer.hidden) return;
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") showPhoto(current + 1);
      if (event.key === "ArrowLeft") showPhoto(current - 1);
    });
  }


  /* ---------------------------------------------------------
     9. VIDEO CLIPS
     Starting one clip pauses any other clip that is playing.
     --------------------------------------------------------- */
  clips.forEach((clip) => {
    clip.addEventListener("play", () => {
      clips.forEach((other) => { if (other !== clip) other.pause(); });
    });
  });
})();
