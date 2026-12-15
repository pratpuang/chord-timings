// ==UserScript==
// @name         Chord Numerals
// @version      1.4.0
// @description  dochord.com chords as Roman numerals in the current key
// @match        *://*.dochord.com/*
// @match        *://dochord.com/*
// @run-at       document-idle
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/pratpuang/chord-timings/main/chord-numerals.user.js
// @updateURL    https://raw.githubusercontent.com/pratpuang/chord-timings/main/chord-numerals.user.js
// ==/UserScript==
(function () {
var s = document.createElement('style');
s.textContent = "/* numeral mode: hide the letter, show the numeral in the same spot */\nhtml[data-rn-mode=\"numeral\"] span.c_chord[data-rn],\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn] {\n  font-size: 0 !important;\n}\nhtml[data-rn-mode=\"numeral\"] span.c_chord[data-rn]::after,\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::after {\n  content: attr(data-rn);\n  font-size: var(--rn-size, 15px);\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n/* both mode: numeral, then the letter tucked in small as a subscript, no gap */\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::before {\n  content: attr(data-rn);\n  font-size: var(--rn-size, 15px);\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::after {\n  content: attr(data-rn-letter);\n  font-size: calc(var(--rn-size, 15px) * 0.6);\n  font-family: system-ui, sans-serif;\n  font-weight: 600;\n  letter-spacing: 0;\n  margin-left: 1px;\n  vertical-align: sub;\n  line-height: 0;\n  opacity: 0.7;\n}\n/* key had to be guessed from the chords: dotted underline as a warning */\nhtml[data-rn-guessed] span.c_chord[data-rn]::after {\n  text-decoration: underline dotted;\n}\n\n/* the on-page \"Chord :\" switch (uses dochord's View-row classes; these only add the selected state) */\n#rn-toggle .rn-glyph { color: #111; font: 700 15px Georgia, \"Times New Roman\", serif; line-height: 1; }\n#rn-toggle .rn-glyph sub { font: 600 9px system-ui, sans-serif; opacity: .7; }\n#rn-toggle .single-action-view-item { opacity: .5; }\n#rn-toggle .single-action-view-item.rn-on { opacity: 1; }\n#rn-toggle .single-action-view-item.rn-on .single-action-view-item__text { font-weight: 700; }\n\n/* Google Funding Choices \"watch an ad to continue\" wall: hide it and give scrolling back */\n.fc-message-root, .fc-monetization-dialog-container, .fc-dialog-overlay { display: none !important; }\nhtml body { overflow: auto !important; }\n\n/* Play-along overlay (playalong.js) \u2014 Allo look: paper, ink, one loud colour, huge heavy type,\n   pill stickers, soft shadows instead of borders. Motion = fast, accelerating, a short lean-back\n   before each change. No glow, no squash. Fonts are injected by playalong.js (Allo + Anuphan). */\n#pa {\n  /* dark Allo: near-black paper, white ink, the same loud orange */\n  --pa-paper: #0e0e0f;\n  --pa-ink: #f4f4f2;\n  --pa-grey: #8c8c8c;\n  --pa-faint: #3d3d40;\n  --pa-line: #232326;\n  --pa-card: #1a1a1c;\n  --pa-loud: #f08a24;\n  --pa-shadow: 0 1px 2px rgba(0, 0, 0, .5), 0 10px 30px rgba(0, 0, 0, .45);\n  --pa-spring: cubic-bezier(.3, 1.6, .5, 1);\n  --pa-font: \"PA Allo\", Anuphan, system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  --pa-thai: Anuphan, \"PA Allo\", system-ui, sans-serif;\n  display: none;\n  position: fixed;\n  inset: 0;\n  z-index: 2147483646;\n  background: var(--pa-paper);\n  color: var(--pa-ink);\n  font: 500 15px/1.4 var(--pa-font);\n  outline: none;\n  overflow: hidden;\n}\n#pa.pa-on { display: block; }\nhtml.pa-lock, html.pa-lock body { overflow: hidden !important; }\n#pa *, #pa *::before, #pa *::after { box-sizing: border-box; }\n#pa button { font: inherit; color: inherit; background: none; border: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }\n\n/* top line: key sticker \u00b7 title \u00b7 close */\n#pa .pa-top { position: absolute; z-index: 2; top: 0; left: 0; right: 0; display: flex; align-items: center; gap: 16px; padding: 18px 22px; }\n#pa .pa-key:not(:empty) {\n  display: inline-block; padding: 6px 14px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper);\n  font-weight: 800; font-size: 15px; letter-spacing: -.01em; transform: rotate(-5deg); animation: pa-sway 3s ease-in-out infinite;\n}\n#pa .pa-title { flex: 1; text-align: center; font: 600 15px var(--pa-thai); color: var(--pa-grey); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n#pa .pa-x { width: 44px; height: 44px; border-radius: 50%; font-size: 17px; color: var(--pa-ink); background: var(--pa-card); box-shadow: var(--pa-shadow); transition: transform .25s var(--pa-spring); }\n#pa .pa-x:hover { transform: translateY(-2px) rotate(-6deg); }\n@keyframes pa-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(-2deg); } }\n\n/* picking a video / analysing */\n#pa .pa-setup { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: min(620px, calc(100% - 32px)); max-height: calc(100% - 120px); overflow: auto; padding: 6px; }\n#pa .pa-msg { font-size: 26px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; margin: 0 0 20px; text-align: center; }\n#pa .pa-msg small { display: inline-block; margin-top: 6px; color: var(--pa-grey); font-size: 15px; font-weight: 500; letter-spacing: 0; }\n#pa .pa-msg a { color: var(--pa-loud); }\n#pa .pa-msg code { font-size: 14px; background: var(--pa-line); padding: 1px 6px; border-radius: 6px; }\n#pa .pa-results { display: grid; gap: 10px; }\n#pa .pa-pick { display: flex; gap: 14px; align-items: center; text-align: left; padding: 10px; border-radius: 20px; width: 100%; background: var(--pa-card); box-shadow: var(--pa-shadow); transition: transform .25s var(--pa-spring); animation: pa-pop .3s var(--pa-spring) both; }\n#pa .pa-pick:hover { transform: translateY(-3px) rotate(-.6deg); }\n#pa .pa-pick img { width: 128px; height: 72px; object-fit: cover; border-radius: 12px; flex: none; background: var(--pa-line); }\n#pa .pa-pick span { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n#pa .pa-pick b { font: 700 15px var(--pa-thai); overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n#pa .pa-pick small { color: var(--pa-grey); }\n#pa .pa-searching { color: var(--pa-grey); text-align: center; margin: 10px 0 0; }\n#pa .pa-url { display: flex; gap: 8px; margin-top: 16px; }\n#pa .pa-url input { flex: 1; min-width: 0; font: inherit; color: var(--pa-ink); background: var(--pa-card); border: 0; box-shadow: var(--pa-shadow); border-radius: 999px; padding: 12px 18px; outline: none; }\n#pa .pa-url input:focus { box-shadow: var(--pa-shadow), 0 0 0 2px var(--pa-loud); }\n#pa .pa-url button { padding: 12px 22px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper); font-weight: 800; transition: transform .25s var(--pa-spring); }\n#pa .pa-url button:hover { transform: translateY(-2px); }\n@keyframes pa-pop { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }\n\n/* which parts show in which state */\n#pa .pa-stage, #pa .pa-controls, #pa .pa-video, #pa .pa-hint { display: none; }\n#pa[data-state=\"loading\"] .pa-results, #pa[data-state=\"loading\"] .pa-url { display: none; }\n#pa[data-state=\"play\"] .pa-setup { display: none; }\n#pa[data-state=\"play\"] .pa-stage, #pa[data-state=\"play\"] .pa-video { display: block; }\n#pa[data-state=\"play\"] .pa-controls { display: flex; }\n#pa[data-state=\"play\"]:not(.pa-started) .pa-hint { display: block; }\n\n/* the carousel */\n#pa .pa-stage { position: absolute; inset: 0; pointer-events: none; } /* never covers the \u2715 / buttons */\n#pa .pa-chord {\n  position: absolute;\n  left: 50%;\n  top: 38%;\n  white-space: nowrap;\n  text-align: center;\n  font: 900 min(34vh, 22vw)/1 var(--pa-font);\n  font-feature-settings: \"cv04\" 1;   /* Allo's serifed I: a bare-bar \"II\" reads as a pause icon */\n  letter-spacing: .01em;\n  opacity: 0;\n  transform: translate(calc(-50% + 62vw), -50%) scale(.3);\n  transition: transform .2s cubic-bezier(.55, 0, .9, .4), opacity .2s cubic-bezier(.55, 0, .9, .4), color .2s;\n  will-change: transform, opacity;\n}\n#pa .pa-chord.pa-long { font-size: min(26vh, 16vw); }\n#pa .pa-chord.pa-xlong { font-size: min(19vh, 11.5vw); }\n#pa .pa-acc { font-size: .55em; vertical-align: .55em; margin-right: .02em; }\n#pa .pa-q { font-size: .42em; font-weight: 800; letter-spacing: -.02em; vertical-align: .95em; margin-left: .04em; color: var(--pa-loud); }\n#pa .pa-sub { display: block; font: 700 .16em var(--pa-font); color: var(--pa-grey); margin-top: .2em; letter-spacing: 0; }\n#pa .pa-chord[data-slot=\"0\"] { opacity: 1; transform: translate(-50%, -50%) scale(1); }\n#pa .pa-chord[data-slot=\"1\"] { opacity: 1; color: var(--pa-faint); transform: translate(calc(-50% + 36vw), -50%) scale(.36); }\n#pa .pa-chord[data-slot=\"1\"] .pa-q { color: var(--pa-faint); }\n#pa .pa-chord[data-slot=\"-1\"] { opacity: 0; transform: translate(calc(-50% - 46vw), -50%) scale(.5); }\n#pa .pa-chord[data-slot=\"2\"] { opacity: 0; transform: translate(calc(-50% + 62vw), -50%) scale(.3); }\n#pa .pa-chord[data-slot=\"gone\"] { opacity: 0; transform: translate(calc(-50% - 46vw), -50%) scale(.5); transition: none; }\n#pa .pa-chord[data-slot=\"far\"] { opacity: 0; transform: translate(calc(-50% + 62vw), -50%) scale(.3); transition: none; }\n/* lean back just before the change lands */\n#pa .pa-wind .pa-chord { transition-duration: .09s; transition-timing-function: cubic-bezier(.2, .7, .3, 1); }\n#pa .pa-wind .pa-chord[data-slot=\"0\"] { transform: translate(calc(-50% + 1.6vw), -50%) scale(1) rotate(-2deg); }\n#pa .pa-wind .pa-chord[data-slot=\"1\"] { transform: translate(calc(-50% + 37.5vw), -50%) scale(.36); }\n\n/* intro / instrumental / outro: a sticker where the chord would be */\n#pa .pa-label:not(:empty) {\n  position: absolute; z-index: 2; left: 50%; top: 38%; transform: translate(-50%, -50%) rotate(-4deg);\n  padding: 10px 26px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper);\n  font: 800 clamp(18px, 3.4vh, 30px) var(--pa-font); letter-spacing: .02em; text-transform: lowercase;\n  animation: pa-label 3s ease-in-out infinite;\n}\n@keyframes pa-label { 0%, 100% { transform: translate(-50%, -50%) rotate(-4deg); } 50% { transform: translate(-50%, -50%) rotate(-1deg); } }\n#pa .pa-bar { position: absolute; left: 50%; top: calc(38% + min(20vh, 13vw)); width: min(34vw, 420px); height: 10px; transform: translateX(-50%); background: var(--pa-line); border-radius: 999px; overflow: hidden; }\n#pa .pa-bar i { display: block; height: 100%; border-radius: 999px; background: var(--pa-loud); transform-origin: left center; transform: scaleX(0); }\n\n/* lyrics: the line being sung, popped in when the singer starts it; the next line quiet underneath.\n   Before the lyric pass lands, the current chord's syllables are lit instead (the fallback). */\n#pa .pa-lyrics { position: absolute; left: 50%; top: calc(38% + min(20vh, 13vw) + 40px); transform: translateX(-50%); width: min(94vw, 1200px); text-align: center; font-family: var(--pa-thai); }\n#pa .pa-line { font-size: clamp(26px, 5.6vh, 58px); font-weight: 700; line-height: 1.45; white-space: pre-wrap; min-height: 1.45em; color: var(--pa-ink); transition: opacity .2s; }\n#pa .pa-line .pa-sung { color: var(--pa-ink); }\n#pa .pa-line b { font-weight: 700; color: var(--pa-loud); }\n#pa .pa-line .pa-later { color: #6a6a6f; }\n#pa .pa-line.pa-pop { animation: pa-linepop .28s cubic-bezier(.3, 1.4, .5, 1) both; }\n#pa .pa-line.pa-soon { opacity: .4; }\n@keyframes pa-linepop { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }\n#pa .pa-line2 { margin-top: 10px; font-size: clamp(16px, 3vh, 28px); font-weight: 600; color: #3f3f44; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n/* controls: two white pill groups, bottom left */\n#pa .pa-controls { position: absolute; left: 20px; bottom: 20px; gap: 10px; align-items: center; flex-wrap: wrap; max-width: calc(100% - 380px); }\n#pa .pa-group { display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 999px; background: var(--pa-card); box-shadow: var(--pa-shadow); }\n#pa .pa-group button { min-height: 44px; min-width: 48px; padding: 0 14px; border-radius: 999px; font-size: 16px; font-weight: 800; transition: transform .25s var(--pa-spring), background .15s; }\n#pa .pa-group button:hover { background: var(--pa-line); transform: translateY(-1px); }\n#pa .pa-group button:active { transform: scale(.94); }\n#pa .pa-group .pa-play { background: var(--pa-ink); color: var(--pa-paper); min-width: 56px; }\n#pa .pa-group .pa-play:hover { background: var(--pa-ink); }\n#pa .pa-offset { padding: 0 6px; font-size: 13px; font-weight: 700; color: var(--pa-grey); font-variant-numeric: tabular-nums; white-space: nowrap; }\n#pa .pa-hint {\n  position: absolute; right: 40px; bottom: 214px; padding: 8px 16px; border-radius: 999px; background: var(--pa-loud); color: #111;\n  font-weight: 800; transform: rotate(4deg); animation: pa-hint 3s ease-in-out infinite;\n}\n@keyframes pa-hint { 0%, 100% { transform: rotate(4deg); } 50% { transform: rotate(1deg) translateY(-3px); } }\n#pa .pa-toast { position: absolute; left: 50%; top: 22px; transform: translate(-50%, -8px); padding: 8px 16px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper); font-size: 14px; font-weight: 700; opacity: 0; transition: opacity .15s, transform .25s var(--pa-spring); pointer-events: none; z-index: 3; }\n#pa .pa-toast.pa-show { opacity: 1; transform: translate(-50%, 0); }\n#pa .pa-video { position: absolute; right: 20px; bottom: 20px; width: 320px; height: 180px; border-radius: 22px; overflow: hidden; background: #000; box-shadow: var(--pa-shadow); }\n#pa .pa-video iframe { width: 100%; height: 100%; border: 0; display: block; }\n@media (max-width: 760px) {\n  #pa .pa-video { width: 224px; height: 126px; border-radius: 16px; }\n  #pa .pa-hint { right: 24px; bottom: 160px; }\n  #pa .pa-controls { left: 12px; right: 12px; bottom: 156px; max-width: none; }\n}\n";
document.head.appendChild(s);
})();
// Chord-letter -> Roman-numeral conversion. Pure functions, no DOM.
// Loaded before content.js (shared content-script scope) and by test.js in Node.

var ChordTheory = (function () {
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  // semitones above the tonic -> [accidental, scale-step index]
  var MAJOR_MAP = {
    0: ['', 0], 1: ['b', 1], 2: ['', 1], 3: ['b', 2], 4: ['', 2], 5: ['', 3],
    6: ['b', 4], 7: ['', 4], 8: ['b', 5], 9: ['', 5], 10: ['b', 6], 11: ['', 6]
  };
  // natural minor as the reference scale
  var MINOR_MAP = {
    0: ['', 0], 1: ['b', 1], 2: ['', 1], 3: ['', 2], 4: ['#', 2], 5: ['', 3],
    6: ['b', 4], 7: ['', 4], 8: ['', 5], 9: ['#', 5], 10: ['', 6], 11: ['#', 6]
  };

  function pitchClass(letter, acc) {
    var pc = PC[letter.toUpperCase()];
    if (pc === undefined) return null;
    if (acc === '#' || acc === '♯') pc += 1;
    if (acc === 'b' || acc === '♭') pc -= 1;
    return (pc + 12) % 12;
  }

  // "Key G", "Key F#", "Key Bb", "Key Am", "G#m" -> {tonic, minor}
  function parseKey(text) {
    if (!text) return null;
    var m = String(text).match(/([A-G])([#b♯♭]?)\s*(m(?!aj)|min|minor)?/);
    if (!m) return null;
    return { tonic: pitchClass(m[1], m[2]), minor: !!m[3] };
  }

  // "F#m7b5/C#" -> {root, quality, bass} or null if it isn't a chord
  function parseChord(text) {
    var t = String(text).trim();
    var m = t.match(/^([A-G])([#b♯♭]?)([^/\s]*)(?:\/([A-G])([#b♯♭]?))?$/);
    if (!m) return null;
    var q = m[3];
    // reject anything with junk letters in the quality (e.g. words)
    if (q && !/^(maj|ma|M|min|mi|m|dim|aug|sus|add|o|ø|\+|-|°|\d|b|#|♭|♯|\(|\)|,|Δ)*$/.test(q)) return null;
    return {
      root: pitchClass(m[1], m[2]),
      quality: q,
      bass: m[4] ? pitchClass(m[4], m[5]) : null
    };
  }

  // quality string -> {minor, suffix}  (suffix is shown after the numeral)
  function splitQuality(q) {
    if (/^(maj|ma|M|Δ)/.test(q)) {
      // Cmaj7, CM7, CΔ7  (a bare "M"/"maj" = plain major)
      var rest = q.replace(/^(maj|ma|M|Δ)/, '');
      return { minor: false, suffix: rest ? 'maj' + rest : '' };
    }
    if (/^(m7b5|m7-5|ø)/.test(q)) return { minor: true, suffix: 'ø7' + q.replace(/^(m7b5|m7-5|ø7?)/, '') };
    if (/^(dim|o|°)/.test(q)) return { minor: true, suffix: '°' + q.replace(/^(dim|o|°)/, '') };
    if (/^(aug|\+)/.test(q)) return { minor: false, suffix: '+' + q.replace(/^(aug|\+)/, '') };
    if (/^(min|mi|m|-)/.test(q)) return { minor: true, suffix: q.replace(/^(min|mi|m|-)/, '') };
    return { minor: false, suffix: q };
  }

  function degreeName(semis, key) {
    var map = key.minor ? MINOR_MAP : MAJOR_MAP;
    var d = map[(semis % 12 + 12) % 12];
    return { acc: d[0], step: d[1] };
  }

  // chord text + key -> numeral string ("vi7", "V/3", "bVII") or null
  function toNumeral(chordText, key) {
    if (!key || key.tonic === null) return null;
    var c = parseChord(chordText);
    if (!c || c.root === null) return null;
    var d = degreeName(c.root - key.tonic, key);
    var q = splitQuality(c.quality);
    var roman = ROMAN[d.step];
    if (q.minor) roman = roman.toLowerCase();
    var out = d.acc + roman + q.suffix;
    if (c.bass !== null && c.bass !== c.root) {
      var b = degreeName(c.bass - key.tonic, key);
      out += '/' + b.acc + (b.step + 1); // bass as a scale-degree number
    }
    return out;
  }

  // Fallback when the page shows no key: best-fitting major key for a chord list.
  function guessKey(chords) {
    var best = null, bestScore = -1;
    for (var k = 0; k < 12; k++) {
      var score = 0;
      chords.forEach(function (t, i) {
        var c = parseChord(t);
        if (!c) return;
        var s = (c.root - k + 12) % 12;
        var q = splitQuality(c.quality);
        var diatonic = q.minor ? [2, 4, 9, 11].indexOf(s) >= 0 : [0, 5, 7].indexOf(s) >= 0;
        if (diatonic) score += 2;
        if (s === 0 && !q.minor) score += 1;
        if (i === 0 && s === 0) score += 1;
      });
      if (score > bestScore) { bestScore = score; best = k; }
    }
    return best === null ? null : { tonic: best, minor: false };
  }

  return { parseKey: parseKey, parseChord: parseChord, toNumeral: toNumeral, guessKey: guessKey };
})();



// Overlays Roman-numeral chord names on dochord.com song pages.
// The site's own chord text is left untouched (its transpose JS keeps working);
// we hide it with CSS and show data-rn through ::after.

(function () {
  var CHORD_SEL = 'span.c_chord';
  var KEY_SEL = '.single-key__select-label';
  var settings = { mode: 'numeral' }; // 'numeral' | 'both' | 'off'
  var scheduled = false;

  function currentKey(chords) {
    var label = document.querySelector(KEY_SEL);
    var key = label ? ChordTheory.parseKey(label.textContent) : null;
    if (key && key.tonic !== null) return { key: key, guessed: false };
    var g = ChordTheory.guessKey(chords.map(function (el) { return el.textContent; }));
    return { key: g, guessed: true };
  }

  // A "Chord :" row in dochord's own settings panel, built from the site's
  // "View :" row classes so it inherits their look.
  var MODES = [
    { mode: 'numeral', glyph: 'IV', text: 'Numeral', title: 'แสดงคอร์ดเป็นตัวเลขโรมัน' },
    { mode: 'both', glyph: 'IV<sub>F</sub>', text: 'Both', title: 'ตัวเลขโรมัน + ชื่อคอร์ด' },
    { mode: 'off', glyph: 'F', text: 'Letter', title: 'ชื่อคอร์ดแบบเดิม' }
  ];

  function setMode(mode) {
    settings.mode = mode;
    if (hasChromeStorage()) chrome.storage.sync.set({ mode: mode });
    else try { localStorage.setItem('rn-mode', mode); } catch (e) {}
    schedule();
  }

  function ensureToggle() {
    var row = document.getElementById('rn-toggle');
    if (!row) {
      var key = document.querySelector('.single-key');
      if (!key) return;
      row = document.createElement('div');
      row.id = 'rn-toggle';
      row.className = 'single-action';
      row.innerHTML =
        '<div class="single-action-view"><div class="single-action-view-title">Chord :</div>' +
        '<div class="single-action-view-list">' +
        MODES.map(function (m) {
          return '<a class="single-action-view-item" href="javascript:;" data-rn-set="' + m.mode +
            '" title="' + m.title + '"><div class="single-action-view-item__icon rn-glyph">' + m.glyph +
            '</div><div class="single-action-view-item__text">' + m.text + '</div></a>';
        }).join('') + '</div></div>';
      row.addEventListener('click', function (e) {
        var a = e.target.closest('[data-rn-set]');
        if (a) setMode(a.getAttribute('data-rn-set'));
      });
      key.insertAdjacentElement('afterend', row);
    }
    row.querySelectorAll('[data-rn-set]').forEach(function (a) {
      a.classList.toggle('rn-on', a.getAttribute('data-rn-set') === settings.mode);
    });
  }

  function render() {
    scheduled = false;
    var root = document.documentElement;
    root.setAttribute('data-rn-mode', settings.mode);
    ensureToggle();
    var chords = Array.prototype.slice.call(document.querySelectorAll(CHORD_SEL));
    if (!chords.length) return;
    var info = currentKey(chords);
    // follow the site's text-size control: numeral size = the lyric line's size
    var p = chords[0].parentElement;
    if (p) root.style.setProperty('--rn-size', getComputedStyle(p).fontSize);
    chords.forEach(function (el) {
      var rn = settings.mode === 'off' ? null : ChordTheory.toNumeral(el.textContent, info.key);
      if (rn) {
        if (el.getAttribute('data-rn') !== rn) el.setAttribute('data-rn', rn);
        if (el.getAttribute('data-rn-letter') !== el.textContent.trim()) el.setAttribute('data-rn-letter', el.textContent.trim());
      } else if (el.hasAttribute('data-rn')) {
        el.removeAttribute('data-rn');
      }
    });
    root.toggleAttribute('data-rn-guessed', !!info.guessed);
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(render, 30);
  }

  // Re-render when the site rewrites chord text (transpose) or the key label.
  // Only text/child changes are watched, so our own attribute writes don't loop.
  // Kill Google's "watch an ad to continue" wall the moment it appears.
  function killAdWall() {
    var wall = document.querySelectorAll('.fc-message-root, .fc-monetization-dialog-container');
    if (!wall.length) return;
    wall.forEach(function (el) { el.remove(); });
    document.body.style.setProperty('overflow', 'auto', 'important');
  }

  new MutationObserver(function () { killAdWall(); schedule(); }).observe(document.documentElement, {
    childList: true, characterData: true, subtree: true
  });

  function hasChromeStorage() {
    return typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync;
  }
  // userscript build (iPad / Android): no chrome.storage, remember the mode per site instead
  if (!hasChromeStorage()) {
    try { settings.mode = localStorage.getItem('rn-mode') || 'numeral'; } catch (e) {}
  }
  if (hasChromeStorage()) {
    chrome.storage.sync.get({ mode: 'numeral' }, function (s) { settings = s; schedule(); });
    chrome.storage.onChanged.addListener(function (ch) {
      if (ch.mode) { settings.mode = ch.mode.newValue; schedule(); }
    });
  }
  schedule();
})();

// Play-along mode for dochord.com song pages.
//  - Chrome extension (PC): talks to the local helper, which analyses new songs.
//  - Userscript (iPad/Android): REMOTE mode — reads timings the PC already published to
//    github.com/pratpuang/chord-timings. New songs have to be opened once on the PC first.
// A "Play :" row under the Chord row opens a full-screen carousel: the current chord huge in the
// middle, the next one dimmed beside it, sliding in on the recording's actual chord changes.
// Timings come from helper/server.py, which lines dochord's own chord list up with the YouTube audio.
// Spec: PLAY-ALONG-SPEC.md.

(function () {
  // Only OUR extension counts: the iPad "Userscripts" app runs scripts inside its own Safari extension,
  // where a chrome.runtime exists but belongs to that app.
  var REMOTE = true;
  try { REMOTE = chrome.runtime.getManifest().name !== 'Chord Numerals'; } catch (e) {}
  var PUBLISHED = 'https://raw.githubusercontent.com/pratpuang/chord-timings/main/timings/';
  var songId = (location.pathname.match(/^\/(\d+)\/?$/) || [])[1];
  if (!songId) return;

  var STORE = 'pa:' + songId;
  var YT = 'https://www.youtube.com';
  var ui = null;           // overlay elements
  var play = null;         // running session
  var pollTimer = null;

  // ---------- helpers ----------
  function helper(path, method, body) {
    return new Promise(function (res) {
      try {
        chrome.runtime.sendMessage({ type: 'pa', path: path, method: method, body: body }, function (r) {
          res(chrome.runtime.lastError || !r ? { ok: false, offline: true } : r);
        });
      } catch (e) { res({ ok: false, offline: true }); }  // extension reloaded under the page
    });
  }
  function storeGet() {
    return new Promise(function (res) {
      if (REMOTE) { try { res(JSON.parse(localStorage.getItem(STORE))); } catch (e) { res(null); } return; }
      chrome.storage.local.get(STORE, function (o) { res(o[STORE] || null); });
    });
  }
  function storeSet(v) {
    if (REMOTE) { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) {} return; }
    var o = {}; o[STORE] = v; chrome.storage.local.set(o);
  }
  // timings the PC published (null if this song was never analysed)
  function fetchPublished() {
    return fetch(PUBLISHED + songId + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDur(s) { return s ? Math.floor(s / 60) + ':' + ('0' + Math.round(s % 60)).slice(-2) : ''; }

  // dochord's chord list in page order, repeats of the same chord merged (G G Em Em -> G Em):
  // a "change" to the same chord isn't a change you play.
  function readChords() { return readSheet().chords; }

  // The sheet as lyrics: every chord span sits right before the syllable it lands on.
  // -> chords (merged as above), lines [{text}], pos[i] = [line index, char offset] of chord i.
  function readSheet() {
    var chords = [], pos = [], lines = [], lineOf = new Map();
    function lineFor(span) {
      var p = span.matches('p') ? span : (span.closest('p, li, div') || span.parentNode);
      if (lineOf.has(p)) return lineOf.get(p);
      var text = '', at = new Map();
      (function walk(n) {
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) text += c.data;
          else if (c.nodeType === 1 && c.matches('span.c_chord')) at.set(c, text.length);
          else if (c.nodeType === 1) walk(c);
        }
      })(p);
      var rec = { i: lines.length, text: text.replace(/\s+$/, ''), at: at };
      lines.push(rec);
      lineOf.set(p, rec);
      return rec;
    }
    // every lyric line, chords or not: lines with no chord are still sung (and the speech model
    // needs the whole text, or it squeezes the gaps)
    var c0 = document.querySelector('span.c_chord');
    var box = c0 && (c0.closest('.single-entry-content-cord') || c0.closest('blockquote, article') || document.body);
    if (box) {
      var ps = box.querySelectorAll('p.cv-th');
      (ps.length ? ps : box.querySelectorAll('p')).forEach(function (p) { lineFor(p); });
    }
    document.querySelectorAll('span.c_chord').forEach(function (e) {
      var t = e.textContent.trim();
      if (!t || t === chords[chords.length - 1]) return;
      var ln = lineFor(e);
      chords.push(t);
      pos.push([ln.i, ln.at.has(e) ? ln.at.get(e) : 0]);
    });
    return { chords: chords, pos: pos, lines: lines.map(function (l) { return l.text; }) };
  }
  // a line worth showing as lyrics (not "INTRO : | | |" or a bare bar line)
  function lyricText(t) {
    var s = (t || '').replace(/^\s*(intro|outro|solo|instru\w*|ending|interlude|hook|riff)\s*:?/i, '')
      .replace(/[|()\[\]:*]/g, ' ');
    return /[\u0E01-\u0E4Ea-z]/i.test(s) ? t : '';
  }
  function currentKey(chords) {
    var label = document.querySelector('.single-key__select-label');
    var k = label ? ChordTheory.parseKey(label.textContent) : null;
    if (k && k.tonic !== null) return { key: k, text: label.textContent.replace(/key/i, '').trim(), guessed: false };
    var g = ChordTheory.guessKey(chords);
    return { key: g, text: '', guessed: true };
  }
  // "คอร์ดเพลง ซมซาน โลโซ | dochord.com" -> "ซมซาน โลโซ" (title + artist: what YouTube search wants)
  function songTitle() {
    return document.title.split('|')[0].replace(/คอร์ดเพลง/g, '').replace(/\s+/g, ' ').trim();
  }
  function pageVideoId() {
    var re = /(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/;
    var nodes = document.querySelectorAll('iframe[src], iframe[data-src], a[href*="youtu"], [data-src*="youtu"], [data-id]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var m = re.exec(n.getAttribute('src') || n.getAttribute('data-src') || n.getAttribute('href') || '');
      if (m) return m[1];
      if (n.classList.contains('perfmatters-lazy-youtube') && /^[\w-]{11}$/.test(n.getAttribute('data-id') || '')) return n.getAttribute('data-id');
    }
    return null;
  }

  // ---------- the "Play :" row ----------
  function ensureButton() {
    if (document.getElementById('pa-row')) return;
    var anchor = document.getElementById('rn-toggle');
    if (!anchor || !document.querySelector('span.c_chord')) return;
    var row = el('div', 'single-action');
    row.id = 'pa-row';
    row.innerHTML = '<div class="single-action-view"><div class="single-action-view-title">Play :</div>' +
      '<div class="single-action-view-list"><a class="single-action-view-item rn-on" href="#" id="pa-open" title="เล่นตามเพลง">' +
      '<div class="single-action-view-item__icon rn-glyph">&#9654;</div>' +
      '<div class="single-action-view-item__text">Play along</div></a></div></div>';
    row.querySelector('#pa-open').addEventListener('click', function (e) { e.preventDefault(); open(); });
    anchor.insertAdjacentElement('afterend', row);
  }
  new MutationObserver(ensureButton).observe(document.documentElement, { childList: true, subtree: true });
  ensureButton();

  // ---------- overlay ----------
  function buildUI() {
    var root = el('div', 'pa');
    root.id = 'pa';
    root.tabIndex = -1;
    root.innerHTML =
      '<div class="pa-top"><span class="pa-key"></span><span class="pa-title"></span>' +
      '<button class="pa-x" title="Close (Esc)">&#10005;</button></div>' +
      '<div class="pa-setup"><p class="pa-msg"></p><div class="pa-results"></div>' +
      '<form class="pa-url"><input type="text" placeholder="…or paste a YouTube link" spellcheck="false">' +
      '<button type="submit">Use</button></form></div>' +
      '<div class="pa-stage"><div class="pa-label"></div><div class="pa-track"></div>' +
      '<div class="pa-bar"><i></i></div>' +
      '<div class="pa-lyrics"><div class="pa-line"></div><div class="pa-line2"></div></div></div>' +
      '<div class="pa-controls">' +
      '<div class="pa-group"><button data-pa="back" title="Back 5s (←)">&#8722;5</button>' +
      '<button data-pa="toggle" class="pa-play" title="Play / pause (space)">&#9654;&#xFE0E;</button>' +
      '<button data-pa="fwd" title="Forward 5s (→)">+5</button></div>' +
      '<div class="pa-group"><button data-pa="early" title="Chords earlier ([)">&#8722;</button>' +
      '<span class="pa-offset">timing 0.0s</span>' +
      '<button data-pa="late" title="Chords later (])">+</button></div></div>' +
      '<div class="pa-hint">tap the video to start &#8600;</div>' +
      '<div class="pa-toast"></div><div class="pa-video"></div>';
    document.body.appendChild(root);
    ui = {
      root: root, key: root.querySelector('.pa-key'), title: root.querySelector('.pa-title'),
      msg: root.querySelector('.pa-msg'), results: root.querySelector('.pa-results'),
      form: root.querySelector('.pa-url'), input: root.querySelector('.pa-url input'),
      track: root.querySelector('.pa-track'), label: root.querySelector('.pa-label'),
      bar: root.querySelector('.pa-bar i'), toast: root.querySelector('.pa-toast'),
      line: root.querySelector('.pa-line'), line2: root.querySelector('.pa-line2'),
      offset: root.querySelector('.pa-offset'), playBtn: root.querySelector('.pa-play'),
      video: root.querySelector('.pa-video')
    };
    root.querySelector('.pa-x').addEventListener('click', close);
    ui.form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = /(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(ui.input.value) || /^([\w-]{11})$/.exec(ui.input.value.trim());
      if (m) analyse(m[1]); else setMsg('That doesn’t look like a YouTube link.');
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-vid]');
      if (b) analyse(b.getAttribute('data-vid'));
      if (e.target.closest('[data-retry]')) setup();
      var c = e.target.closest('[data-pa]');
      if (c && play) control(c.getAttribute('data-pa'));
    });
  }
  function setState(s) { ui.root.setAttribute('data-state', s); }
  function setMsg(html) { ui.msg.innerHTML = html; }

  function loadFonts() {
    if (document.getElementById('pa-fonts')) return;
    var allo = REMOTE ? 'https://raw.githubusercontent.com/pratpuang/chord-timings/main/fonts/AlloVariableFriendly.woff2'
      : chrome.runtime.getURL('fonts/AlloVariableFriendly.woff2');
    var st = el('style');
    st.id = 'pa-fonts';
    st.textContent = '@font-face{font-family:"PA Allo";src:url("' + allo + '") format("woff2");font-weight:100 900;font-display:swap}';
    document.head.appendChild(st);
    var link = el('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }

  function open() {
    loadFonts();
    if (!ui) buildUI();
    ui.root.classList.add('pa-on');
    document.documentElement.classList.add('pa-lock');
    window.addEventListener('keydown', onKey, true);
    var chords = readChords();
    var k = currentKey(chords);
    ui.key.textContent = k.key ? 'Key ' + (k.text || '?') + (k.guessed ? ' (guessed)' : '') : '';
    ui.title.textContent = songTitle();
    storeGet().then(function (rec) {
      if (rec && rec.n === chords.length && rec.times) {
        start(rec);
        if (!rec.refined || rec.kara === undefined) upgrade(rec);
      }
      else if (REMOTE) remoteLoad(chords);
      else setup();
    });
    ui.root.focus();
  }

  function close() {
    stopPlay();
    clearTimeout(pollTimer);
    if (!ui) return;
    ui.root.classList.remove('pa-on');
    document.documentElement.classList.remove('pa-lock');
    window.removeEventListener('keydown', onKey, true);
  }

  // ---------- iPad / userscript: play what the PC published ----------
  function remoteLoad(chords) {
    setState('loading');
    setMsg('Loading…');
    fetchPublished().then(function (d) {
      if (d && d.times && d.times.length === chords.length) {
        var rec = { video_id: d.video_id, n: d.times.length, times: d.times, ends: d.ends, offset: 0, refined: !!d.refined, kara: d.karaoke, klines: d.lines };
        storeSet(rec);
        start(rec);
      } else if (d) {
        setMsg('The chord sheet changed since your PC analysed it.<br><small>Open this song on your PC and hit Play along once to redo it.</small>');
      } else {
        setMsg('Not analysed yet.<br><small>Open this song on your PC and hit Play along once — it shows up here a minute later.</small>');
      }
    });
  }

  // ---------- picking a video + analysing ----------
  function setup(note) {
    stopPlay();
    setState('setup');
    ui.results.innerHTML = '';
    setMsg('Checking the helper…');
    helper('/health').then(function (r) {
      if (!r.ok) {
        setMsg('The helper isn’t running. Double-click <b>start-helper.bat</b> in ' +
          '<code>Projects/chord-numerals/helper</code>, then <a href="#" data-retry>try again</a>.');
        return;
      }
      setMsg(note || 'Which recording? Pick the version you’ll play along to.');
      var own = pageVideoId();
      var list = [];
      if (own) list.push({ id: own, title: 'The video on this dochord page', channel: '', duration: null });
      renderResults(list, true);
      helper('/search?q=' + encodeURIComponent(songTitle())).then(function (s) {
        var found = (s.ok && s.data.results) || [];
        renderResults(list.concat(found.filter(function (x) { return x.id !== own; })), false);
        if (!found.length && !own) setMsg('No YouTube results for this title — paste a link below.');
      });
    });
  }
  function renderResults(list, searching) {
    ui.results.innerHTML = list.map(function (v) {
      return '<button class="pa-pick" data-vid="' + esc(v.id) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt="">' +
        '<span><b>' + esc(v.title || v.id) + '</b><small>' + esc([v.channel, fmtDur(v.duration)].filter(Boolean).join(' · ')) +
        '</small></span></button>';
    }).join('') + (searching ? '<p class="pa-searching">searching YouTube…</p>' : '');
  }

  function analyse(videoId) {
    setState('loading');
    ui.results.innerHTML = '';
    setMsg('Starting…');
    var sheet = readSheet(), chords = sheet.chords;
    helper('/analyze', 'POST', { song_id: songId, video_id: videoId, chords: chords,
      lines: sheet.lines, pos: sheet.pos }).then(function (r) {
      if (!r.ok) { fail(r.offline ? 'The helper stopped responding.' : (r.data && r.data.error) || 'Couldn’t start.'); return; }
      poll(videoId, chords.length);
    });
  }
  function poll(videoId, n) {
    helper('/status/' + songId).then(function (r) {
      if (!r.ok) { fail('The helper stopped responding.'); return; }
      var s = r.data;
      if (s.state === 'done' || s.state === 'refining') {
        var rec = { video_id: videoId, n: n, times: s.result.times, ends: s.result.ends, offset: 0, refined: !!s.result.refined, kara: s.result.karaoke, klines: s.result.lines };
        storeSet(rec);
        start(rec);
        if (s.state === 'refining') pollTimer = setTimeout(function () { refinePoll(videoId, n); }, 5000);
      } else if (s.state === 'error') {
        fail(esc(s.msg));
      } else {
        setMsg((s.state === 'downloading' ? 'Downloading the audio…' : 'Lining the chords up with the recording…') +
          '<br><small>about a minute, once per song</small>');
        pollTimer = setTimeout(function () { poll(videoId, n); }, 1500);
      }
    });
  }
  // the lyric pass takes minutes; swap its timings in live when it lands
  function refinePoll(videoId, n) {
    helper('/status/' + songId).then(function (r) {
      if (!r.ok || !play || play.rec.video_id !== videoId) return;
      var s = r.data;
      if (s.state === 'refining') { pollTimer = setTimeout(function () { refinePoll(videoId, n); }, 5000); return; }
      if (s.state === 'done' && s.result && s.result.times.length === n) swapIn(s.result);
    });
  }
  function swapIn(d) {
    if (!play || !d.refined) return;
    play.rec.times = d.times;
    play.rec.ends = d.ends;
    play.rec.refined = true;
    play.rec.kara = d.karaoke;
    play.rec.klines = d.lines;
    storeSet(play.rec);
    play.kara = buildKara(play.rec, play.sheet);
    play.kline = null;
    play.shown = null;
    toast(play.kara ? 'lyrics now follow the singing' : 'timing tightened with beats + lyrics');
  }
  // a song timed before the slow pass existed: PC asks the helper to refine it, iPad checks GitHub
  function upgrade(rec) {
    if (REMOTE) {
      fetchPublished().then(function (d) {
        if (d && d.refined && d.karaoke !== undefined && d.video_id === rec.video_id && d.times.length === rec.n) swapIn(d);
      });
      return;
    }
    var sheet = readSheet();
    helper('/analyze', 'POST', { song_id: songId, video_id: rec.video_id, chords: sheet.chords,
      lines: sheet.lines, pos: sheet.pos }).then(function (r) {
      if (!r.ok) return;
      if (r.data.state === 'refining') pollTimer = setTimeout(function () { refinePoll(rec.video_id, rec.n); }, 5000);
      else helper('/status/' + songId).then(function (st) {
        if (st.ok && st.data.result && st.data.result.refined && st.data.result.times.length === rec.n) swapIn(st.data.result);
      });
    });
  }
  function fail(why) {
    setup('Didn’t work: ' + why + '<br>Pick another version or paste a link.');
  }

  // ---------- performance ----------
  function start(rec) {
    stopPlay();
    setState('play');
    var chords = readChords();
    var k = currentKey(chords);
    var mode = document.documentElement.getAttribute('data-rn-mode') || 'numeral';
    ui.track.innerHTML = '';
    var sheet = readSheet();
    var items = chords.map(function (c) {
      var rn = k.key ? ChordTheory.toNumeral(c, k.key) : null;
      var main = mode === 'off' || !rn ? c : rn;
      var sub = mode === 'both' && rn ? c : '';
      var d = el('div', 'pa-chord', '<span class="pa-main">' + split(main) + '</span>' +
        (sub ? '<span class="pa-sub">' + esc(sub) + '</span>' : ''));
      if (main.length > 7) d.classList.add('pa-xlong');          // bVIImaj7/3 shouldn't hit the next chord
      else if (main.length > 4) d.classList.add('pa-long');
      ui.track.appendChild(d);
      return d;
    });

    var frame = el('iframe');
    frame.allow = 'autoplay; encrypted-media';
    frame.src = YT + '/embed/' + rec.video_id + '?enablejsapi=1&playsinline=1&rel=0&autoplay=1&origin=' +
      encodeURIComponent(location.origin);
    ui.video.innerHTML = '';
    ui.video.appendChild(frame);
    ui.root.classList.remove('pa-started');

    play = {
      sheet: sheet, rec: rec, items: items, frame: frame, t: 0, at: 0, state: -1, rate: 1, ready: false,
      offset: rec.offset || 0, shown: null, wind: false, raf: 0, hello: 0, kline: null
    };
    play.kara = buildKara(rec, sheet);
    showOffset();
    window.addEventListener('message', onYT);
    // the iframe only starts reporting time after it hears "listening"
    play.hello = setInterval(function () {
      if (!play || play.ready) return;
      post({ event: 'listening', id: 'pa', channel: 'widget' });
    }, 250);
    tick();
  }

  function post(o) {
    if (play && play.frame.contentWindow) play.frame.contentWindow.postMessage(JSON.stringify(o), YT);
  }
  function cmd(func, args) { post({ event: 'command', func: func, args: args || [] }); }

  function onYT(e) {
    if (!play || e.origin !== YT || e.source !== play.frame.contentWindow) return;
    var d;
    try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    if (!d || !d.event) return;
    if (d.event === 'onReady') { play.ready = true; clearInterval(play.hello); }
    if (d.event === 'onStateChange' && typeof d.info === 'number') { play.state = d.info; play.at = performance.now(); }
    if (d.event === 'onError') {
      var code = d.info;
      fail(code === 101 || code === 150 ? 'this video won’t play outside YouTube.' : 'YouTube player error ' + code + '.');
      return;
    }
    var info = d.info;
    if (!info) return;
    play.ready = true;
    clearInterval(play.hello);
    if (typeof info.currentTime === 'number') { play.t = info.currentTime; play.at = performance.now(); }
    if (typeof info.playerState === 'number') { play.state = info.playerState; play.at = performance.now(); }
    if (typeof info.playbackRate === 'number') play.rate = info.playbackRate;
  }

  function clock() {
    if (!play) return 0;
    var t = play.t;
    if (play.state === 1) t += (performance.now() - play.at) / 1000 * play.rate;
    return t;
  }

  // index of the chord whose start is <= t (-1 = before the first)
  function find(times, t) {
    var lo = 0, hi = times.length - 1, ans = -1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (times[mid] <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return ans;
  }

  // "bVIImaj7/3" -> b + VII + (maj7/3): the degree is what you read, the quality rides small
  function split(t) {
    var m = /^([b#\u266d\u266f]?)([ivIV]+)(.*)$/.exec(t) || /^()([A-G][#b]?)(.*)$/.exec(t);
    if (!m) return esc(t);
    return (m[1] ? '<span class="pa-acc">' + esc(m[1]) + '</span>' : '') + esc(m[2]) +
      (m[3] ? '<span class="pa-q">' + esc(m[3]) + '</span>' : '');
  }

  var WIND = 0.09; // seconds of wind-up before each change
  var LEAD = 0.2;  // the slide takes this long and accelerates: start it early so it LANDS on the change

  function tick() {
    if (!play) return;
    var r = play.rec;
    var t = clock() + play.offset;
    var tt = t + (play.state === 1 ? LEAD : 0);
    var i = find(r.times, tt);
    var off = i < 0 || (r.ends && tt >= r.ends[i] && (i === r.times.length - 1 || tt < r.times[i + 1]));
    var key = i + (off ? 'o' : '');
    if (key !== play.shown) { layout(i, off); play.shown = key; }

    // progress toward the next change, and a short lean-back right before the slide starts
    var next = r.times[i + 1];
    var from = i < 0 ? 0 : (off ? r.ends[i] : r.times[i]);
    var frac = next == null ? 0 : Math.max(0, Math.min(1, (t - from) / (next - from)));
    ui.bar.style.transform = 'scaleX(' + frac + ')';
    var wind = next != null && play.state === 1 && next - tt < WIND && next - tt > 0;
    var playing = play.state === 1;
    if (playing !== play.playing) { play.playing = playing; ui.playBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;&#xFE0E;'; }
    if (wind !== play.wind) { ui.track.classList.toggle('pa-wind', wind); play.wind = wind; }
    if (play.state === 1 && !play.started) { play.started = true; ui.root.classList.add('pa-started'); }
    if (play.kara) karaoke(t);

    play.raf = requestAnimationFrame(tick);
  }

  // slot 0 = centre (current), 1 = next, -1 = just left, 2 = waiting offstage right
  function layout(i, off) {
    var n = play.items.length;
    ui.label.textContent = i < 0 ? 'intro' : (off ? (i === n - 1 ? 'outro' : 'instrumental') : '');
    ui.track.classList.toggle('pa-rest', off);
    for (var j = 0; j < n; j++) {
      var slot = off ? (j > i ? j - i : j - i - 1) : j - i;
      var e = play.items[j];
      var near = slot >= -1 && slot <= 2;
      e.setAttribute('data-slot', near ? String(slot) : (slot < 0 ? 'gone' : 'far'));
    }
    lyrics(i, off);
  }

  // current lyric line with this chord's syllables lit; the next sung line underneath
  function lyrics(i, off) {
    var sh = play.sheet;
    if (play.kara || !sh || !sh.pos.length) return;
    var li = i < 0 ? -1 : sh.pos[i][0];
    var cur = !off && li >= 0 ? lyricText(sh.lines[li]) : '';
    var a = cur ? sh.pos[i][1] : 0, done = false;
    if (cur && a >= cur.replace(/\s+$/, '').length) {
      // chord written at the END of a line (held last word / lead-in): show the line coming up
      for (li = li + 1, cur = ''; li < sh.lines.length && !cur; li++) cur = lyricText(sh.lines[li]);
      li--;
      ui.line.innerHTML = cur ? '<span class="pa-later">' + esc(cur) + '</span>' : '';
      cur = '';
      done = true;
    }
    if (cur) {
      var b = i + 1 < sh.pos.length && sh.pos[i + 1][0] === li ? sh.pos[i + 1][1] : cur.length;
      ui.line.innerHTML = '<span class="pa-sung">' + esc(cur.slice(0, a)) + '</span><b>' + esc(cur.slice(a, b)) +
        '</b><span class="pa-later">' + esc(cur.slice(b)) + '</span>';
    } else if (!done) ui.line.innerHTML = '';
    var nx = '';
    for (var k = li + 1; k < sh.lines.length && !nx; k++) nx = lyricText(sh.lines[k]);
    ui.line2.textContent = nx.replace(/\s+/g, ' ').trim();
  }

  // ---------- lyrics timed by when they're actually SUNG (helper's lyric pass) ----------
  // rec.kara = [[line, char, sec], ...] for every lyric letter. Words come from the browser's Thai
  // word breaker; a word starts when its first letter is sung and wipes until the next word.
  function buildKara(rec, sheet) {
    if (!rec || !rec.kara || !rec.kara.length || !rec.klines || !sheet) return null;
    if (rec.klines.join('\n') !== sheet.lines.join('\n')) return null;   // sheet edited since: positions are off
    var at = {};
    rec.kara.forEach(function (k) { (at[k[0]] || (at[k[0]] = {}))[k[1]] = k[2]; });
    var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'word' }) : null;
    var out = [];
    Object.keys(at).map(Number).sort(function (a, b) { return a - b; }).forEach(function (li) {
      var text = sheet.lines[li], times = at[li], parts = [];
      if (seg) { for (var it = seg.segment(text)[Symbol.iterator](), r = it.next(); !r.done; r = it.next()) parts.push(r.value); }
      else text.split(/(\s+)/).reduce(function (a, w) { parts.push({ segment: w, index: a, isWordLike: /\S/.test(w) }); return a + w.length; }, 0);
      var words = [];
      parts.forEach(function (p) {
        var t0 = null;
        for (var c = p.index; c < p.index + p.segment.length; c++) if (times[c] != null) { t0 = times[c]; break; }
        words.push({ text: p.segment, t0: p.isWordLike !== false ? t0 : null });
      });
      var timed = words.filter(function (w) { return w.t0 != null; });
      if (!timed.length) return;
      for (var w = 0; w < timed.length; w++) {
        var nx = timed[w + 1] ? timed[w + 1].t0 : timed[w].t0 + 0.8;
        timed[w].t1 = Math.min(nx, timed[w].t0 + 1.2);
        if (timed[w].t1 <= timed[w].t0) timed[w].t1 = timed[w].t0 + 0.15;
      }
      out.push({ li: li, start: timed[0].t0, end: timed[timed.length - 1].t1, words: words });
    });
    return out.length ? out : null;
  }
  // the lyric line pops in when the singer starts it (not when the chord changes), stays while it's
  // sung, then gives way to the next; a long gap shows the coming line dimmed
  var KLEAD = 0.25;   // pop a touch before the first word so you can read it as it's sung
  function karaoke(t) {
    var K = play.kara, tt = t + KLEAD, n = -1;
    for (var j = 0; j < K.length; j++) { if (K[j].start <= tt) n = j; else break; }
    var soon = n < 0 || (tt > K[n].end + 1.5 && K[n + 1]);
    var line = soon ? K[n + 1] || K[0] : K[n];
    if (play.kline !== line) {
      play.kline = line;
      ui.line.textContent = sheet2(line);
      ui.line.classList.remove('pa-pop');
      void ui.line.offsetWidth;
      ui.line.classList.add('pa-pop');
      var after = K[K.indexOf(line) + 1];
      ui.line2.textContent = after ? sheet2(after) : '';
    }
    ui.line.classList.toggle('pa-soon', !!soon);
  }
  function sheet2(k) { return play.sheet.lines[k.li].replace(/\s+/g, ' ').trim(); }
  function showOffset() {
    if (ui && play) ui.offset.textContent = 'timing ' + (play.offset > 0 ? '+' : '') + play.offset.toFixed(1) + 's';
  }

  function stopPlay() {
    if (!play) return;
    cancelAnimationFrame(play.raf);
    clearInterval(play.hello);
    window.removeEventListener('message', onYT);
    if (ui) { ui.video.innerHTML = ''; ui.track.classList.remove('pa-wind', 'pa-rest'); ui.label.textContent = ''; ui.line.innerHTML = ''; ui.line2.textContent = ''; }
    play = null;
  }

  function toast(text) {
    ui.toast.textContent = text;
    ui.toast.classList.add('pa-show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { ui.toast.classList.remove('pa-show'); }, 900);
  }

  function control(what) {
    if (what === 'toggle') cmd(play.state === 1 ? 'pauseVideo' : 'playVideo');
    else if (what === 'back' || what === 'fwd') {
      var to = Math.max(0, clock() + (what === 'back' ? -5 : 5));
      cmd('seekTo', [to, true]);
      play.t = to; play.at = performance.now();
    } else if (what === 'early' || what === 'late') {
      play.offset = Math.round((play.offset + (what === 'early' ? -0.1 : 0.1)) * 10) / 10;
      play.rec.offset = play.offset;
      storeSet(play.rec);
      showOffset();
    }
  }

  function onKey(e) {
    if (!ui || !ui.root.classList.contains('pa-on')) return;
    if (e.target === ui.input) { if (e.key === 'Escape') close(); return; }
    var k = e.key;
    if (k === 'Escape') { close(); }
    else if (!play) { return; }
    else if (k === ' ') control('toggle');
    else if (k === 'ArrowLeft') control('back');
    else if (k === 'ArrowRight') control('fwd');
    else if (k === '[') control('early');
    else if (k === ']') control('late');
    else { return; }
    e.preventDefault();
    e.stopPropagation();
  }
  // clicking the video hands keyboard focus to YouTube's iframe; take it back so the keys still work
  window.addEventListener('blur', function () {
    if (!play || !ui) return;
    setTimeout(function () { if (document.activeElement === play.frame) ui.root.focus(); }, 0);
  });
})();
