/* =========================================================
   Interactive terminal — guest@mangesh:~$
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const SITE = window.SITE || {};
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const term = $('#term'), body = $('#termBody'), row = $('#termRow'), input = $('#termInput');
  if (!term) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PS1 = '<span class="u">guest@mangesh</span>:<span class="p">~</span>$';
  const link = (href, text, dl) => `<a class="t-link" href="${esc(href)}"${dl ? ' download' : ' target="_blank" rel="noopener"'}>${esc(text)}</a>`;
  const sleep = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));

  function line(html, cls) {
    const d = document.createElement('div');
    d.className = 't-line ' + (cls || '');
    d.innerHTML = html;
    body.insertBefore(d, row);
    body.scrollTop = body.scrollHeight;
    return d;
  }
  async function lines(arr, gap = 35) {
    for (const l of arr) { line(l); await sleep(gap); }
  }

  /* ---------- data (mirrors the resume) ---------- */
  const PROJECTS = [
    ['ai-receptionist', 'AI front desk: LLM + speech-to-text + text-to-speech, 24/7', 'work'],
    ['automation-portal', 'Django portal + dashboards that replaced spreadsheets', 'work'],
    ['content-engine', 'n8n + OpenAI: one keyword → posts for 4 platforms', 'work'],
    ['saleshunter', 'Apify + Apollo + Selenium lead-gen and outreach', 'work'],
    ['deepfake-detector', 'Flask + OpenCV + CNN face verification across frames', 'work'],
    ['letsmeet', 'Django + LiveKit WebRTC video conferencing', 'work']
  ];
  const SKILLS = [
    ['ai / llm', 'llm integration · rag · prompt engineering · agents · vector dbs · n8n · claude', 92],
    ['python', 'django · flask · rest apis · pandas · numpy', 90],
    ['automation', 'selenium · apify · smtp · web scraping', 88],
    ['ml / cv', 'scikit-learn · opencv · cnn · nlp · model evaluation', 78],
    ['data', 'sql · dashboards · matplotlib · seaborn', 82],
    ['infra', 'linux · aws · gcp · git · mysql · mongodb', 74]
  ];
  const SECTIONS = { about: '#about', experience: '#experience', projects: '#work', skills: '#skills', education: '#education', contact: '#contact', top: '#hero', work: '#work', home: '#hero' };
  const FILES = { 'about.txt': 'whoami', 'skills.json': 'skills', 'projects/': 'projects', 'experience.log': 'experience', 'education.md': 'education', 'contact.vcf': 'contact', 'resume.pdf': 'resume' };

  const bar = pct => `<span class="t-bar" style="width:${Math.round(pct * 1.1)}px"></span> <span class="t-dim">${pct}%</span>`;
  const goTo = sel => {
    if (window.siteScrollTo) return window.siteScrollTo(sel);
    const el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  };

  /* ---------- commands ---------- */
  const CMDS = {
    help: {
      d: 'list commands',
      run: () => lines([
        '<span class="tc">available commands</span>',
        ...Object.entries(CMDS).filter(([, c]) => !c.hidden)
          .map(([k, c]) => `  <span class="t-key">${k.padEnd(12)}</span><span class="t-dim">${c.d}</span>`),
        '<span class="t-dim">tip: tab completes · ↑/↓ history · ctrl+l clears · press</span> <span class="tc">`</span> <span class="t-dim">anywhere to jump here</span>'
      ], 12)
    },
    whoami: {
      d: 'who is mangesh?',
      run: () => lines([
        '<span class="tc">mangesh yadav</span> — ai automation engineer · mumbai · open to remote',
        'llm agents, rag pipelines and python automation, measured in hours saved.'
      ])
    },
    experience: {
      d: 'where I have worked',
      run: () => lines([
        '<span class="t-ok">●</span> <span class="tc">Jolly Clamps Pvt. Ltd.</span>  <span class="t-dim">aug 2026 — present</span>',
        '  automation &amp; data analyst',
        '  → built the internal automation portal (replaced spreadsheet workflows)',
        '  → real-time analytics dashboards for stakeholders',
        '',
        '<span class="t-dim">○</span> <span class="tc">MCM BPO Pvt. Ltd.</span>  <span class="t-dim">sept 2025 — aug 2026</span>',
        '  ai automation engineer &amp; python developer',
        '  → shipped an AI Receptionist (llm + stt + tts)',
        '  → python automation: <span class="t-ok">-30%</span> manual workflow time',
        '  → ai content + bulk email engine with engagement tracking',
        '  → kept production apps healthy on linux servers'
      ])
    },
    projects: {
      d: 'things I have built',
      run: async () => {
        await lines([`<span class="t-dim">drwxr-xr-x  mangesh  ${PROJECTS.length} items  ~/projects</span>`], 0);
        await lines(PROJECTS.map(([n, d]) => `  <span class="t-key">${n.padEnd(20)}</span>${d}`), 45);
        line('<span class="t-dim">run</span> <span class="tc">open projects</span> <span class="t-dim">to see the case notes.</span>');
      }
    },
    skills: {
      d: 'my stack, with confidence bars',
      run: async () => {
        for (const [k, v, p] of SKILLS) {
          line(`<span class="tc">${k.padEnd(11)}</span>${bar(p)}`);
          line(`<span class="t-dim">           ${v}</span>`);
          await sleep(60);
        }
      }
    },
    education: {
      d: 'degree + certifications',
      run: () => lines([
        '<span class="tc">B.E. Computer Science &amp; Engineering — AI/ML</span>  <span class="t-dim">2021 — 2025</span>',
        '  Theem College of Engineering, University of Mumbai',
        '',
        '<span class="tc">certifications</span>',
        '  ✓ AWS Academy Graduate — Data Engineering',
        '  ✓ Accenture — Data Analytics &amp; Visualization Job Simulation',
        '  ✓ 100 Days of Code: Complete Python Pro Bootcamp (Udemy)'
      ])
    },
    contact: {
      d: 'how to reach me',
      run: () => lines([
        `<span class="tc">email   </span> ${link('mailto:' + SITE.email, SITE.email)}`,
        `<span class="tc">phone   </span> ${link('tel:' + (SITE.phone || '').replace(/\s/g, ''), SITE.phone)}`,
        `<span class="tc">linkedin</span> ${link(SITE.linkedin, SITE.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}`,
        `<span class="tc">github  </span> ${link(SITE.github, SITE.github.replace(/^https?:\/\/(www\.)?/, ''))}`,
        '<span class="t-dim">or run</span> <span class="tc">hire</span> <span class="t-dim">to jump to the contact form.</span>'
      ])
    },
    resume: {
      d: 'download my resume',
      run: () => {
        line(`fetching resume.pdf … <span class="t-ok">ok</span>  ${link(SITE.resume || 'resume.pdf', 'resume.pdf', true)}`);
        const a = document.createElement('a'); a.href = SITE.resume || 'resume.pdf'; a.download = 'Mangesh_Yadav_Resume.pdf';
        document.body.appendChild(a); a.click(); a.remove();
      }
    },
    neofetch: {
      d: 'system info, but it is me',
      run: () => {
        const art = [
          '   ███╗   ███╗██╗   ██╗',
          '   ████╗ ████║╚██╗ ██╔╝',
          '   ██╔████╔██║ ╚████╔╝ ',
          '   ██║╚██╔╝██║  ╚██╔╝  ',
          '   ██║ ╚═╝ ██║   ██║   ',
          '   ╚═╝     ╚═╝   ╚═╝   '
        ].join('\n');
        const info = [
          '<span class="tc">guest</span>@<span class="tc">mangesh</span>',
          '<span class="t-dim">─────────────────────</span>',
          '<span class="tc">OS</span>       Human 2.0 (Mumbai build)',
          '<span class="tc">Role</span>     AI Automation Engineer',
          '<span class="tc">Uptime</span>   since 2021 (B.E. AI/ML)',
          '<span class="tc">Shell</span>    python · bash · n8n',
          '<span class="tc">Kernel</span>   llm-agents + rag',
          '<span class="tc">Packages</span> django, flask, pandas, opencv, selenium',
          '<span class="tc">Status</span>   <span class="t-ok">● open to work</span>'
        ].join('\n');
        line(`<div class="t-neo"><span class="t-ascii">${art}</span><span>${info}</span></div>`);
      }
    },
    open: {
      d: 'open &lt;section&gt; — scroll the page there',
      run: args => {
        const k = (args[0] || '').toLowerCase();
        if (!SECTIONS[k]) return line(`usage: open &lt;${Object.keys(SECTIONS).filter(s => s !== 'home' && s !== 'work').join('|')}&gt;`, 't-err');
        line(`opening <span class="tc">${esc(k)}</span> …`);
        setTimeout(() => goTo(SECTIONS[k]), 250);
      }
    },
    hire: { d: 'jump to the contact form', run: () => { line('<span class="t-ok">great choice.</span> taking you there …'); setTimeout(() => goTo('#contact'), 300); } },
    ls: {
      d: 'list files',
      run: () => line(Object.keys(FILES).map(f => f.endsWith('/') ? `<span class="tc">${f}</span>` : f).join('   '))
    },
    cat: {
      d: 'cat &lt;file&gt; — read a file',
      run: args => {
        const f = args[0];
        if (!f) return line('usage: cat &lt;file&gt; · try <span class="tc">ls</span>', 't-err');
        const cmd = FILES[f] || FILES[f + '/'];
        if (!cmd) return line(`cat: ${esc(f)}: No such file or directory`, 't-err');
        if (f.startsWith('projects')) return line(`cat: ${esc(f)}: Is a directory · try <span class="tc">projects</span>`, 't-err');
        return CMDS[cmd].run([]);
      }
    },
    theme: {
      d: 'toggle light / dark site theme',
      run: () => {
        const next = window.toggleTheme ? window.toggleTheme() : 'light';
        line(`switching theme → <span class="tc">${next}</span> … <span class="t-ok">done.</span>`);
      }
    },
    history: { d: 'previous commands', run: () => line(hist.length ? hist.map((h, i) => `  ${String(i + 1).padStart(3)}  ${esc(h)}`).join('\n') : '<span class="t-dim">no history yet</span>') },
    echo: { d: 'print text', run: args => line(esc(args.join(' '))) },
    date: { d: 'current date &amp; time', run: () => line(new Date().toString()) },
    clear: { d: 'clear the screen', run: () => clear() },
    sudo: {
      hidden: true,
      run: args => {
        if (args.join(' ') === 'hire mangesh') return line('<span class="t-ok">[sudo] permission granted.</span> best decision you will make today → ' + link('mailto:' + SITE.email, SITE.email));
        line('guest is not in the sudoers file. this incident will be reported.', 't-err');
        line('<span class="t-dim">hint: try</span> <span class="tc">sudo hire mangesh</span>');
      }
    },
    exit: { hidden: true, run: () => { line('there is no escape. but you can scroll ↓'); input.blur(); } },
    rm: { hidden: true, run: args => line(args.join(' ').includes('-rf') ? 'nice try. my automations have backups.' : 'rm: permission denied', 't-err') },
    pip: {
      hidden: true,
      run: args => args[0] === 'install' && args[1]
        ? line(`Successfully installed ${esc(args[1])}-1.0 <span class="t-dim">(but mangesh-yadav is the one you want)</span>`, 't-ok')
        : line('usage: pip install &lt;package&gt;', 't-err')
    },
    coffee: { hidden: true, run: () => line('brewing … automation engineers run on this.') },
    whois: { hidden: true, run: () => CMDS.whoami.run() },
    about: { hidden: true, run: () => CMDS.whoami.run() },
    cv: { hidden: true, run: () => CMDS.resume.run() },
    email: { hidden: true, run: () => CMDS.contact.run() }
  };

  function clear() { [...body.querySelectorAll('.t-line')].forEach(n => n.remove()); }

  /* ---------- run a command ---------- */
  const hist = []; let hIdx = 0, busy = false;
  async function exec(raw, { echo = true } = {}) {
    const text = raw.trim();
    if (echo) line(`${PS1} ${esc(raw)}`, 't-cmd');
    if (!text) return;
    hist.push(text); hIdx = hist.length;
    const [name, ...args] = text.split(/\s+/);
    const cmd = CMDS[name.toLowerCase()];
    busy = true; row.classList.add('is-busy');
    try {
      if (cmd) await cmd.run(args);
      else line(`command not found: ${esc(name)} · type <span class="tc">help</span>`, 't-err');
    } finally {
      busy = false; row.classList.remove('is-busy');
      body.scrollTop = body.scrollHeight;
    }
  }

  async function typeAndRun(cmd) {
    if (busy) return;
    busy = true;
    const l = line(`${PS1} `, 't-cmd');
    row.classList.add('is-busy');
    for (const ch of cmd) { l.innerHTML += esc(ch); await sleep(45); }
    busy = false;
    await exec(cmd, { echo: false });
  }

  /* ---------- input handling ---------- */
  input.addEventListener('keydown', e => {
    if (busy) { e.preventDefault(); return; }
    if (e.key === 'Enter') { const v = input.value; input.value = ''; exec(v); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (hIdx > 0) { input.value = hist[--hIdx]; } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (hIdx < hist.length - 1) input.value = hist[++hIdx]; else { hIdx = hist.length; input.value = ''; } }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const v = input.value, parts = v.split(' ');
      let pool, cur = parts[parts.length - 1];
      if (parts.length === 1) pool = Object.keys(CMDS).filter(k => !CMDS[k].hidden);
      else if (parts[0] === 'open') pool = Object.keys(SECTIONS);
      else if (parts[0] === 'cat') pool = Object.keys(FILES);
      else return;
      const m = pool.filter(k => k.startsWith(cur.toLowerCase()));
      if (m.length === 1) { parts[parts.length - 1] = m[0]; input.value = parts.join(' ') + (parts.length === 1 ? ' ' : ''); }
      else if (m.length > 1) { line(`${PS1} ${esc(v)}`, 't-cmd'); line(m.join('   '), 't-dim'); }
    }
    else if (e.key.toLowerCase() === 'l' && e.ctrlKey) { e.preventDefault(); clear(); }
    else if (e.key.toLowerCase() === 'c' && e.ctrlKey && input.selectionStart === input.selectionEnd) { line(`${PS1} ${esc(input.value)}^C`, 't-cmd'); input.value = ''; }
  });
  body.addEventListener('click', () => { if (!window.getSelection().toString()) input.focus({ preventScroll: true }); });
  document.querySelectorAll('.term__chips button').forEach(b => b.addEventListener('click', () => { typeAndRun(b.dataset.cmd); }));

  /* ---------- global hotkey: ` jumps to the terminal ---------- */
  document.addEventListener('keydown', e => {
    if (e.key !== '`' || e.target === input) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    e.preventDefault();
    if (window.siteScrollTo) window.siteScrollTo(term, { offset: -120, block: 'center' });
    else term.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
    term.classList.remove('is-flash'); void term.offsetWidth; term.classList.add('is-flash');
    wantFocus = true;
    setTimeout(() => input.focus({ preventScroll: true }), RM ? 0 : 1500);
  });

  /* ---------- boot sequence when first seen ---------- */
  let booted = false, wantFocus = false;
  async function boot() {
    if (booted) return; booted = true;
    busy = true; row.classList.add('is-busy');
    line('<span class="t-dim">Last login: ' + new Date().toDateString() + ' on ttys001</span>');
    const l = line(`${PS1} `, 't-cmd');
    for (const ch of 'pip install mangesh-yadav') { l.innerHTML += esc(ch); await sleep(40); }
    await sleep(250);
    await lines([
      `<span class="t-bar" style="width:180px"></span> <span class="t-dim">100%</span>`
    ], 180);
    await sleep(200);
    line('<span class="t-ok">Successfully installed mangesh-yadav-2026.11</span>');
    line('');
    line('Welcome! Type <span class="tc">help</span> to explore, or tap a command below.');
    busy = false; row.classList.remove('is-busy');
    if (wantFocus) input.focus({ preventScroll: true });
  }
  const bio = new IntersectionObserver(es => {
    if (es.some(x => x.isIntersecting)) { bio.disconnect(); boot(); }
  }, { threshold: .35 });
  bio.observe(term);
})();
