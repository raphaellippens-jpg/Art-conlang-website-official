/**
 * Ārt Language Platform — Application Logic
 * Offline-first, zero external dependencies, full localStorage persistence.
 */

(function() {
  const STORAGE_KEY = "art_lang_ui_preference";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "en";
  if (!window.I18N[currentLang]) currentLang = "en";
  let currentView = "home";
  let currentCategory = "all";
  let searchQuery = "";

  // Authoritative pronunciation data
  const VOWEL_FAMILIES = [
    { id: "a", short: "à", long: "ā", sound: "ay" },
    { id: "e", short: "è", long: "ē", sound: "eh" },
    { id: "i", short: "ì", long: "ī", sound: "uh" },
    { id: "o", short: "ò", long: "ō", sound: "oh" },
    { id: "u", short: "ù", long: "ū", sound: "you" }
  ];

  const ALL_VOWELS = VOWEL_FAMILIES.flatMap(f => [
    { char: f.short, family: f.id, length: "short", sound: f.sound },
    { char: f.long, family: f.id, length: "long", sound: f.sound }
  ]);

  const REAL_EXAMPLES = [
    { word: "fī", vowels: ["ī"] },
    { word: "wūn", vowels: ["ū"] },
    { word: "fāp", vowels: ["ā"] },
    { word: "làr", vowels: ["à"] },
    { word: "zèk", vowels: ["è"] },
    { word: "zèg", vowels: ["è"] },
    { word: "wāþò", vowels: ["ā", "ò"] },
    { word: "wāþā", vowels: ["ā"] },
    { word: "tūp", vowels: ["ū"] },
    { word: "rēþō", vowels: ["ē", "ō"] },
    { word: "Fèrt", vowels: ["è"] },
    { word: "Trèf", vowels: ["è"] },
    { word: "Trēf", vowels: ["ē"] },
    { word: "gìþèzūz", vowels: ["ì", "è", "ū"] }
  ];

  const ALPHABET_CONSONANTS = [
    { upper: "Þ", lower: "þ", isThorn: true, example: "wāþò, wāþā, rēþō, gìþèzūz" },
    { upper: "F", lower: "f", example: "fī, fāp, Fèrt, Trèf, Trēf" },
    { upper: "G", lower: "g", example: "gìþèzūz, zèg, òlgà" },
    { upper: "K", lower: "k", example: "zèk" },
    { upper: "L", lower: "l", example: "lā, làr, òlgà" },
    { upper: "N", lower: "n", example: "wūn, -òn" },
    { upper: "P", lower: "p", example: "fāp, tūp" },
    { upper: "R", lower: "r", example: "làr, rēþō, Fèrt, Trèf, Trēf" },
    { upper: "S", lower: "s", example: "drùfst, drùfstù" },
    { upper: "T", lower: "t", example: "tūp, Fèrt, Trèf, Trēf" },
    { upper: "W", lower: "w", example: "wūn, wāþò, wāþā, wāw" },
    { upper: "Z", lower: "z", example: "zèk, zèg, gìþèzūz" },
    { upper: "D", lower: "d", example: "drùf" }
  ];

  function t() { return window.I18N[currentLang]; }

  function highlightVowels(word) {
    const vowelSet = new Set(ALL_VOWELS.map(v => v.char));
    return Array.from(word).map(ch =>
      vowelSet.has(ch) ? `<span class="v-hl">${ch}</span>` : ch
    ).join("");
  }

  function findVowelInfo(ch) {
    return ALL_VOWELS.find(v => v.char === ch);
  }

  // Update active language & persist
  function setLanguage(lang) {
    if (!window.I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    renderAll();
  }

  function navigate(view) {
    currentView = view;
    document.querySelectorAll(".view").forEach(el => {
      el.classList.toggle("active", el.id === `view-${view}`);
    });
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render header & static translations
  function renderChrome() {
    const tr = t();
    document.title = tr.siteTitle;
    document.getElementById("brand-title").textContent = "Ārt";
    document.querySelector('[data-view="home"]').textContent = tr.nav.home;
    document.querySelector('[data-view="pronunciation"]').textContent = tr.nav.pronunciation;
    document.querySelector('[data-view="dictionary"]').textContent = tr.nav.dictionary;
    document.querySelector('[data-view="grammar"]').textContent = tr.nav.grammar;
    document.getElementById("lang-label").textContent = tr.nav.langLabel + ":";
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });
    document.getElementById("footer-text").textContent = tr.footer.text;
  }

  // Render Homepage with exact 3-sector 120° circular menu
  function renderHome() {
    const tr = t().home;
    document.getElementById("home-title").textContent = tr.title;
    document.getElementById("home-subtitle").textContent = tr.subtitle;
    document.getElementById("home-hint").textContent = tr.hint;

    document.getElementById("sector-label-pron").textContent = tr.sectorPronunciation;
    document.getElementById("sector-label-dict").textContent = tr.sectorDictionary;
    document.getElementById("sector-label-gram").textContent = tr.sectorGrammar;

    document.getElementById("desc-pron-title").textContent = tr.sectorPronunciation;
    document.getElementById("desc-pron-body").textContent = tr.sectorPronunciationDesc;
    document.getElementById("desc-dict-title").textContent = tr.sectorDictionary;
    document.getElementById("desc-dict-body").textContent = tr.sectorDictionaryDesc;
    document.getElementById("desc-gram-title").textContent = tr.sectorGrammar;
    document.getElementById("desc-gram-body").textContent = tr.sectorGrammarDesc;

    document.getElementById("surprise-badge").textContent = tr.surpriseBadge;
    document.getElementById("surprise-title").textContent = tr.surpriseTitle;
    document.getElementById("surprise-desc").textContent = tr.surpriseDesc;

    renderLab();
  }

  // Bonus Feature: Sentence & Abbreviation Builder
  function renderLab() {
    const lb = t().lab;
    const container = document.getElementById("lab-container");
    if (!container) return;
    container.innerHTML = `
      <div class="lab-grid">
        <div class="form-group">
          <label for="lab-punct">${lb.punctLabel}</label>
          <select id="lab-punct">
            <option value=".">${lb.punctStatement}</option>
            <option value="?">${lb.punctQuestion}</option>
            <option value="!">${lb.punctExcl}</option>
          </select>
        </div>
        <div class="form-group">
          <label for="lab-tense">${lb.tenseLabel}</label>
          <select id="lab-tense">
            <option value="Trèf">${lb.tensePresent}</option>
            <option value="Fèrt">${lb.tensePast}</option>
            <option value="Trēf">${lb.tenseFuture}</option>
          </select>
        </div>
        <div class="form-group">
          <label for="lab-subj">${lb.subjLabel}</label>
          <select id="lab-subj">
            <option value="fī">fī</option>
            <option value="wūn">wūn</option>
            <option value="fāp">fāp</option>
            <option value="làr">làr</option>
            <option value="zèk">zèk</option>
            <option value="wāþò">wāþò</option>
            <option value="zèg">zèg</option>
            <option value="wāþā">wāþā</option>
            <option value="tūp">tūp</option>
            <option value="rēþō">rēþō</option>
          </select>
        </div>
        <div class="form-group">
          <label for="lab-verb">${lb.verbLabel}</label>
          <input id="lab-verb" type="text" value="lā" placeholder="infinitive" />
        </div>
        <div class="form-group">
          <label for="lab-obj">${lb.objLabel}</label>
          <input id="lab-obj" type="text" value="òlgà" placeholder="object" />
        </div>
      </div>
      <div style="font-size:0.85rem;font-weight:700;color:var(--text-muted);margin-bottom:0.3rem;">${lb.resultLabel}</div>
      <div class="lab-output" id="lab-result"></div>
      <div id="lab-q-tip" class="callout" style="display:none;margin-top:0.65rem;">${lb.questionTip}</div>

      <hr style="border:none;border-top:1px solid var(--border);margin:1.5rem 0;" />
      <h3 style="margin:0 0 0.5rem;">${lb.abbrTitle}</h3>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:flex-end;">
        <div class="form-group" style="flex:1 1 240px;">
          <label for="abbr-input">${lb.abbrLabel}</label>
          <input id="abbr-input" type="text" value="gì.þè.zūz" placeholder="${lb.abbrPlaceholder}" />
        </div>
        <button type="button" class="btn btn-primary" id="abbr-btn">${lb.abbrBtn}</button>
      </div>
      <div style="margin-top:0.6rem;font-weight:700;">${lb.abbrOutput}: <span id="abbr-out" class="art-word">g.þ.z.</span></div>
    `;

    function updateSentence() {
      const p = document.getElementById("lab-punct").value;
      const te = document.getElementById("lab-tense").value;
      const s = document.getElementById("lab-subj").value;
      const v = document.getElementById("lab-verb").value.trim() || "…";
      const o = document.getElementById("lab-obj").value.trim() || "…";
      const out = `${p} ${te} ${s} ${v} ${o}`;
      document.getElementById("lab-result").textContent = out;
      document.getElementById("lab-q-tip").style.display = p === "?" ? "block" : "none";
    }

    ["lab-punct", "lab-tense", "lab-subj", "lab-verb", "lab-obj"].forEach(id => {
      document.getElementById(id).addEventListener("input", updateSentence);
      document.getElementById(id).addEventListener("change", updateSentence);
    });
    updateSentence();

    document.getElementById("abbr-btn").addEventListener("click", () => {
      const raw = document.getElementById("abbr-input").value.trim();
      const parts = raw.split(".").map(x => x.trim()).filter(Boolean);
      const abbr = parts.map(part => Array.from(part)[0]).join(".") + (parts.length ? "." : "");
      document.getElementById("abbr-out").textContent = abbr || "—";
    });
  }

  // Render Pronunciation Guide
  function renderPronunciation() {
    const p = t().pronunciation;
    const s = p.sections;
    const el = document.getElementById("pronunciation-content");

    const vowelRows = VOWEL_FAMILIES.map(f => `
      <tr>
        <td><strong>${f.id.toUpperCase()}</strong></td>
        <td class="art-word">${f.short}</td>
        <td class="art-word">${f.long}</td>
        <td><strong>${f.sound}</strong></td>
        <td>${s.vowelNotes[f.id]}</td>
      </tr>
    `).join("");

    const exampleRows = REAL_EXAMPLES.map(ex => {
      const details = ex.vowels.map(v => {
        const info = findVowelInfo(v);
        const lenLabel = info.length === "short" ? s.shortLabel : s.longLabel;
        return `${v} (${info.family.toUpperCase()}, ${lenLabel}, “${info.sound}”)`;
      }).join(" · ");
      return `
        <tr>
          <td class="art-word">${highlightVowels(ex.word)}</td>
          <td>${ex.vowels.join(", ")}</td>
          <td>${details}</td>
        </tr>
      `;
    }).join("");

    const compareCards = VOWEL_FAMILIES.map(f => `
      <div class="vc-card">
        <div class="vc-pair">${f.short} &nbsp;vs.&nbsp; ${f.long}</div>
        <div class="bar-row">
          <span style="width:22px;font-weight:700;">${f.short}</span>
          <div class="bar-track"><div class="bar-short"></div></div>
          <span style="font-size:0.78rem;color:var(--text-muted);">${s.shortLabel}</span>
        </div>
        <div class="bar-row">
          <span style="width:22px;font-weight:700;">${f.long}</span>
          <div class="bar-track"><div class="bar-long"></div></div>
          <span style="font-size:0.78rem;color:var(--text-muted);">${s.longLabel}</span>
        </div>
      </div>
    `).join("");

    const alphaVowelRows = ALL_VOWELS.map(v => `
      <tr>
        <td class="art-word">${v.char.toUpperCase()} / ${v.char}</td>
        <td>${v.sound}</td>
        <td>${v.length === "short" ? s.vowelShortDesc : s.vowelLongDesc}</td>
        <td class="art-word">${(REAL_EXAMPLES.find(e => e.vowels.includes(v.char)) || {}).word || "—"}</td>
      </tr>
    `).join("");

    const alphaConsRows = ALPHABET_CONSONANTS.map(c => `
      <tr>
        <td class="art-word">${c.upper} / ${c.lower}</td>
        <td>${c.isThorn ? `<strong>${s.thornPron}</strong>` : `<span style="color:var(--text-muted);">${s.unspecified}</span>`}</td>
        <td>${c.isThorn ? s.thornHow : `<span style="color:var(--text-muted);">${s.unspecified}</span>`}</td>
        <td class="art-word">${c.example}</td>
      </tr>
    `).join("");

    el.innerHTML = `
      <div class="page-header">
        <h1>${p.pageTitle}</h1>
        <p>${p.pageIntro}</p>
      </div>

      <section class="card">
        <h2>${s.vowelsTitle}</h2>
        <p>${s.vowelsIntro}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${s.tableFamily}</th>
                <th>${s.tableShort}</th>
                <th>${s.tableLong}</th>
                <th>${s.tableSound}</th>
                <th>${s.tableNote}</th>
              </tr>
            </thead>
            <tbody>${vowelRows}</tbody>
          </table>
        </div>
        <div class="callout">
          <div>• ${s.vowelsRule1}</div>
          <div>• ${s.vowelsRule2}</div>
        </div>
      </section>

      <section class="card">
        <h2>${s.examplesTitle}</h2>
        <p>${s.examplesIntro}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${s.colWord}</th>
                <th>${s.colVowels}</th>
                <th>${s.colBreakdown}</th>
              </tr>
            </thead>
            <tbody>${exampleRows}</tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h2>${s.compareTitle}</h2>
        <p>${s.compareIntro}</p>
        <div class="vowel-compare-grid">${compareCards}</div>
      </section>

      <section class="card">
        <h2>${s.thornTitle}</h2>
        <p>${s.thornIntro}</p>
        <div class="callout warn"><strong>${s.thornWarning}</strong></div>
        <div class="thorn-flex">
          <div class="thorn-diagram">
            <div style="font-size:0.82rem;font-weight:700;margin-bottom:0.4rem;">${s.thornMouthTitle}</div>
            <svg viewBox="0 0 180 110" width="180" height="110" aria-label="Simplified side-mouth click diagram">
              <ellipse cx="90" cy="56" rx="68" ry="38" fill="#ffffff" stroke="#1f4e5f" stroke-width="3"/>
              <path d="M 35 56 Q 90 42 145 56 Q 90 78 35 56" fill="#f3d9d2" stroke="#9c4a2e" stroke-width="2"/>
              <circle cx="132" cy="55" r="8" fill="#c9973e"/>
              <path d="M 140 50 L 160 36 M 142 58 L 164 62" stroke="#c9973e" stroke-width="2.5" stroke-linecap="round"/>
              <text x="90" y="102" font-size="11" text-anchor="middle" fill="#1c1f24" font-weight="bold">þ — side-mouth click</text>
            </svg>
          </div>
          <div style="flex:1 1 280px;">
            <p>${s.thornMouthCaption}</p>
            <div><strong>${s.thornExamplesLabel}</strong></div>
            <div class="chip-list">
              <span class="chip">wāþò</span>
              <span class="chip">wāþā</span>
              <span class="chip">rēþō</span>
              <span class="chip">gìþèzūz</span>
            </div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>${s.alphabetTitle}</h2>
        <p>${s.alphabetIntro}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${s.alphaColLetter}</th>
                <th>${s.alphaColPron}</th>
                <th>${s.alphaColHow}</th>
                <th>${s.alphaColEx}</th>
              </tr>
            </thead>
            <tbody>
              ${alphaVowelRows}
              ${alphaConsRows}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h2>${s.combosTitle}</h2>
        <p>${s.combosIntro}</p>
        <div class="callout">${s.combosPending}</div>
      </section>

      <section class="card">
        <h2>${s.syllablesTitle}</h2>
        <p>${s.syllablesIntro}</p>
        <div class="callout">
          <strong>${s.syllableExLabel}</strong> <span class="art-word">gìþèzūz → gì.þè.zūz → g.þ.z.</span>
        </div>
      </section>

      <section class="card">
        <h2>${s.practiceTitle}</h2>
        <p>${s.practiceIntro}</p>
        <div class="exercise-grid" id="exercises-grid"></div>
      </section>
    `;

    renderExercises();
  }

  // Interactive Pronunciation Practice (4 modules, immediate feedback)
  let exState = { i1: 0, i2: 0, i4: 0 };

  function renderExercises() {
    const s = t().pronunciation.sections;
    const grid = document.getElementById("exercises-grid");
    if (!grid) return;

    const v1 = ALL_VOWELS[exState.i1 % ALL_VOWELS.length];
    const v2 = ALL_VOWELS[(exState.i2 * 3 + 1) % ALL_VOWELS.length];
    const w4 = REAL_EXAMPLES[exState.i4 % REAL_EXAMPLES.length];

    grid.innerHTML = `
      <div class="ex-card">
        <strong>${s.ex1Title}</strong>
        <div style="font-size:0.88rem;color:var(--text-muted);">${s.ex1Q}</div>
        <div class="ex-prompt">${v1.char}</div>
        <div class="ex-btns">
          <button class="btn" id="ex1-short">${s.exShortBtn}</button>
          <button class="btn" id="ex1-long">${s.exLongBtn}</button>
          <button class="btn btn-primary" id="ex1-next">${s.exNextBtn}</button>
        </div>
        <div class="ex-feedback" id="ex1-fb"></div>
      </div>

      <div class="ex-card">
        <strong>${s.ex2Title}</strong>
        <div style="font-size:0.88rem;color:var(--text-muted);">${s.ex2Q}</div>
        <div class="ex-prompt">${v2.char}</div>
        <div class="ex-btns">
          ${VOWEL_FAMILIES.map(f => `<button class="btn ex2-opt" data-fam="${f.id}">${f.id.toUpperCase()} (${f.sound})</button>`).join("")}
          <button class="btn btn-primary" id="ex2-next">${s.exNextBtn}</button>
        </div>
        <div class="ex-feedback" id="ex2-fb"></div>
      </div>

      <div class="ex-card">
        <strong>${s.ex3Title}</strong>
        <div style="font-size:0.88rem;color:var(--text-muted);">${s.ex3Q}</div>
        <div class="ex-prompt">þ</div>
        <div class="ex-btns" style="flex-direction:column;">
          <button class="btn ex3-opt" data-ok="1">${s.ex3OptA}</button>
          <button class="btn ex3-opt" data-ok="0">${s.ex3OptB}</button>
          <button class="btn ex3-opt" data-ok="0">${s.ex3OptC}</button>
        </div>
        <div class="ex-feedback" id="ex3-fb"></div>
      </div>

      <div class="ex-card">
        <strong>${s.ex4Title}</strong>
        <div style="font-size:0.88rem;color:var(--text-muted);">${s.ex4Q}</div>
        <div class="ex-prompt">${w4.word}</div>
        <div style="display:flex;gap:0.4rem;">
          <input id="ex4-input" type="text" placeholder="${w4.vowels.map(() => '_').join(' ')}" style="flex:1;padding:0.45rem;border-radius:8px;border:1px solid var(--border);" />
          <button class="btn btn-primary" id="ex4-check">${s.exCheckBtn}</button>
        </div>
        <button class="btn" id="ex4-next" style="align-self:flex-start;">${s.exNextBtn}</button>
        <div class="ex-feedback" id="ex4-fb"></div>
      </div>
    `;

    // Ex 1 handlers
    document.getElementById("ex1-short").onclick = () => {
      const fb = document.getElementById("ex1-fb");
      const ok = v1.length === "short";
      fb.className = "ex-feedback " + (ok ? "ok" : "err");
      fb.textContent = ok ? s.exCorrect : `${s.exWrong} (${v1.char} = ${v1.length === "short" ? s.shortLabel : s.longLabel})`;
    };
    document.getElementById("ex1-long").onclick = () => {
      const fb = document.getElementById("ex1-fb");
      const ok = v1.length === "long";
      fb.className = "ex-feedback " + (ok ? "ok" : "err");
      fb.textContent = ok ? s.exCorrect : `${s.exWrong} (${v1.char} = ${v1.length === "short" ? s.shortLabel : s.longLabel})`;
    };
    document.getElementById("ex1-next").onclick = () => { exState.i1++; renderExercises(); };

    // Ex 2 handlers
    document.querySelectorAll(".ex2-opt").forEach(btn => {
      btn.onclick = () => {
        const fb = document.getElementById("ex2-fb");
        const ok = btn.dataset.fam === v2.family;
        fb.className = "ex-feedback " + (ok ? "ok" : "err");
        fb.textContent = ok ? s.exCorrect : `${s.exWrong} (${v2.char} → ${v2.family.toUpperCase()} / ${v2.sound})`;
      };
    });
    document.getElementById("ex2-next").onclick = () => { exState.i2++; renderExercises(); };

    // Ex 3 handlers
    document.querySelectorAll(".ex3-opt").forEach(btn => {
      btn.onclick = () => {
        const fb = document.getElementById("ex3-fb");
        const ok = btn.dataset.ok === "1";
        fb.className = "ex-feedback " + (ok ? "ok" : "err");
        fb.textContent = ok ? s.exCorrect : `${s.exWrong} (${s.thornWarning})`;
      };
    });

    // Ex 4 handlers
    document.getElementById("ex4-check").onclick = () => {
      const raw = document.getElementById("ex4-input").value.trim().split(/[\s,]+/).filter(Boolean);
      const ok = raw.length === w4.vowels.length && raw.every((val, idx) => val === w4.vowels[idx]);
      const fb = document.getElementById("ex4-fb");
      fb.className = "ex-feedback " + (ok ? "ok" : "err");
      fb.textContent = ok ? s.exCorrect : `${s.exWrong} (${w4.word} → ${w4.vowels.join(" ")})`;
    };
    document.getElementById("ex4-next").onclick = () => { exState.i4++; renderExercises(); };
  }

  // Render Dictionary
  function renderDictionary() {
    const d = t().dictionary;
    const container = document.getElementById("dictionary-content");
    const entries = window.ART_DICTIONARY || [];

    const filtersHtml = [
      `<button class="filter-btn ${currentCategory === "all" ? "active" : ""}" data-cat="all">${d.filterAll}</button>`,
      ...window.ART_CATEGORY_KEYS.map(key =>
        `<button class="filter-btn ${currentCategory === key ? "active" : ""}" data-cat="${key}">${d.categories[key]}</button>`
      )
    ].join("");

    container.innerHTML = `
      <div class="page-header">
        <h1>${d.pageTitle}</h1>
        <p>${d.pageIntro}</p>
      </div>
      <div class="callout">${d.statusBanner.replace("{count}", entries.length)}</div>
      <div class="dict-controls">
        <input id="dict-search" class="dict-search" type="search" value="${searchQuery.replace(/"/g, '&quot;')}" placeholder="${d.searchPlaceholder}" aria-label="${d.searchLabel}" />
        <button class="btn" id="dict-clear">${d.clearSearch}</button>
      </div>
      <div class="dict-filters">${filtersHtml}</div>
      <div id="dict-count" style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.6rem;"></div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${d.colDutch}</th>
              <th>${d.colArt}</th>
              <th>${d.colEnglish}</th>
              <th>${d.colSpanish}</th>
              <th>${d.colCategory}</th>
            </tr>
          </thead>
          <tbody id="dict-tbody"></tbody>
        </table>
      </div>
    `;

    function updateRows() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = entries.filter(item => {
        if (currentCategory !== "all" && item.category !== currentCategory) return false;
        if (!q) return true;
        return (
          item.dutch.toLowerCase().includes(q) ||
          item.art.toLowerCase().includes(q) ||
          item.english.toLowerCase().includes(q) ||
          item.spanish.toLowerCase().includes(q)
        );
      });

      document.getElementById("dict-count").textContent = d.resultsCount.replace("{count}", filtered.length);
      const tbody = document.getElementById("dict-tbody");
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:1.5rem;">${d.noResults}</td></tr>`;
        return;
      }
      tbody.innerHTML = filtered.map(item => `
        <tr>
          <td>${item.dutch}</td>
          <td class="art-word">${item.art}</td>
          <td>${item.english || `<span style="color:var(--text-muted);">${d.unavailable}</span>`}</td>
          <td>${item.spanish || `<span style="color:var(--text-muted);">${d.unavailable}</span>`}</td>
          <td><span class="cat-pill">${d.categories[item.category] || item.category}</span></td>
        </tr>
      `).join("");
    }

    document.getElementById("dict-search").addEventListener("input", e => {
      searchQuery = e.target.value;
      updateRows();
    });
    document.getElementById("dict-clear").addEventListener("click", () => {
      searchQuery = "";
      document.getElementById("dict-search").value = "";
      updateRows();
    });
    container.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentCategory = btn.dataset.cat;
        container.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
        updateRows();
      });
    });

    updateRows();
  }

  // Render Grammar (all 11 chapters)
  function renderGrammar() {
    const g = t().grammar;
    const container = document.getElementById("grammar-content");

    const chaptersHtml = g.chapters.map(ch => {
      let extra = "";
      if (ch.isPronounTable) {
        const pt = g.pronounTable;
        extra = `
          <div class="table-wrap" style="margin-top:0.75rem;">
            <table>
              <thead>
                <tr><th>${pt.person}</th><th>${pt.singular}</th><th>${pt.plural}</th></tr>
              </thead>
              <tbody>
                ${pt.rows.map(r => `<tr><td>${r[0]}</td><td class="art-word">${r[1]}</td><td class="art-word">${r[2]}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="callout" style="margin-top:0.65rem;"><strong>${pt.refNote}</strong></div>
        `;
      } else if (ch.example) {
        extra = `<div class="callout"><strong>${ch.exampleLabel}:</strong> <span class="art-word">${ch.example}</span></div>`;
      }

      return `
        <section class="card" id="gram-${ch.id}">
          <h2>${ch.title}</h2>
          <p>${ch.body}</p>
          ${extra}
          <div class="summary-box"><strong>${g.summaryLabel}:</strong> ${ch.summary}</div>
        </section>
      `;
    }).join("");

    container.innerHTML = `
      <div class="page-header">
        <h1>${g.pageTitle}</h1>
        <p>${g.pageIntro}</p>
      </div>
      ${chaptersHtml}
    `;
  }

  function renderAll() {
    renderChrome();
    renderHome();
    renderPronunciation();
    renderDictionary();
    renderGrammar();
  }

  // Event bindings
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });
    document.getElementById("brand-link").addEventListener("click", e => {
      e.preventDefault();
      navigate("home");
    });

    // Circular sector clicks
    document.getElementById("sector-pron").addEventListener("click", () => navigate("pronunciation"));
    document.getElementById("sector-dict").addEventListener("click", () => navigate("dictionary"));
    document.getElementById("sector-gram").addEventListener("click", () => navigate("grammar"));
    document.getElementById("center-hub").addEventListener("click", () => navigate("home"));

    setLanguage(currentLang);
  });
})();
