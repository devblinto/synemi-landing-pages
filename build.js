// Generates the three outreach landing pages from one template.
// Run: node build.js
// Copy is taken verbatim from the "Outreach Assets Outline" doc. Edit it here, then rebuild.

const fs = require('fs');
const path = require('path');

// Who each page speaks to. Used in the hero headline and in "Why ___ Choose Synemi" above the
// three points. "Insurance Pros" is our wording and still needs Courtney's approval.
const AUDIENCE = { attorneys: 'Attorneys', insurance: 'Insurance Pros', builders: 'Builders' };

// Hero headline: Courtney's Figma comment (Dec 2026) for Attorneys, same pattern on the other two.
const hero = (slug) => ({ highlight: 'HOA Management', rest: 'Designed for', callout: AUDIENCE[slug] });
const headlineText = (h) => `${h.highlight} ${h.rest} ${h.callout}`;

const INTRO =
  'Synemi is the first modern HOA management software platform that replaces the traditional management company with the clarity, transparency and flexibility that make it easy to run communities better.';

// Brand name in green, plus the pen circle from synemi.com around "replaces" (where the Figma pin points).
const introHtml = () =>
  esc(INTRO)
    .replace(/^Synemi/, '<span class="statement__brand">Synemi</span>')
    .replace(
      'replaces',
      '<span class="pen-circle">replaces<img class="pen-circle__mark" src="../assets/pen-circle.svg" alt="" aria-hidden="true"></span>'
    );

const PAGES = {
  attorneys: [
    {
      lead: 'The board governs.',
      body: 'Your clients make their own decisions under their governing documents, without a management company dictating what they can and can\u2019t do.',
    },
    {
      lead: 'The board chooses its manager.',
      body: 'Associations select their own onsite or portfolio manager on Synemi instead of accepting whoever a management company assigns.',
    },
    {
      lead: 'Association money stays with the association.',
      body: 'With no management fees, ancillary fees, or vendor kickbacks to a management company, boards can lower dues or fund other priorities. Bank credits and relationships also return to their control.',
    },
  ],
  insurance: [
    {
      lead: 'Direct access to the decision-maker.',
      body: 'The board runs the association, so coverage and risk decisions rest with the insured, not a management company.',
    },
    {
      lead: 'A manager chosen for fit.',
      body: 'Boards select the onsite or portfolio manager who suits their property and its needs, rather than having one assigned.',
    },
    {
      lead: 'More room in the budget.',
      body: 'Eliminating management fees, salary burdens, and ancillary fees frees up money for priorities such as coverage, maintenance, and reserves, or for lower dues.',
    },
  ],
  builders: [
    {
      lead: 'Control from day one.',
      body: 'Run the association your way during development, then hand homeowners one they can run themselves, without a management company setting the rules. Developer turnovers are easy & way less painful. Everything is within Synemi & the new residential BOD\u2019s will have access on day one.',
    },
    {
      lead: 'The right manager for each community.',
      body: 'Choose an onsite or portfolio manager who fits the project instead of taking the one you\u2019re assigned.',
    },
    {
      lead: 'Lower dues, stronger sales story.',
      body: 'Without management fees, salary burdens, or ancillary fees, associations can keep dues down, which appeals to buyers. Bank credits and relationships stay with the association too.',
    },
  ],
};

// Logo loads from synemi.com until local brand files are supplied.
const LOGO_WHITE = 'https://synemi.com/images/hero/logo-white.png';

// The Synemi "S" mark, used as a background watermark as on synemi.com.
const S_MARK = (cls) => `<svg class="${cls}" viewBox="0 0 620 809" fill="none" aria-hidden="true">
        <path d="M20.1089 451.174L320.88 638.353L320.869 638.332L320.889 638.353L457.927 553.07L484.318 536.645V493.135L457.927 476.711L244.153 343.672L319.182 296.98L558.649 446.006V584.675L320.889 732.64L81.4578 583.636V534.443H20.1089V545.456L20 545.389V621.749L20.1089 621.816V621.823H20.1178L320.889 809L619.998 622.858L619.413 621.766L619.998 622.136V442.112V407.838H619.993L620 407.826L319.247 220.661L319.193 220.757L319.136 220.649L155.451 322.515H155.32V364.682H155.356L155.32 364.751L396.576 514.89L320.889 561.991L320.858 562.005L320.88 561.991L81.4578 412.994V412.987V274.255L319.109 126.36L558.54 275.364V324.56H619.891V313.544L619.998 313.613V237.251L619.891 237.184V237.179H619.88L319.109 50L20 236.143L20.1089 236.346V387.278V451.167" fill="currentColor"/>
      </svg>`;

// Hand-drawn arrow from synemi.com.
const ARROW = (cls) => `<svg class="${cls}" viewBox="0 0 73 107" fill="none" aria-hidden="true">
            <path d="M7.33154e-05 3.1527C1.84851 3.57389 3.58112 4.29999 5.48747 4.56874C22.2983 6.64031 34.7704 14.8462 45.1603 25.512C48.7391 29.1829 51.3924 34.0313 52.8324 38.8005C57.1533 52.3508 57.7185 66.2206 54.0661 80.1154C53.0225 84.1214 51.0546 88.043 48.3935 91.7751C48.2214 90.4659 47.9915 89.0568 47.935 87.695C47.7075 83.7622 47.5955 79.7769 47.0791 75.8493C46.8495 74.1878 45.8689 72.4892 44.8303 70.9432C44.4842 70.3437 42.9246 69.9173 42.1734 70.1327C41.4221 70.348 40.4966 71.5254 40.6694 72.0775C42.5671 81.9362 41.0559 91.9568 40.5269 101.909C40.3504 105.395 41.7934 106.883 45.6068 106.664C55.0248 106.041 63.9822 103.61 72.3055 99.5745C72.5367 99.4694 72.6528 98.9121 73.0003 97.9974C67.0537 93.2584 60.6937 98.4194 53.1253 98.2014C54.1087 96.8716 54.9762 95.8466 55.5549 94.8268C66.2044 74.094 66.0501 53.1002 58.3272 32.1408C57.2323 28.9806 55.1552 25.8884 52.8466 23.1537C44.3049 13.1615 33.3342 5.7868 19.7606 1.73938C15.3708 0.455126 10.46 0.290587 5.78047 0.0209663C3.9318 -0.147863 1.96662 0.745316 0.175185 1.18113C0.116815 1.83832 0.0584444 2.49551 7.33154e-05 3.1527Z" fill="currentColor"/>
          </svg>`;

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Dummy calendar: January 2027 (the 1st is a Friday). Weekdays are selectable.
function calendarDays() {
  const cells = [];
  const offset = 5;
  for (let i = 0; i < offset; i++) cells.push('<span class="cal__cell" aria-hidden="true"></span>');
  for (let d = 1; d <= 31; d++) {
    const weekday = (offset + d - 1) % 7;
    const open = weekday !== 0 && weekday !== 6 && d >= 4;
    cells.push(
      open
        ? `<button class="cal__cell cal__day" type="button" aria-pressed="${d === 12}">${d}</button>`
        : `<button class="cal__cell cal__day" type="button" disabled>${d}</button>`
    );
  }
  return cells.join('\n            ');
}

const TIMES = ['9:00 AM', '9:30 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM'];

// "A better standard" section: copy from synemi.com/about, chosen by Cami to replace the scrolling headline.
// Photos are stills from the licensed stock clips (the ones on synemi.com are watermarked previews).
const STANDARD = [
  { photo: 'communities', html: 'Communities should <span class="standard__accent">own all of their data</span>, decisions, and financial visibility' },
  { html: 'Managers should be able to build <span class="standard__accent">direct relationships with communities</span>, based on fit, capacity, and shared expectations.' },
  { photo: 'partners', html: 'Service partners should be <span class="standard__accent">accessible</span>, not gate kept' },
];

const page = (slug, usps) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Synemi | ${esc(headlineText(hero(slug)))}</title>
  <meta name="description" content="${esc(INTRO)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Rock+Salt&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/styles.css">
</head>
<body>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="site-header__logo" href="https://synemi.com/" aria-label="Synemi">
        <img src="${LOGO_WHITE}" alt="Synemi" width="190" height="50">
      </a>
    </div>
  </header>

  <main>
    <section class="hero">
      ${S_MARK('hero__mark')}
      <div class="wrap hero__grid">
        <h1 class="hero__headline">
          <span class="hero__line hero__highlight">${esc(hero(slug).highlight)}</span>
          <span class="hero__line">${esc(hero(slug).rest)}</span>
          <span class="hero__callout${hero(slug).callout.length > 12 ? ' hero__callout--long' : ''}">${esc(hero(slug).callout)}</span>
        </h1>

        <div class="hero__media">
          <div class="glass glass--frame">
            <!-- VIDEO: dummy clip. Swap for the real video or embed. -->
            <div class="video">
              <video class="video__clip" src="../assets/video/${slug}.mp4" poster="../assets/video/${slug}.jpg" width="1920" height="1080" autoplay muted loop playsinline aria-label="Placeholder video"></video>
              <button class="video__open" type="button" aria-label="Watch the video" aria-haspopup="dialog" data-video-open></button>
              <span class="tag video__tag">Video placeholder</span>
              <button class="video__toggle" type="button" aria-label="Pause video" data-video-toggle>
                <svg class="video__icon video__icon--pause" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>
                <svg class="video__icon video__icon--play" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="hero__cta">
          <span class="glass"><a class="btn btn--lg" href="#book">Book a call</a></span>
        </div>
      </div>
    </section>

    <section class="statement">
      <div class="statement__card">
        <p class="statement__text">${introHtml()}</p>
      </div>
    </section>

    <section class="usps" aria-labelledby="usps-title">
      <div class="wrap">
        <h2 class="usps__title" id="usps-title">Why <span class="usps__audience">${esc(AUDIENCE[slug])}</span> Choose Synemi</h2>
        <ol class="usps__list">
${usps
  .map(
    (u, i) => `          <li class="usp">
            <span class="usp__num" aria-hidden="true">${i + 1}</span>
            <h3 class="usp__lead"><span class="ribbon">${esc(u.lead)}</span></h3>
            <p class="usp__body">${esc(u.body)}</p>
          </li>`
  )
  .join('\n')}
        </ol>
      </div>
    </section>

    <section class="standard" aria-labelledby="standard-title">
      <div class="standard__panel" aria-hidden="true"></div>
      <h2 class="standard__title" id="standard-title">We all deserve a <span class="standard__callout">Better</span> standard for community management.</h2>
      <ul class="standard__cards" tabindex="0" aria-label="What we believe">
${STANDARD.map(
  (c) => `        <li class="standard__card${c.photo ? ' standard__card--photo' : ''}">
${c.photo ? `          <img class="standard__photo" src="../assets/images/${c.photo}.jpg" width="864" height="1440" alt="" loading="lazy">\n` : ''}          <p class="standard__text">${c.html}</p>
        </li>`
).join('\n')}
      </ul>
    </section>

    <section class="book" id="book">
      <div class="book__card">
        <div class="book__head">
          <h2 class="book__title">Book a <span class="book__callout">call</span></h2>
          ${ARROW('book__arrow')}
        </div>

        <!-- CALENDAR: swap this placeholder for the real scheduling embed. -->
        <div class="cal">
          <span class="tag tag--light cal__tag">Calendar placeholder</span>
          <div class="cal__dates">
            <div class="cal__month">
              <span class="cal__chev" aria-hidden="true">&lsaquo;</span>
              <span class="cal__month-name">January 2027</span>
              <span class="cal__chev" aria-hidden="true">&rsaquo;</span>
            </div>
            <div class="cal__week" aria-hidden="true">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div class="cal__grid" data-pick>
            ${calendarDays()}
            </div>
          </div>
          <div class="cal__times" data-pick>
            ${TIMES.map((t) => `<button class="cal__time" type="button" aria-pressed="false">${t}</button>`).join('\n            ')}
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Plays the hero clip larger, from the start, with sound and controls. script.js copies the source from the hero video. -->
  <dialog class="lightbox" aria-label="Video" data-lightbox>
    <div class="lightbox__frame">
      <button class="lightbox__close" type="button" aria-label="Close video" data-lightbox-close>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>
      </button>
      <video class="lightbox__video" controls playsinline preload="none"></video>
    </div>
  </dialog>

  <footer class="site-footer">
    <div class="site-footer__card">
      <a href="https://synemi.com/" aria-label="Synemi">
        <img src="${LOGO_WHITE}" alt="Synemi" width="190" height="50">
      </a>
      <a class="site-footer__link" href="https://synemi.com/">synemi.com</a>
    </div>
  </footer>

  <script src="../assets/script.js"></script>
</body>
</html>
`;

for (const [slug, usps] of Object.entries(PAGES)) {
  const dir = path.join(__dirname, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(slug, usps));
  console.log(`built ${slug}/index.html`);
}
