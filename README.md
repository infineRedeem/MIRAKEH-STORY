# Mirakeh Simms – HRM Seminar I Portfolio Website

A plain HTML, CSS and JavaScript website with one page per section. It doesn't use frameworks and doesn't need a build step.

**Design:** a bold "Gen Z Effect" sticker-book look. The colours come from Mirakeh's own artwork: UTech navy and gold, the sky-blue HRM/AISM photo frame and the pink balloon arch. Headings use Unbounded and body text uses Instrument Sans.

## Folder layout (keep it exactly like this)

```
Mirakeh-Simms-Portfolio/
├── index.html                 Home (cover page + highlights)
├── about.html                 01 About Me
├── introduction.html          02 Portfolio Introduction
├── resume.html                03 Résumé summary
├── gen-z-effect.html          04 Seminar-wide assignment
├── reflection.html            05 Reflection on Learning (Part 1 / Part 2 tabs)
├── committee.html             06 Committee Contribution
├── timeline.html              07 Seminar Timeline (month filter)
├── artwork.html               08 Graduation Pop-Up Artwork
├── evidence.html              09 Evidence and Recognition
├── documents.html             10 Supporting Documents (search box)
├── appendix-a-resume.html     Appendix A – Full résumé (printable)
├── appendix-b-script.html     Appendix B – Skit and pledge (printable)
├── css/
│   └── styles.css             ONE stylesheet shared by every page
├── js/
│   └── main.js                ONE script shared by every page
└── assets/
    └── images/                Photos and artwork (10 .jpg files)
```

All pages use `css/styles.css` and `js/main.js`, so the folders and file names must stay exactly as they are.

## How each page is built

Every HTML page has the same three parts:

1. **Top bar and full-screen menu.** These are the same on every page. The current page's menu link has `aria-current="page"`.
2. **Main content.** This is the page's own section, marked with a comment like `<!-- ============ ABOUT ME ============ -->`.
3. **Previous/Next buttons and footer.** These are the same on every page.

If you add or rename a page, update the menu list (`<nav class="menu">`), the "Page X of 13" text and the Previous/Next links on **every** page.

## Common edits

- **Change colours.** Edit the variables at the top of `css/styles.css` (`--navy`, `--gold`, `--pink`, `--sky`).
- **Highlight a phrase in yellow.** Wrap it in `<span class="hl">…</span>`.
- **Mark a timeline date as yours.** Add `ticket--mine` to its `class`. It then turns pink and gets a "My contribution" tag.
- **Change text.** Open the page and edit the text between the tags.
- **Swap a photo.** Replace the file in `assets/images/` and keep the same name.
- **Add a timeline date.** Copy one `<li class="ticket">` in `timeline.html`. Set `data-month` to `sep`, `oct`, `nov` or `dec`.
- **Add an evidence row.** Copy one `<li>` inside `<ul class="register">` in `documents.html`.

## View it / put it online

- **View it:** double-click `index.html`.
- **Put it online for free:** drag the whole folder into app.netlify.com/drop, or upload it to GitHub Pages.
