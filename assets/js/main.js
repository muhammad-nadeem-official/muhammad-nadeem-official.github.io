/* =========================================================
   Muhammad Nadeem — website behaviour
   Content comes from assets/js/data.js (window.CV)
   ========================================================= */
(function () {
  const CV = window.CV;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (n) => `<svg class="ico"><use href="#i-${n}"/></svg>`;
  const bub = (n, c) => `<span class="bubble ${c || ''}">${icon(n)}</span>`;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const boldMe = (a) => esc(a).replace(/Nadeem, M\./g, '<b>Nadeem, M.</b>');
  const COLORS = ['c1', 'c4', 'c5', 'c2', 'c3', 'c6'];

  /* ---------- Toast + copy ---------- */
  let tt;
  function toast(m) { const t = $('toast'); $('toastMsg').textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1900); }
  async function copyText(text, m) { try { await navigator.clipboard.writeText(text); toast(m || 'Copied'); } catch (e) { toast('Copy did not work — please select and copy'); } }

  /* ---------- Theme ---------- */
  const themeBtn = $('themeBtn');
  const paintTheme = () => { themeBtn.innerHTML = icon(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon'); };
  paintTheme();
  themeBtn.addEventListener('click', () => {
    const n = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem('mn-theme', n); } catch (e) {}
    paintTheme();
  });

  /* ---------- Mobile menu ---------- */
  const burger = $('burger'), menu = $('menu');
  burger.addEventListener('click', () => {
    const o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o); burger.innerHTML = icon(o ? 'x' : 'bars');
  });
  menu.querySelectorAll('.top .dd').forEach((dd) => dd.addEventListener('click', (e) => {
    if (window.innerWidth > 1400) return;
    e.preventDefault(); e.stopPropagation();
    dd.closest('li').classList.toggle('subopen');
  }));

  /* =========================================================
     PAGE BUILDERS
     ========================================================= */
  const pageHead = (ic, title, text, jumps) => `
    <div class="phead"><div class="deco" aria-hidden="true"><svg class="wave wtr" viewBox="0 0 600 420"><path d="M600 0H150c30 80 110 110 210 100s170 50 180 140 20 140 60 180z" fill="var(--w1)"/><path d="M600 0H300c20 60 90 85 170 75s120 70 130 170z" fill="var(--w2)"/><path d="M600 0H440c10 40 60 60 110 55s50 50 50 95z" fill="var(--w3)"/></svg><svg class="spark" style="right:38%;top:18%"><use href="#i-spark"/></svg><svg class="spark sm wh" style="right:12%;bottom:18%;animation-delay:-1.4s"><use href="#i-spark"/></svg><svg class="spark sm" style="left:2%;bottom:14%;animation-delay:-.7s"><use href="#i-spark"/></svg></div>
      <div class="wrap"><span class="bigicon">${icon(ic)}</span>
        <div><h1>${title}</h1><p>${text}</p>
          ${jumps ? `<div class="jump">${jumps.map(([id, ic2, l]) => `<button type="button" data-jump="${id}">${icon(ic2)}${l}</button>`).join('')}</div>` : ''}
        </div></div></div>`;
  const section = (id, ic, color, title, inner, extra) => `
    <div class="band" id="s-${id}"><div class="wrap">
      <div class="shead reveal"><h2>${bub(ic, color)}${title}</h2>${extra || ''}</div>${inner}</div></div>`;
  const timeline = (items, map) => `<ol class="tl reveal">${items.map((x, i) => map(x, i)).join('')}</ol>`;

  /* ---------- Home: profile buttons, interests, selected papers, highlights ---------- */
  $('profiles').innerHTML = CV.profiles.map((p, i) => `
    <a class="pbtn" style="--pc:${p.color};animation-delay:${0.25 + i * 0.1}s" href="${esc(p.url)}" target="_blank" rel="noopener">${icon(p.icon)}<span>${esc(p.name)}<small>${esc(p.sub)}</small></span></a>`).join('');
  /* tiny twinkling stars across the top of the home page */
  const starBox = $('stars');
  if (starBox && !reduce) {
    starBox.innerHTML = Array.from({ length: 46 }, (_, i) => `<i class="s${i % 5}${i % 6 === 0 ? ' x' : ''}" style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--s:${(Math.random() * 2.5 + 1.5).toFixed(1)}px;--d:${(Math.random() * 3 + 2.5).toFixed(1)}s;--dl:${(-Math.random() * 5).toFixed(1)}s"></i>`).join('');
  }
  $('riChips').innerHTML = CV.interests.map((x, i) => `
    <span class="richip ${x.color}" style="animation-delay:${0.4 + i * 0.12}s">${bub(x.icon, x.color)}${esc(x.text)}</span>`).join('');

  const cite = {
    APA: (p) => `${p.a} (${p.y}). ${p.t}. ${p.j}${p.d ? ', ' + p.d : ''}.${p.doi ? ' https://doi.org/' + p.doi : ''}`,
    IEEE: (p) => {
      const names = p.a.replace(/…/g, 'et al.').replace(/&/g, 'and');
      return `${names}, "${p.t}," ${p.j}${p.d ? ', ' + p.d : ''}, ${p.y}${p.doi ? ', doi: ' + p.doi : ''}.`;
    },
    BibTeX: (p) => `@article{nadeem${p.y}${(p.t.match(/[A-Za-z]+/) || ['paper'])[0].toLowerCase()},\n  title   = {${p.t}},\n  author  = {${p.a.replace(/,? &/g, ' and').replace(/…/g, 'others')}},\n  journal = {${p.j}},\n  year    = {${p.y}}${p.d ? `,\n  pages   = {${p.d}}` : ''}${p.doi ? `,\n  doi     = {${p.doi}}` : ''}\n}`
  };
  const ALLPUBS = CV.published;
  const linkOf = (p) => p.doi ? 'https://doi.org/' + p.doi : p.url || 'https://scholar.google.com/scholar?q=' + encodeURIComponent(p.t);
  function pubCard(p, n, opts = {}) {
    const jr = CV.journals[p.j] || {};
    const idx = ALLPUBS.indexOf(p);
    return `<article class="pub">
      <div class="num">${String(n).padStart(2, '0')}</div>
      <div>
        ${opts.badge || ''}
        <h3>${esc(p.t)}</h3>
        <div class="authors">${boldMe(p.a)}${p.y ? ` (${p.y})` : ''}</div>
        <div class="venue">${esc(p.j)}${p.d ? ', ' + esc(p.d) : ''}${p.p ? ' · ' + esc(p.p) : ''}</div>
        ${idx >= 0 ? `<div class="pbtns">
          <a class="chip" href="${esc(linkOf(p))}" target="_blank" rel="noopener">${icon(p.doi || p.url ? 'ext' : 'search')}${p.doi || p.url ? 'Resource' : 'Find on Scholar'}</a>
          <div class="drop">
            <button class="chip" type="button" data-drop aria-expanded="false">${icon('copy')}Copy citation<svg class="ico caretd"><use href="#i-down"/></svg></button>
            <div class="dmenu" role="menu">${Object.keys(cite).map((k) => `<button type="button" role="menuitem" data-cite="${idx}" data-style="${k}">${icon('quote')}${k}</button>`).join('')}</div>
          </div>
          ${jr.url ? `<a class="chip journal" href="${esc(jr.url)}" target="_blank" rel="noopener">${icon('book')}${esc(p.j)}</a>` : ''}
          ${jr.IF ? `<span class="chip if" title="2025 Journal Impact Factor (Clarivate JCR 2026)">${icon('chart')}IF <b>${esc(jr.IF)}</b></span>` : ''}
        </div>` : ''}
      </div></article>`;
  }
  $('selPubs').innerHTML = ALLPUBS.filter((p) => p.sel).map((p, i) => pubCard(p, i + 1, { badge: `<span class="badge solid">${icon('star')}Selected</span>` })).join('');

  const HL = [
    ...CV.awards.slice(0, 5).map((a) => [a.when, a.icon || 'trophy', a.title, a.org]),
    ...CV.talks.map((t) => [t.when, t.icon || 'mic', `${t.role}: ${t.title}`, t.place]),
    ...CV.awards.slice(5).map((a) => [a.when, a.icon || 'cap', a.title, a.org])
  ];
  const order = [0, 5, 1, 2, 3, 4, 6, 7, 8, 9];   // keeps the list newest first
  const hlItems = order.map((i) => HL[i]).filter(Boolean);
  const SHOWN = 6;
  $('highlights').innerHTML = hlItems.map(([d, ic, t, o], i) => `
    <li class="${i >= SHOWN ? 'hide' : ''}">${bub(ic, COLORS[i % 6])}
      <div class="card ${COLORS[i % 6]}"><span class="when">${icon('calendar')}${esc(d)}</span><strong>${esc(t)}</strong><small>${esc(o)}</small></div></li>`).join('');
  const more = $('moreBtn');
  more.querySelector('span').textContent = `Show all (${hlItems.length})`;
  more.addEventListener('click', () => {
    const o = more.classList.toggle('open');
    [...$('highlights').children].forEach((li, i) => { if (i >= SHOWN) li.classList.toggle('hide', !o); });
    more.querySelector('span').textContent = o ? 'Show less' : `Show all (${hlItems.length})`;
  });

  /* ---------- Background ---------- */
  $('v-background').innerHTML =
    pageHead('cap', 'Background', 'Education, advanced courses, certifications and technical skills.',
      [['education', 'cap', 'Education'], ['courses', 'scroll', 'Advanced courses'], ['certs', 'certificate', 'Certifications'], ['skills', 'laptop', 'Technical skills']]) +
    `<div class="band"><div class="wrap"><div class="card facts stagger">${CV.personal.map(([ic, l, v], i) => `<div class="fact">${bub(ic, COLORS[i])}<div><small>${esc(l)}</small><b>${esc(v)}</b></div></div>`).join('')}</div></div></div>` +
    section('education', 'cap', 'c1', 'Education', timeline(CV.education, (e) => `
      <li class="${e.color}">${bub(e.icon, e.color)}
        <div class="card tilt ${e.color}"><span class="when">${icon('calendar')}${esc(e.years)}</span>
          <h3>${esc(e.degree)}</h3><div class="place">${icon('building')} ${esc(e.place)}</div>
          ${e.lines.length ? `<ul class="kv">${e.lines.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('')}</ul>` : ''}
        </div></li>`)) +
    section('courses', 'scroll', 'c4', 'Advanced courses', `<div class="grid2 stagger">${CV.courses.map((c, i) => `
      <div class="card accent tilt ${['c4', 'c2'][i % 2]}">${bub(i ? 'certificate' : 'feather', ['c4', 'c2'][i % 2])}
        <h3 style="font:700 17px/1.4 Plus Jakarta Sans;margin:14px 0 4px">${esc(c.title)}</h3><div class="meta">${esc(c.place)}${c.when ? ' · ' + esc(c.when) : ''}</div>
        ${c.note ? `<span class="badge" style="margin-top:10px">${icon('star')}${esc(c.note)}</span>` : ''}</div>`).join('')}</div>`) +
    section('certs', 'certificate', 'c5', 'Certifications and training', `
      <p class="meta reveal" style="margin:-8px 0 16px">${CV.certifications.reduce((n, c) => n + c[1].length, 0)} certificates from ${CV.certifications.length} providers · credential IDs available on request. Click a provider to open its list.</p>
      <div class="stagger">${CV.certifications.map(([p, l], i) => `
        <div class="acc ${COLORS[i % 6]}"><button type="button" aria-expanded="false">${bub(CV.certIcons[i] || 'certificate', COLORS[i % 6])}${esc(p)}<span class="count">${l.length} ${l.length > 1 ? 'items' : 'item'}</span>${icon('down').replace('class="ico"', 'class="ico chev"')}</button>
          <div class="body"><div><ul class="chips">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div>`).join('')}</div>`,
      `<button class="link" type="button" data-accall>${icon('layers')}Open all</button>`) +
    section('skills', 'laptop', 'c2', 'Technical skills', `<div class="grid3 stagger">${CV.skills.map((s) => `
      <div class="card accent tilt skill ${s.color}"><h3>${bub(s.icon, s.color)}${esc(s.title)}</h3><ul class="chips">${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`);

  /* ---------- Research ---------- */
  $('v-research').innerHTML =
    pageHead('flask', 'Research', 'Making large language models reliable and safe, and protecting people in social networks with agentic AI.',
      [['interests', 'lightbulb', 'Interests'], ['rexp', 'building', 'Experience'], ['projects', 'rocket', 'Projects'], ['supervision', 'people', 'Supervision']]) +
    section('interests', 'lightbulb', 'c1', 'Research interests', `<div class="grid3 stagger">${CV.interests.map((x, i) => `
      <div class="card accent tilt ${x.color}"><div style="display:flex;align-items:center;justify-content:space-between">${bub(x.icon, x.color)}<span style="font:700 34px 'Playfair Display';color:var(--k);opacity:.35">0${i + 1}</span></div>
        <h3 style="font:700 17px/1.45 Plus Jakarta Sans;margin-top:14px">${esc(x.text)}</h3></div>`).join('')}</div>`) +
    section('rexp', 'building', 'c5', 'Research experience', timeline(CV.researchExperience, (r, i) => `
      <li class="${['c1', 'c5'][i % 2]}">${bub(r.icon || 'flask', ['c1', 'c5'][i % 2])}
        <div class="card tilt ${['c1', 'c5'][i % 2]}"><span class="when">${icon('calendar')}${esc(r.when)}</span>${r.now ? '<span class="now">Current</span>' : ''}
          <h3>${esc(r.role)}</h3><div class="place">${icon('building')} ${esc(r.place)}</div></div></li>`)) +
    section('projects', 'rocket', 'c3', 'Research projects and competitions', `<div class="grid2 stagger">${CV.projects.map((p, i) => `
      <div class="card accent tilt ${['c3', 'c4'][i]}">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px"><span class="badge">${icon(i ? 'users' : 'userTie')}${esc(p.role)}</span><span class="badge">${icon('calendar')}${esc(p.when)}</span></div>
        <h3 style="font:700 17px/1.45 Plus Jakarta Sans">${esc(p.title)}</h3><div class="meta" style="margin-top:8px">${icon('trophy')} ${esc(p.event)}</div></div>`).join('')}</div>`) +
    section('supervision', 'people', 'c6', 'Research supervision', `<p class="meta reveal" style="margin:-8px 0 16px">Undergraduate thesis projects supervised.</p><div class="grid3 stagger">${CV.supervision.map((s, i) => `
      <div class="card accent tilt ${['c6', 'c2', 'c5'][i]}">${bub(s.icon || 'userTie', ['c6', 'c2', 'c5'][i])}
        <h3 style="font:700 17px Plus Jakarta Sans;margin:12px 0 2px">${esc(s.name)}</h3><div class="meta">${esc(s.batch)}</div>
        <p style="margin:10px 0 0;font-style:italic">“${esc(s.topic)}”</p></div>`).join('')}</div>`);

  /* ---------- Publications ---------- */
  const tabs = { published: CV.published, review: CV.underReview, prep: CV.inPreparation };
  $('v-publications').innerHTML =
    pageHead('book', 'Publication', `${CV.published.length} published journal articles, ${CV.underReview.length} manuscripts under review or revision and ${CV.inPreparation.length} in preparation.`) +
    `<div class="band"><div class="wrap">
      <div class="pcount stagger">
        <div class="card c1 sel" data-tab="published" role="button" tabindex="0"><b>${CV.published.length}</b><span>${icon('scroll')} Published journal articles</span></div>
        <div class="card c4" data-tab="review" role="button" tabindex="0"><b>${CV.underReview.length}</b><span>${icon('hourglass')} Under review / revision</span></div>
        <div class="card c2" data-tab="prep" role="button" tabindex="0"><b>${CV.inPreparation.length}</b><span>${icon('feather')} In preparation</span></div>
      </div>
      <div class="ptools">
        <label class="search">${icon('search')}<input id="pq" type="search" placeholder="Search title, journal or co-author" aria-label="Search publications"></label>
        <select class="select" id="pyear" aria-label="Filter by year"><option value="">All years</option>${[...new Set(CV.published.map((p) => p.y))].map((y) => `<option>${y}</option>`).join('')}</select>
        <select class="select" id="pjour" aria-label="Filter by publisher"><option value="">All journals</option><option value="first">First-author papers</option><option value="if">Journals with impact factor shown</option></select>
      </div>
      <div class="meta" id="pinfo" style="margin-bottom:6px"></div>
      <div id="plist"></div>
      <p class="ifnote">IF = 2025 Journal Impact Factor (Clarivate JCR, released 2026). “Resource” opens the paper through its DOI; papers without a DOI open a Google Scholar search.</p>
    </div></div>`;
  let curTab = 'published';
  function renderPubs() {
    const q = $('pq').value.trim().toLowerCase(), yr = $('pyear').value, jf = $('pjour').value;
    $('pyear').disabled = $('pjour').disabled = curTab !== 'published';
    let rows = tabs[curTab].filter((p) => !q || (p.t + ' ' + p.a + ' ' + p.j).toLowerCase().includes(q));
    if (curTab === 'published') {
      if (yr) rows = rows.filter((p) => String(p.y) === yr);
      if (jf === 'first') rows = rows.filter((p) => p.a.startsWith('Nadeem, M.'));
      if (jf === 'if') rows = rows.filter((p) => (CV.journals[p.j] || {}).IF);
    }
    $('pinfo').textContent = `Showing ${rows.length} of ${tabs[curTab].length}`;
    if (!rows.length) { $('plist').innerHTML = '<div class="empty">No papers match this search.</div>'; return; }
    if (curTab === 'published') {
      const years = [...new Set(rows.map((p) => p.y))];
      let n = 0;
      $('plist').innerHTML = years.map((y) => `<div class="yr">${y}</div>` + rows.filter((p) => p.y === y).map((p) => pubCard(p, ++n, { badge: p.sel ? `<span class="badge solid">${icon('star')}Selected</span>` : '' })).join('')).join('');
    } else {
      $('plist').innerHTML = rows.map((p, i) => pubCard(p, i + 1, {
        badge: `<span class="badge ${curTab === 'review' ? 'c4' : 'c2'}">${icon(curTab === 'review' ? 'hourglass' : 'feather')}${esc(p.status || 'In preparation')}</span>`
      })).join('');
    }
  }
  function setTab(t) {
    curTab = t;
    document.querySelectorAll('.pcount .card').forEach((c) => c.classList.toggle('sel', c.dataset.tab === t));
    renderPubs();
  }
  document.querySelectorAll('.pcount .card').forEach((c) => {
    c.addEventListener('click', () => setTab(c.dataset.tab));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTab(c.dataset.tab); } });
  });
  ['pq', 'pyear', 'pjour'].forEach((id) => $(id).addEventListener('input', renderPubs));
  renderPubs();

  /* ---------- Experience ---------- */
  const maxR = Math.max(...CV.reviewerJournals.map((r) => r[1].length));
  $('v-experience').innerHTML =
    pageHead('briefcase', 'Experience', 'Teaching, internships, editorial and reviewer service, and professional memberships.',
      [['teaching', 'chalk', 'Teaching'], ['internships', 'laptop', 'Internships'], ['service', 'pen', 'Editorial and reviewer'], ['memberships', 'id', 'Memberships']]) +
    section('teaching', 'chalk', 'c1', 'Teaching experience', timeline(CV.teaching, (t, i) => `
      <li class="${COLORS[i % 6]}">${bub(t.icon || 'chalk', COLORS[i % 6])}
        <div class="card tilt ${COLORS[i % 6]}"><span class="when">${icon('calendar')}${esc(t.when)}</span>${t.now ? '<span class="now">Current</span>' : ''}
          <h3>${esc(t.role)}</h3><div class="place">${icon('building')} ${esc(t.place)}</div>${t.note ? `<p style="margin:8px 0 0">${esc(t.note)}</p>` : ''}</div></li>`)) +
    section('internships', 'laptop', 'c2', 'Internships', `<div class="grid2 stagger">${CV.internships.map((t, i) => `
      <div class="card accent tilt ${['c2', 'c5'][i]}">${bub(t.icon || 'shield', ['c2', 'c5'][i])}<h3 style="font:700 17px/1.4 Plus Jakarta Sans;margin:12px 0 4px">${esc(t.role)}</h3>
        <div class="meta">${esc(t.place)}</div><span class="when" style="margin-top:8px">${icon('calendar')}${esc(t.when)}</span></div>`).join('')}</div>`) +
    section('service', 'pen', 'c4', 'Editorial and reviewer service', `
      <div class="two" style="gap:24px">
        <div class="stagger">
          <div class="card accent c4" style="margin-bottom:20px"><h3 style="font:700 18px Plus Jakarta Sans;display:flex;gap:12px;align-items:center;margin-bottom:12px">${bub('pen', 'c4')}Editorial board member</h3>
            <ul class="chips">${CV.editorial.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>
          <div class="card accent c5"><h3 style="font:700 18px Plus Jakarta Sans;display:flex;gap:12px;align-items:center;margin-bottom:16px">${bub('chart', 'c5')}Journals reviewed, by publisher</h3>
            ${CV.reviewerJournals.map(([p, l], i) => `<div class="rbar ${['c5', 'c3', 'c6', 'c4'][i]}"><span>${esc(p)}</span><div class="trk"><div class="fill" data-w="${(l.length / maxR) * 100}"></div></div></div>`).join('')}
            <p class="meta" style="margin:10px 0 0">500+ journal and conference reviews completed.</p></div>
        </div>
        <div>
          <div class="stagger">${CV.reviewerJournals.map(([p, l], i) => `
            <div class="acc ${['c5', 'c3', 'c6', 'c4'][i]}"><button type="button" aria-expanded="false">${bub(['microchip', 'leaf', 'book2', 'globe'][i], ['c5', 'c3', 'c6', 'c4'][i])}Peer reviewer — ${esc(p)}<span class="count">${l.length}</span>${icon('down').replace('class="ico"', 'class="ico chev"')}</button>
              <div class="body"><div><ul class="chips">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div>`).join('')}
            <div class="acc c1"><button type="button" aria-expanded="false">${bub('people', 'c1')}Peer reviewer — Conferences<span class="count">${CV.reviewerConferences.length}</span>${icon('down').replace('class="ico"', 'class="ico chev"')}</button>
              <div class="body"><div><ul class="chips">${CV.reviewerConferences.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div>
          </div>
        </div>
      </div>`) +
    section('memberships', 'id', 'c6', 'Professional memberships and service', `<div class="grid3 stagger">${CV.memberships.map((m, i) => `
      <div class="card accent tilt ${COLORS[(i + 3) % 6]}">${bub(m.icon, COLORS[(i + 3) % 6])}<h3 style="font:700 17px Plus Jakarta Sans;margin:12px 0 4px">${esc(m.title)}</h3><div class="meta">${esc(m.org)}</div></div>`).join('')}</div>`);

  /* ---------- Honor and awards ---------- */
  $('v-awards').innerHTML =
    pageHead('trophy', 'Honor and Awards', 'Research awards, scholarships and invited talks.', [['awardlist', 'medal', 'Awards and honors'], ['talks', 'mic', 'Invited talks']]) +
    section('awardlist', 'medal', 'c1', 'Awards and honors', `<div class="grid3 stagger">${CV.awards.map((a) => `
      <div class="card tilt award t-${a.tier}"><span class="medal">${icon(a.icon || 'trophy')}</span>
        <span class="when">${icon('calendar')}${esc(a.when)}</span><h3>${esc(a.title)}</h3><div class="meta">${esc(a.org)}</div></div>`).join('')}</div>`) +
    section('talks', 'mic', 'c4', 'Invited talks and workshops', timeline(CV.talks, (t, i) => `
      <li class="${['c4', 'c5', 'c2'][i]}">${bub(t.icon || 'mic', ['c4', 'c5', 'c2'][i])}
        <div class="card tilt ${['c4', 'c5', 'c2'][i]}"><span class="when">${icon('calendar')}${esc(t.when)}</span>
          <h3>${esc(t.title)}</h3><div class="place">${icon('userTie')} ${esc(t.role)} · ${esc(t.place)}</div></div></li>`));

  /* ---------- Gallery ---------- */
  let gOrder = CV.gallery.map((_, i) => i);
  $('v-gallery').innerHTML =
    pageHead('gallery', 'Gallery', 'Moments from conferences, award ceremonies, talks and campus life.') +
    `<div class="band"><div class="wrap">
      <div class="gtools"><span class="meta">${icon('gallery')} ${CV.gallery.length} photos · click any photo to open it</span>
        <button class="chip" id="shuffle" type="button">${icon('shuffle')}Shuffle photos</button></div>
      <div class="masonry" id="masonry"></div></div></div>`;
  function renderGallery() {
    $('masonry').innerHTML = gOrder.map((k, i) => `<figure class="gitem" data-g="${i}"><img src="${esc(CV.gallery[k])}" alt="Gallery photo ${k + 1}" loading="lazy"><span class="zoom">${icon('expand')}</span></figure>`).join('');
    observeAll();
  }
  $('shuffle').addEventListener('click', () => { gOrder.sort(() => Math.random() - 0.5); renderGallery(); });
  let lbI = 0;
  const lb = $('lightbox');
  function openLB(i) { lbI = (i + gOrder.length) % gOrder.length; const img = $('lbImg'); img.src = CV.gallery[gOrder[lbI]]; img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; $('lbCount').textContent = `${lbI + 1} / ${gOrder.length}`; lb.classList.add('open'); }
  const closeLB = () => lb.classList.remove('open');
  $('masonry').addEventListener('click', (e) => { const f = e.target.closest('.gitem'); if (f) openLB(+f.dataset.g); });
  $('lbClose').addEventListener('click', closeLB);
  $('lbPrev').addEventListener('click', () => openLB(lbI - 1));
  $('lbNext').addEventListener('click', () => openLB(lbI + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowLeft') openLB(lbI - 1); if (e.key === 'ArrowRight') openLB(lbI + 1);
  });

  /* ---------- Contact ---------- */
  $('v-contact').innerHTML =
    pageHead('send', 'Contact', 'For postdoctoral opportunities, research collaboration or review invitations.', [['reach', 'mail', 'Reach me'], ['profiles2', 'globe', 'Profiles'], ['refs', 'handshake', 'References']]) +
    section('reach', 'mail', 'c1', 'Reach me', `<p class="lets reveal">Let's work<span>together!</span></p>
      <div class="two" style="gap:24px">
        <div class="stagger" style="display:grid;gap:14px">
          <div class="card accent c1 cbig">${bub('mail', 'c1')}<div><small>Email</small><a href="mailto:nadeem72g@gmail.com">nadeem72g@gmail.com</a></div><button class="chip" type="button" data-copy="nadeem72g@gmail.com" style="margin-left:auto">${icon('copy')}Copy</button></div>
          <div class="card accent c2 cbig">${bub('phone', 'c2')}<div><small>Phone (China)</small><span class="v">+86-18810522033</span></div><button class="chip" type="button" data-copy="+86-18810522033" style="margin-left:auto">${icon('copy')}Copy</button></div>
          <div class="card accent c6 cbig">${bub('flag', 'c6')}<div><small>Phone (Pakistan)</small><span class="v">+92-315-1530778</span></div><button class="chip" type="button" data-copy="+92-315-1530778" style="margin-left:auto">${icon('copy')}Copy</button></div>
          <div class="card accent c5 cbig">${bub('pin', 'c5')}<div><small>Address</small><span class="v">University of Science and Technology Beijing, Beijing, China</span></div></div>
        </div>
        <form class="card accent c4 form reveal" id="cform" novalidate>
          <h3 style="font:700 19px Plus Jakarta Sans;display:flex;gap:12px;align-items:center">${bub('send', 'c4')}Send a message</h3>
          <label>Your name<input id="fn" autocomplete="name" placeholder="Dr. Jane Smith"></label>
          <label>Your email<input id="fe" type="email" autocomplete="email" placeholder="jane.smith@university.edu"></label>
          <label>Message<textarea id="fm" placeholder="I would like to discuss a postdoctoral position…"></textarea></label>
          <div class="err" id="ferr" role="alert"></div>
          <input type="text" name="_honey" id="fh" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
          <button class="btn" type="submit" id="fsend">${icon('send')}<span>Send message</span></button>
          <div class="fok" id="fok" role="status"></div>
        </form>
      </div>`) +
    section('profiles2', 'globe', 'c5', 'Academic profiles', `<div class="pgrid stagger">${CV.profiles.map((p) => `
      <a class="plink" style="--pc2:${p.color === '#ffffff' ? 'var(--ink)' : p.color}" href="${esc(p.url)}" target="_blank" rel="noopener">${icon(p.icon)}<span><b>${esc(p.name)}</b><small>${esc(p.sub)}</small></span></a>`).join('')}</div>`) +
    section('refs', 'handshake', 'c6', 'References', `<div class="grid3 stagger">${CV.references.map((r, i) => `
      <div class="card accent tilt ${['c6', 'c5', 'c4'][i]}">${bub(['usergrad', 'userTie', 'landmark'][i], ['c6', 'c5', 'c4'][i])}<h3 style="font:700 17px Plus Jakarta Sans;margin:12px 0 2px">${esc(r.name)}</h3><div class="badge" style="margin:6px 0">${esc(r.title)}</div><div class="meta">${esc(r.org)}</div></div>`).join('')}</div>
      <p class="meta reveal" style="margin-top:14px">Contact details of referees are available on request.</p>`);
  /* Contact form: delivered to Gmail through FormSubmit (formsubmit.co) */
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/nadeem72g@gmail.com';
  $('cform').addEventListener('submit', async (e) => {
    e.preventDefault();
    const n = $('fn').value.trim(), m = $('fe').value.trim(), msg = $('fm').value.trim(), er = $('ferr'), ok = $('fok'), btn = $('fsend');
    ok.textContent = ''; ok.className = 'fok';
    if (!n) { er.textContent = 'Enter your name first.'; $('fn').focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { er.textContent = 'Enter a valid email address.'; $('fe').focus(); return; }
    if (msg.length < 5) { er.textContent = 'Write a short message.'; $('fm').focus(); return; }
    if ($('fh').value) return;                       // spam bot filled the hidden field
    er.textContent = '';
    btn.disabled = true; btn.classList.add('sending'); btn.querySelector('span').textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: n, email: m, message: msg, _replyto: m, _subject: `New message from your website — ${n}`, _template: 'table', _captcha: 'false' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'Send failed');
      ok.textContent = 'Thank you! Your message has been sent.'; ok.className = 'fok good';
      $('cform').reset();
    } catch (err) {
      ok.textContent = 'Sorry, the message could not be sent. Please email nadeem72g@gmail.com directly.'; ok.className = 'fok bad';
    } finally {
      btn.disabled = false; btn.classList.remove('sending'); btn.querySelector('span').textContent = 'Send message';
    }
  });
  ['fn', 'fe', 'fm'].forEach((id) => $(id).addEventListener('input', () => { $('ferr').textContent = ''; }));

  /* =========================================================
     SHARED INTERACTIONS
     ========================================================= */
  document.addEventListener('click', (e) => {
    const cp = e.target.closest('[data-copy]'); if (cp) copyText(cp.dataset.copy, 'Copied to clipboard');
    // citation dropdowns
    const opener = e.target.closest('[data-drop]'), item = e.target.closest('[data-cite]');
    document.querySelectorAll('.drop.open').forEach((d) => { if (!opener || d !== opener.parentElement) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', 'false'); } });
    if (opener) { const o = opener.parentElement.classList.toggle('open'); opener.setAttribute('aria-expanded', o); }
    if (item) copyText(cite[item.dataset.style](ALLPUBS[item.dataset.cite]), item.dataset.style + ' citation copied');
    // accordions
    const ab = e.target.closest('.acc>button');
    if (ab) { const a = ab.parentElement, o = a.classList.toggle('open'); ab.setAttribute('aria-expanded', o); }
    const all = e.target.closest('[data-accall]');
    if (all) {
      const accs = all.closest('.band').querySelectorAll('.acc'), open = ![...accs].every((a) => a.classList.contains('open'));
      accs.forEach((a) => { a.classList.toggle('open', open); a.firstElementChild.setAttribute('aria-expanded', open); });
      all.lastChild.textContent = open ? 'Close all' : 'Open all';
    }
    // jump buttons inside page headers
    const j = e.target.closest('[data-jump]'); if (j) scrollToSub(j.dataset.jump);
  });

  /* 3D tilt on cards */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const c = e.target.closest('.tilt');
      document.querySelectorAll('.tilt.tilting').forEach((x) => { if (x !== c) { x.style.transform = ''; x.classList.remove('tilting'); } });
      const glow = e.target.closest('.card, .pub');
      if (glow) { const g = glow.getBoundingClientRect(); glow.style.setProperty('--x', (e.clientX - g.left) + 'px'); glow.style.setProperty('--y', (e.clientY - g.top) + 'px'); }
      const hero = e.target.closest('.hero');
      if (hero) { const h = hero.getBoundingClientRect(); hero.style.setProperty('--mx', (e.clientX - h.left) + 'px'); hero.style.setProperty('--my', (e.clientY - h.top) + 'px'); }
      if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.classList.add('tilting');
      c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
    });
  }

  /* Scroll reveal, staggered children, timelines, counters, bars */
  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now(), D = 1600;
    const tick = (t) => { const p = Math.min(1, (t - t0) / D); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    if (el.classList.contains('stagger')) [...el.children].forEach((c, i) => { c.style.transitionDelay = (i * 0.08) + 's'; });
    el.classList.add('seen');
    el.querySelectorAll('[data-count]').forEach(countUp);
    el.querySelectorAll('.fill[data-w]').forEach((f) => { f.style.width = f.dataset.w + '%'; });
    io.unobserve(el);
  }), { threshold: 0.12 });
  function observeAll() {
    document.querySelectorAll('.view.on .reveal:not(.seen), .view.on .stagger:not(.seen), .view.on .tl:not(.seen), .view.on .gitem:not(.seen), footer:not(.seen)').forEach((el) => io.observe(el));
  }

  /* =========================================================
     ROUTING: each menu item shows its own page
     ========================================================= */
  const VIEWS = ['home', 'background', 'research', 'publications', 'experience', 'awards', 'gallery', 'contact'];
  let pendingSub = null, pendingTab = null;
  function scrollToSub(id) {
    const el = $('s-' + id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: reduce ? 'auto' : 'smooth' });
  }
  function show() {
    const h = location.hash.slice(1), v = VIEWS.includes(h) ? h : 'home';
    document.querySelectorAll('.view').forEach((s) => s.classList.toggle('on', s.id === 'v-' + v));
    document.querySelectorAll('.menu .top').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + v));
    document.title = v === 'home' ? 'Muhammad Nadeem — Ph.D. Researcher, USTB' : (document.querySelector(`.menu .top[href="#${v}"]`)?.textContent.trim() || '') + ' · Muhammad Nadeem';
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.innerHTML = icon('bars');
    if (v === 'gallery' && !$('masonry').children.length) renderGallery();
    if (pendingTab && v === 'publications') { setTab(pendingTab); pendingTab = null; }
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      observeAll();
      if (pendingSub) { const s = pendingSub; pendingSub = null; setTimeout(() => scrollToSub(s), 120); }
    });
  }
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-sub], a[data-tab]');
    if (!a) return;
    pendingSub = a.dataset.sub || null; pendingTab = a.dataset.tab || null;
    if (location.hash === a.getAttribute('href')) { e.preventDefault(); show(); }
  });
  window.addEventListener('hashchange', show);

  /* =========================================================
     HOME: name animation, typing, slideshow, background
     ========================================================= */
  const nm = document.querySelector('.name .bold');
  if (nm && !reduce) {
    const word = nm.textContent; nm.textContent = '';
    [...word].forEach((ch, i) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.animationDelay = (0.07 * i) + 's'; nm.appendChild(s); });
  }

  const about = $('aboutText'), skip = $('skipType');
  if (about) {
    const full = about.textContent.trim(); about.setAttribute('aria-label', full);
    if (reduce) skip.remove();
    else {
      let k = 0, tm;
      about.innerHTML = '<span id="typed"></span><span class="caret"></span>';
      const typed = $('typed');
      const step = () => { k += 2; typed.textContent = full.slice(0, k); if (k < full.length) tm = setTimeout(step, 14); else skip.remove(); };
      setTimeout(step, 900);
      skip.addEventListener('click', () => { clearTimeout(tm); typed.textContent = full; skip.remove(); });
    }
  }

  /* Slideshow: random order, random entrance, photo moves inside the fixed frame */
  (function slideshow() {
    const slider = $('slider'), photos = [...CV.photos].sort(() => Math.random() - 0.5);
    const FX = ['fx-fade', 'fx-slide', 'fx-rise', 'fx-circle', 'fx-zoom'], MV = ['mv-in', 'mv-out', 'mv-left', 'mv-right'];
    const pick = (a, not) => { let x; do { x = a[Math.floor(Math.random() * a.length)]; } while (a.length > 1 && x === not); return x; };
    slider.insertAdjacentHTML('afterbegin', photos.map((p, i) => `<figure class="slide"><img src="${esc(p)}" alt="Muhammad Nadeem, photo ${i + 1}"${i ? ' loading="lazy"' : ''}></figure>`).join(''));
    const slides = [...slider.querySelectorAll('.slide')], dots = $('dots'), bar = $('bar'), play = $('play');
    dots.innerHTML = slides.map((_, i) => `<button type="button" role="tab" aria-label="Photo ${i + 1}"></button>`).join('');
    const db = [...dots.children], DUR = 5500;
    let cur = -1, timer, playing = !reduce, hover = false, lastFx = '', lastMv = '';
    function go(n) {
      n = (n + slides.length) % slides.length;
      if (cur >= 0 && n !== cur) {
        const old = slides[cur]; old.className = 'slide leaving';
        setTimeout(() => { if (!old.classList.contains('on')) old.className = 'slide'; }, 1300);
      }
      cur = n; lastFx = pick(FX, lastFx); lastMv = pick(MV, lastMv);
      slides[cur].className = `slide on ${reduce ? '' : lastFx + ' ' + lastMv}`;
      db.forEach((d, i) => { d.classList.toggle('on', i === cur); d.setAttribute('aria-selected', i === cur); });
      restart();
    }
    function restart() {
      clearTimeout(timer); bar.classList.remove('run'); void bar.offsetWidth;
      if (playing && !hover) { bar.style.setProperty('--dur', DUR + 'ms'); bar.classList.add('run'); timer = setTimeout(() => go(cur + 1), DUR); }
    }
    function setPlay(p) { playing = p; play.innerHTML = icon(p ? 'pause' : 'play'); play.setAttribute('aria-label', p ? 'Pause slideshow' : 'Play slideshow'); restart(); }
    $('prev').addEventListener('click', () => go(cur - 1));
    $('next').addEventListener('click', () => go(cur + 1));
    play.addEventListener('click', () => setPlay(!playing));
    db.forEach((d, i) => d.addEventListener('click', () => go(i)));
    slider.addEventListener('mouseenter', () => { hover = true; restart(); });
    slider.addEventListener('mouseleave', () => { hover = false; restart(); });
    slider.tabIndex = 0;
    slider.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });
    let x0 = null;
    slider.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    slider.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); });
    play.innerHTML = icon(playing ? 'pause' : 'play');
    go(0);
  })();

  /* Moving network of coloured points behind the hero */
  document.querySelectorAll('.sky').forEach((sky) => {
    const ctx = sky.getContext('2d'); let W = 0, H = 0, pts = [];
    const DPR = Math.min(2, window.devicePixelRatio || 1), cols = ['240,205,107', '167,139,250', '96,165,250', '45,212,191'];
    function size() {
      const r = sky.getBoundingClientRect(); W = r.width; H = r.height;
      sky.width = W * DPR; sky.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      pts = Array.from({ length: Math.round(Math.min(110, (W * H) / 14000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.8 + .6, c: cols[Math.floor(Math.random() * cols.length)] }));
    }
    function frame() {
      if (W && sky.offsetParent) {
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.strokeStyle = `rgba(${a.c},${(1 - d / 120) * .25})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        for (const p of pts) { ctx.fillStyle = `rgba(${p.c},.85)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); frame();
    let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(size, 200); });
    window.addEventListener('hashchange', () => setTimeout(size, 50));
  });

  /* Back-to-top button */
  const top = $('totop');
  window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  show();
})();
