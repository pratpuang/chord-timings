// ==UserScript==
// @name         Chord Numerals
// @version      1.19.1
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
s.textContent = "/* numeral mode: hide the letter, show the numeral in the same spot */\nhtml[data-rn-mode=\"numeral\"] span.c_chord[data-rn],\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn] {\n  font-size: 0 !important;\n}\nhtml[data-rn-mode=\"numeral\"] span.c_chord[data-rn]::after,\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::after {\n  content: attr(data-rn);\n  font-size: var(--rn-size, 15px);\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n/* both mode: numeral, then the letter tucked in small as a subscript, no gap */\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::before {\n  content: attr(data-rn);\n  font-size: var(--rn-size, 15px);\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::after {\n  content: attr(data-rn-letter);\n  font-size: calc(var(--rn-size, 15px) * 0.6);\n  font-family: system-ui, sans-serif;\n  font-weight: 600;\n  letter-spacing: 0;\n  margin-left: 1px;\n  vertical-align: sub;\n  line-height: 0;\n  opacity: 0.7;\n}\n/* key had to be guessed from the chords: dotted underline as a warning */\nhtml[data-rn-guessed] span.c_chord[data-rn]::after {\n  text-decoration: underline dotted;\n}\n\n/* the on-page \"Chord :\" switch (uses dochord's View-row classes; these only add the selected state) */\n#rn-toggle .rn-glyph { color: #111; font: 700 15px Georgia, \"Times New Roman\", serif; line-height: 1; }\n#rn-toggle .rn-glyph sub { font: 600 9px system-ui, sans-serif; opacity: .7; }\n#rn-toggle .single-action-view-item { opacity: .5; }\n#rn-toggle .single-action-view-item.rn-on { opacity: 1; }\n#rn-toggle .single-action-view-item.rn-on .single-action-view-item__text { font-weight: 700; }\n\n/* Google Funding Choices \"watch an ad to continue\" wall: hide it and give scrolling back */\n.fc-message-root, .fc-monetization-dialog-container, .fc-dialog-overlay { display: none !important; }\nhtml body { overflow: auto !important; }\n\n/* ---- dochord ad boxes: the extension blocks the ad networks themselves (adblock-rules.json); this\n   hides whatever box is left behind, and on the iPad userscript it's the whole ad blocker ---- */\n.adsbygoogle, ins.adsbygoogle,\ndiv[id^=\"google_ads_iframe_\"], iframe[id^=\"google_ads_iframe_\"], [id^=\"div-gpt-ad\"], [id*=\"gpt-ad\" i],\n[id*=\"anymind\" i], [class*=\"anymind\" i], [id^=\"truvid\"], [class*=\"truvid\" i], [id*=\"trv-\" i], [class*=\"trv-\" i],\niframe[src*=\"klujo\"], .embedded-klujo, #embedded-klujo, iframe[src*=\"googlesyndication\"], iframe[src*=\"doubleclick\"],\niframe[src*=\"truvidplayer\"], [data-google-query-id], [id*=\"_ad_container\" i] {\n  display: none !important;\n}\n\n/* v1.14: chords that read at a glance - Allo, heavy, a size up on the words, coloured by what they do\n   (home = green, away = blue, tension = orange; same idea as play-along, darker for white paper) */\nhtml[data-rn-mode=\"numeral\"] span.c_chord[data-rn]::after,\nhtml[data-rn-mode=\"both\"] span.c_chord[data-rn]::before {\n  font-family: \"PA Allo\", Georgia, \"Times New Roman\", serif;\n  font-feature-settings: \"cv04\" 1;\n  font-weight: 900;\n  font-size: calc(var(--rn-size, 15px) * 1.3);\n  letter-spacing: 0;\n}\nhtml[data-rn-mode=\"off\"] span.c_chord { font-weight: 800 !important; font-size: calc(var(--rn-size, 15px) * 1.2) !important; }\nspan.c_chord[data-rn-fn=\"T\"] { color: #0f8a52 !important; }\nspan.c_chord[data-rn-fn=\"S\"] { color: #2361d1 !important; }\nspan.c_chord[data-rn-fn=\"D\"] { color: #d24f12 !important; }\n\n/* dochord's Full view: same heavy coloured chords (brighter set on its dark theme) */\n#cj1wrap .rn-full { font-family: \"PA Allo\", Georgia, serif !important; font-feature-settings: \"cv04\" 1; font-weight: 900 !important; }\n#cj1wrap .cj1a > i.rn-full { font-size: 1.02em !important; top: -1.18em !important; }\n#cj1wrap .rn-full sub { font: 600 .55em system-ui, sans-serif; opacity: .7; vertical-align: sub; line-height: 0; margin-left: 1px; }\n#cj1wrap .rn-full[data-rn-fn=\"T\"] { color: #0f8a52 !important; }\n#cj1wrap .rn-full[data-rn-fn=\"S\"] { color: #2361d1 !important; }\n#cj1wrap .rn-full[data-rn-fn=\"D\"] { color: #d24f12 !important; }\n#cj1wrap.cj1-dark .rn-full[data-rn-fn=\"T\"] { color: #5fd49a !important; }\n#cj1wrap.cj1-dark .rn-full[data-rn-fn=\"S\"] { color: #6fa9ff !important; }\n#cj1wrap.cj1-dark .rn-full[data-rn-fn=\"D\"] { color: #ff8a3d !important; }\n\n/* ---- v1.19 Theory: brackets with progression names over the chords (theoryview.js) ---- */\n#rn-theory .rn-glyph { color: #111; font: 900 12px/1 \"PA Allo\", system-ui, sans-serif; white-space: nowrap; }\n#rn-theory .single-action-view-item { opacity: .5; }\n#rn-theory .single-action-view-item.rn-on { opacity: 1; }\n#rn-theory .single-action-view-item.rn-on .single-action-view-item__text { font-weight: 700; }\n#rn-theory .rn-keys { display: none; }\n#rn-theory.rn-haskeys .rn-keys { display: flex; }\n\n/* room for the names above each chord line */\nhtml[data-th] .single-entry-content-cord p:has(span.c_chord) { padding-top: calc(20px + var(--th-pad, 0px)) !important; }\nhtml[data-th] .single-entry-content-cord p.th-tall { padding-top: calc(41px + var(--th-pad, 0px)) !important; }\nhtml[data-th] #cj1wrap .cj1p { padding-top: 1.75em; line-height: 2.75; }\nhtml[data-th] #cj1wrap .cj1s:has(b) { padding-top: 1.1em; line-height: 2.4; }\n\n.th-layer { --th-ink: #111; --th-paper: #fff; --th-alt: #7a35d8; position: absolute; left: 0; top: 0; z-index: 5; pointer-events: none; }\n.th-layer.th-page { width: 0; height: 0; }\n.th-layer.th-full { overflow: hidden; z-index: 1; }\n#cj1wrap.cj1-dark .th-layer { --th-ink: #f4f4f2; --th-paper: var(--cj-bg); --th-alt: #c39bff; }\n.th-layer .th-b { all: unset; box-sizing: border-box; position: absolute; height: var(--th-row); pointer-events: auto; cursor: pointer;\n  color: var(--th-ink); font: 800 calc(var(--th-row) * .8)/var(--th-row) \"PA Allo\", system-ui, sans-serif; white-space: nowrap; }\n/* fingers need more than a 15px strip */\n.th-layer .th-b::after { content: \"\"; position: absolute; inset: -6px -3px -4px; }\n.th-layer .th-prog::before { content: \"\"; position: absolute; left: 0; right: 0; top: 50%; bottom: 0; border: 2px solid currentColor; border-bottom: 0; border-radius: 5px 5px 0 0; }\n.th-layer .th-open::before { border-left: 0; border-top-left-radius: 0; }\n.th-layer .th-more::before { border-right: 0; border-top-right-radius: 0; }\n.th-layer .th-b span { position: relative; display: inline-block; vertical-align: top; overflow: hidden; text-overflow: ellipsis; }\n.th-layer .th-prog span { margin-left: 6px; padding: 0 3px; background: var(--th-paper); }\n.th-layer .th-chord { color: var(--th-alt); }\n.th-layer .th-b i { position: absolute; top: 100%; width: 6px; height: 6px; margin: 0 0 0 1px; border-radius: 50%; background: var(--th-alt); }\n.th-layer .th-key span { padding: 0 8px; border-radius: 99px; background: var(--th-ink); color: var(--th-paper); }\n.th-layer .th-open { opacity: .45; }\n.th-layer .th-maybe { opacity: .7; }\n.th-layer .th-maybe::before { border-style: dashed; }\n.th-layer .th-again { opacity: .28; }\n.th-layer .th-maybe.th-again { opacity: .2; }\n.th-layer .th-b:hover, .th-layer .th-b:focus-visible { opacity: 1; }\n.th-layer .th-b:focus-visible { outline: 2px solid var(--th-alt); outline-offset: 2px; border-radius: 4px; }\n\n.th-card { position: fixed; z-index: 2147483647; box-sizing: border-box; width: min(340px, calc(100vw - 20px)); max-height: calc(100vh - 20px); overflow: auto; padding: 16px 18px;\n  border-radius: 20px; background: #111; color: #f4f4f2; font: 500 14px/1.5 \"PA Allo\", Anuphan, system-ui, sans-serif; text-align: left; box-shadow: 0 10px 30px rgba(0, 0, 0, .22); animation: th-in .18s ease-out; }\n@keyframes th-in { from { opacity: 0; } }\n#cj1wrap.cj1-dark .th-card { background: #2a2a2e; }\n.th-card .th-t { display: block; font-size: 20px; font-weight: 900; line-height: 1.2; }\n.th-card .th-u { color: #ffb27a; font-size: 12px; font-weight: 700; }\n.th-card p { margin: 6px 0 0; color: inherit; font: inherit; }\n.th-card table { width: 100%; margin: 12px 0 0; border: 0; border-collapse: collapse; background: none; }\n.th-card td { padding: 3px 10px 3px 0; border: 0; background: none; color: #c9c9c6; font: inherit; line-height: 1.35; vertical-align: top; }\n.th-card td:last-child { width: 99%; padding-right: 0; }\n.th-card td.th-rn { color: #f4f4f2; font-weight: 900; white-space: nowrap; font-feature-settings: \"cv04\" 1; }\n.th-card td.th-rn[data-rn-fn=\"T\"] { color: #5fd49a; }\n.th-card td.th-rn[data-rn-fn=\"S\"] { color: #6fa9ff; }\n.th-card td.th-rn[data-rn-fn=\"D\"] { color: #ff8a3d; }\n.th-card .th-d b { color: #c39bff; }\n.th-card .th-in { color: #9a9a97; font-size: 12.5px; }\n#cj1bar #rn-full-th { font-weight: 800; opacity: .55; }\n#cj1bar #rn-full-th.rn-on { opacity: 1; background: var(--cj-text); color: var(--cj-bg); }\n\n/* Play-along overlay (playalong.js) \u2014 Allo look: paper, ink, one loud colour, huge heavy type,\n   pill stickers, soft shadows instead of borders. Motion = fast, accelerating, a short lean-back\n   before each change. No glow, no squash. Fonts are injected by playalong.js (Allo + Anuphan). */\n#pa {\n  /* dark Allo: near-black paper, white ink, the same loud orange */\n  --pa-paper: #0e0e0f;\n  --pa-ink: #f4f4f2;\n  --pa-grey: #8c8c8c;\n  --pa-faint: #3d3d40;\n  --pa-line: #232326;\n  --pa-card: #1a1a1c;\n  --pa-loud: #f08a24;\n  /* chord function: home (tonic) / away (subdominant) / tension (dominant) */\n  --pa-T: #5fd49a;\n  --pa-S: #6fa9ff;\n  --pa-D: #ff8a3d;\n  --pa-shadow: 0 1px 2px rgba(0, 0, 0, .5), 0 10px 30px rgba(0, 0, 0, .45);\n  --pa-spring: cubic-bezier(.22, 1, .36, 1);\n  --pa-font: \"PA Allo\", Anuphan, system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  --pa-thai: Anuphan, \"PA Allo\", system-ui, sans-serif;\n  display: none;\n  position: fixed;\n  inset: 0;\n  z-index: 2147483646;\n  background: var(--pa-paper);\n  color: var(--pa-ink);\n  font: 500 15px/1.4 var(--pa-font);\n  outline: none;\n  overflow: hidden;\n}\n#pa.pa-on { display: block; animation: pa-open .26s cubic-bezier(.2, .9, .3, 1) both; }\n@keyframes pa-open { from { opacity: 0; } to { opacity: 1; } }   /* opacity only: a transform here sits on the YouTube iframe's parent */\nhtml.pa-lock, html.pa-lock body { overflow: hidden !important; }\n#pa *, #pa *::before, #pa *::after { box-sizing: border-box; }\n#pa button { font: inherit; color: inherit; background: none; border: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }\n\n/* top line: key sticker \u00b7 title \u00b7 close */\n#pa .pa-top { position: absolute; z-index: 2; top: 0; left: 0; right: 0; display: flex; align-items: center; gap: 16px; padding: 18px 22px; }\n#pa .pa-key:not(:empty) {\n  display: inline-block; padding: 6px 14px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper);\n  font-weight: 800; font-size: 15px; letter-spacing: -.01em; transform: rotate(-5deg); animation: pa-sway 3s ease-in-out infinite;\n}\n#pa .pa-title { flex: 1; text-align: center; font: 600 15px var(--pa-thai); color: var(--pa-grey); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n#pa .pa-x { width: 44px; height: 44px; border-radius: 50%; font-size: 17px; color: var(--pa-ink); background: var(--pa-card); box-shadow: var(--pa-shadow); transition: transform .25s var(--pa-spring); }\n#pa .pa-x:hover { transform: translateY(-2px) rotate(-6deg); }\n#pa .pa-x:active { transform: scale(.9); transition-duration: .06s; }\n/* the player: play/pause sits at the head of the section bar, time at its tail */\n#pa .pa-play { display: none; flex: none; width: 48px; height: 48px; border-radius: 50%; background: var(--pa-ink); color: var(--pa-paper);\n  font-size: 17px; line-height: 48px; text-align: center; box-shadow: var(--pa-shadow); transition: transform .25s var(--pa-spring), background .15s; }\n#pa .pa-play span { display: inline-block; animation: pa-swap .3s var(--pa-glide) both; }\n#pa .pa-play:hover { transform: translateY(-2px); }\n#pa .pa-play:active { transform: scale(.88); transition-duration: .06s; }\n#pa.pa-playing .pa-play { background: var(--pa-loud); color: #111; }\n#pa .pa-play { transition: transform .25s var(--pa-spring), background-color .4s ease, color .4s ease; }\n@keyframes pa-swap { from { transform: scale(.7); opacity: 0; } to { transform: none; opacity: 1; } }\n#pa .pa-time { display: none; flex: none; min-width: 84px; text-align: right; font: 700 13px var(--pa-font); color: var(--pa-grey); font-variant-numeric: tabular-nums; letter-spacing: .01em; }\n#pa[data-state=\"play\"] .pa-play { display: block; }\n#pa[data-state=\"play\"] .pa-time:not(:empty) { display: block; }\n@keyframes pa-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(-2deg); } }\n\n/* picking a video / analysing */\n#pa .pa-setup { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: min(620px, calc(100% - 32px)); max-height: calc(100% - 120px); overflow: auto; padding: 6px; }\n#pa .pa-msg { font-size: 26px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; margin: 0 0 20px; text-align: center; }\n#pa .pa-msg small { display: inline-block; margin-top: 6px; color: var(--pa-grey); font-size: 15px; font-weight: 500; letter-spacing: 0; }\n#pa .pa-msg a { color: var(--pa-loud); }\n#pa .pa-msg code { font-size: 14px; background: var(--pa-line); padding: 1px 6px; border-radius: 6px; }\n#pa .pa-results { display: grid; gap: 10px; }\n#pa .pa-pick { display: flex; gap: 14px; align-items: center; text-align: left; padding: 10px; border-radius: 20px; width: 100%; background: var(--pa-card); box-shadow: var(--pa-shadow); transition: transform .25s var(--pa-spring); animation: pa-pop .3s var(--pa-spring) both; }\n#pa .pa-pick:hover { transform: translateY(-3px) rotate(-.6deg); }\n#pa .pa-pick img { width: 128px; height: 72px; object-fit: cover; border-radius: 12px; flex: none; background: var(--pa-line); }\n#pa .pa-pick span { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n#pa .pa-pick b { font: 700 15px var(--pa-thai); overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n#pa .pa-pick small { color: var(--pa-grey); }\n#pa .pa-searching { color: var(--pa-grey); text-align: center; margin: 10px 0 0; }\n#pa .pa-url { display: flex; gap: 8px; margin-top: 16px; }\n#pa .pa-url input { flex: 1; min-width: 0; font: inherit; color: var(--pa-ink); background: var(--pa-card); border: 0; box-shadow: var(--pa-shadow); border-radius: 999px; padding: 12px 18px; outline: none; }\n#pa .pa-url input:focus { box-shadow: var(--pa-shadow), 0 0 0 2px var(--pa-loud); }\n#pa .pa-url button { padding: 12px 22px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper); font-weight: 800; transition: transform .25s var(--pa-spring); }\n#pa .pa-url button:hover { transform: translateY(-2px); }\n@keyframes pa-pop { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }\n\n/* which parts show in which state */\n#pa .pa-stage, #pa .pa-controls, #pa .pa-video, #pa .pa-hint { display: none; }\n#pa .pa-stage { transition: opacity .3s; }\n#pa[data-state=\"play\"]:not(.pa-started) .pa-stage { opacity: .22; }\n#pa[data-state=\"loading\"] .pa-results, #pa[data-state=\"loading\"] .pa-url { display: none; }\n#pa[data-state=\"play\"] .pa-setup { display: none; }\n#pa[data-state=\"play\"] .pa-stage, #pa[data-state=\"play\"] .pa-video { display: block; }\n#pa[data-state=\"play\"] .pa-controls { display: flex; }\n#pa[data-state=\"play\"]:not(.pa-started) .pa-hint { display: block; }\n\n/* the stage: the line being sung, its chords sitting above the words, the next line faint below.\n   Everything is normal text flow (no absolute chord positions), so nothing can overlap. */\n#pa .pa-stage { position: absolute; inset: 0; pointer-events: none; } /* never covers the \u2715 / buttons */\n#pa .pa-cards {\n  position: absolute; left: 50%; top: 84px; bottom: 88px; transform: translateX(-50%); width: min(96vw, 1400px);\n  display: flex; flex-direction: column; justify-content: center; align-items: center; gap: clamp(18px, 4vh, 44px);\n  text-align: center; font-family: var(--pa-thai);\n}\n/* 2x2: four lines of the current set, same size; the one being sung lit, the rest faded */\n#pa .pa-grid { width: 100%; flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: clamp(10px, 2vh, 22px);\n  font-size: clamp(24px, 5.2vh, 56px); font-weight: 700; line-height: 1.15; }\n#pa .pa-cell { min-width: 0; min-height: 0; overflow: visible; display: flex; align-items: center; justify-content: center; text-align: center;\n  padding: .35em .4em; border-radius: 24px; color: var(--pa-ink); opacity: .42; }\n#pa .pa-cell > .pa-in { max-width: 100%; }\n#pa .pa-cell.pa-cur { opacity: 1; background: var(--pa-card); }\n#pa .pa-grid.pa-soon .pa-cell.pa-cur { opacity: .75; }\n#pa .pa-cell.pa-empty { background: none; }\n/* motion - smooth, his call (v1.11.1: \"smooth not that poppy\"): no overshoot, no wind-up, soft ease-out glides.\n   A new set: the old four drift up and fade out as the new four fade in under them - one crossfade */\n#pa { --pa-glide: cubic-bezier(.22, 1, .36, 1); }\n#pa .pa-ghost { position: absolute; pointer-events: none; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;\n  gap: clamp(10px, 2vh, 22px); font-weight: 700; line-height: 1.15; animation: pa-leave .7s cubic-bezier(.37, 0, .63, 1) both; }\n#pa .pa-gcell { min-width: 0; min-height: 0; display: flex; align-items: center; justify-content: center; text-align: center;\n  padding: .35em .4em; border-radius: 24px; opacity: .42; }\n#pa .pa-gcell.pa-cur { opacity: 1; background: var(--pa-card); }\n#pa .pa-gcell > .pa-in { max-width: 100%; }\n@keyframes pa-leave { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-8px); } }\n#pa .pa-cell.pa-new { animation: pa-enter .8s cubic-bezier(.37, 0, .63, 1) .1s both; }   /* each changed line, a soft crossfade (top pair rolls ahead) */\n@keyframes pa-enter { from { opacity: 0; transform: translateY(8px); } to { transform: none; } }\n/* the line being sung moves on: its box and the fade cross over slowly, nothing jumps */\n#pa .pa-cell { transition: opacity .7s cubic-bezier(.37, 0, .63, 1), background-color .7s cubic-bezier(.37, 0, .63, 1); }\n/* the phrase being sung: its words warm to orange and its chords rise a touch, then ease back once it's sung */\n#pa .pa-cell .pa-s { transition: color .6s cubic-bezier(.37, 0, .63, 1); }\n#pa .pa-cell .pa-c { transition: transform .8s cubic-bezier(.37, 0, .63, 1), opacity .6s cubic-bezier(.37, 0, .63, 1); }\n#pa .pa-cell.pa-timed:not(.pa-cur) .pa-c, #pa .pa-cell.pa-cur.pa-timed .pa-w:not(.pa-now) .pa-c { opacity: .8; }\n#pa .pa-cell.pa-cur .pa-now .pa-c { transform: translateY(-.06em); opacity: 1; }\n/* switching numbers / letters: the chords cross-fade */\n#pa .pa-grid.pa-flip .pa-c { animation: pa-fade .6s cubic-bezier(.37, 0, .63, 1) both; }\n@keyframes pa-fade { from { opacity: 0; } }\n/* measuring: freeze transitions only. Killing animations would restart the set's fade-in on every refit (A+/A-, resize) */\n#pa .pa-grid.pa-measure, #pa .pa-grid.pa-measure * { transition: none !important; }\n\n/* a word = one or more chunks; a chunk = [chord over text]. Chunks never break inside, words wrap at spaces */\n\n#pa .pa-glue { display: inline-block; white-space: nowrap; }\n#pa .pa-k { position: relative; display: inline-block; vertical-align: bottom; margin-bottom: .14em; }\n#pa .pa-k.pa-kc { padding-top: 1.6em; }   /* only chunks that carry a chord reserve the chord row */\n#pa .pa-c {\n  position: absolute; left: 0; top: 0; font: 900 1.5em/.95 var(--pa-font); font-feature-settings: \"cv04\" 1;\n  letter-spacing: .01em; color: var(--pa-ink); white-space: nowrap;\n}\n#pa .pa-c small { font: 700 .5em var(--pa-font); color: var(--pa-grey); margin-left: .3em; letter-spacing: 0; }\n#pa .pa-s { display: inline-block; white-space: pre; line-height: 1.25; }\n#pa .pa-acc { font-size: .7em; vertical-align: .3em; }\n#pa .pa-q { font-size: .62em; font-weight: 800; letter-spacing: -.02em; vertical-align: .45em; margin-left: .03em; opacity: .75; }\n#pa .pa-c.pa-fn-T { color: var(--pa-T); }\n#pa .pa-c.pa-fn-S { color: var(--pa-S); }\n#pa .pa-c.pa-fn-D { color: var(--pa-D); }\n/* timed by the singing: grey until sung, orange while sung, white after */\n#pa .pa-cell.pa-timed .pa-s { color: var(--pa-ink); }\n#pa .pa-cell.pa-timed .pa-now .pa-s { color: var(--pa-loud); }\n#pa .pa-cell.pa-timed .pa-done .pa-s { color: var(--pa-ink); }\n#pa .pa-cell:not(.pa-cur) .pa-s { color: var(--pa-ink) !important; }   /* faded lines: one colour, the fade does the work */\n/* no words (intro / solo): the section's chords as one big row */\n#pa .pa-row { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: .15em .7em; vertical-align: middle; }\n#pa .pa-isrow .pa-row .pa-c { position: static; font-size: 1.35em; }\n\n/* controls: two white pill groups, bottom left */\n#pa .pa-controls { position: absolute; left: 20px; bottom: 20px; gap: 10px; align-items: center; animation: pa-enter .36s .1s cubic-bezier(.22, 1, .36, 1) both; }\n#pa .pa-group { display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 999px; background: var(--pa-card); box-shadow: var(--pa-shadow); }\n#pa .pa-group button { min-height: 44px; min-width: 48px; padding: 0 14px; border-radius: 999px; font-size: 16px; font-weight: 800; transition: transform .25s var(--pa-spring), background .15s; }\n#pa .pa-group button:hover { background: var(--pa-line); transform: translateY(-1px); }\n#pa .pa-group button:active { transform: scale(.88); transition-duration: .06s; }\n#pa .pa-mode { min-width: 64px !important; font-feature-settings: \"cv04\" 1; }\n#pa .pa-mode span { display: inline-block; animation: pa-fade .35s ease both; }\n#pa .pa-hint {\n  position: absolute; z-index: 4; left: 50%; top: calc(50% - min(157px, 22.5vw) - 50px); pointer-events: none; white-space: nowrap; padding: 8px 16px; border-radius: 999px; background: var(--pa-loud); color: #111;\n  font-weight: 800; transform: translateX(-50%) rotate(4deg); animation: pa-hint 3s ease-in-out infinite;\n}\n@keyframes pa-hint { 0%, 100% { transform: translateX(-50%) rotate(4deg); } 50% { transform: translateX(-50%) rotate(1deg) translateY(-3px); } }\n#pa .pa-toast { position: absolute; left: 50%; top: 22px; transform: translate(-50%, -8px); padding: 8px 16px; border-radius: 999px; background: var(--pa-ink); color: var(--pa-paper); font-size: 14px; font-weight: 700; opacity: 0; transition: opacity .15s, transform .25s var(--pa-spring); pointer-events: none; z-index: 3; }\n#pa .pa-toast.pa-show { opacity: 1; transform: translate(-50%, 0); }\n/* the video: a big card in the middle until it starts (a finger on it starts it on iPad), then it dives\n   into the play button and stays hidden - audio only. v = peek at it (an ad, say) */\n#pa .pa-video { position: absolute; z-index: 3; left: calc(50% - min(280px, 40vw)); top: calc(50% - min(157.5px, 22.5vw));\n  width: min(560px, 80vw); aspect-ratio: 16 / 9; margin: 0; border-radius: 24px; overflow: hidden; background: #000; box-shadow: var(--pa-shadow);\n  animation: pa-vin .3s ease-out both; }   /* no transform while it waits for the tap: keeps the iframe's hit-testing plain */\n@keyframes pa-vin { from { opacity: 0; } }\n#pa.pa-started .pa-video { pointer-events: none; animation: pa-vout .6s cubic-bezier(.37, 0, .63, 1) both; }\n@keyframes pa-vout { from { transform: none; opacity: 1; } to { transform: translate(calc(-50vw + 120px), calc(-50vh + 40px)) scale(.08); opacity: 0; } }\n#pa.pa-started.pa-peek .pa-video { pointer-events: auto; left: auto; top: auto; right: 20px; bottom: 20px; width: 320px; transform: none;\n  animation: pa-peek .3s cubic-bezier(.22, 1, .36, 1) both; }\n@keyframes pa-peek { from { opacity: 0; transform: translateY(20px) scale(.9); } to { opacity: 1; transform: none; } }\n#pa .pa-video iframe { width: 100%; height: 100%; border: 0; display: block; }\n@media (max-width: 760px) {\n  #pa .pa-controls { left: 12px; bottom: 12px; }\n  #pa.pa-started.pa-peek .pa-video { width: 240px; }\n}\n\n/* ---- section timeline: lives in the top row (key \u00b7 sections \u00b7 close), slim bars + small labels ---- */\n#pa .pa-sections { display: none; flex: 1; min-width: 0; gap: 3px; align-self: center; }\n#pa[data-state=\"play\"] .pa-sections:not(:empty) { display: flex; }\n#pa[data-state=\"play\"] .pa-sections:not(:empty) ~ .pa-x { margin-left: 0; }\n#pa[data-state=\"play\"] .pa-title:has(+ .pa-sections:not(:empty)) { display: none; }\n#pa .pa-sections button { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 5px; padding: 6px 0; }\n#pa .pa-sections button:focus { outline: none; }\n#pa .pa-sections s { display: block; position: relative; height: 6px; border-radius: 3px; overflow: hidden; background: #2a2a2e; text-decoration: none; transition: background .15s; }\n#pa .pa-sections i { position: absolute; inset: 0; background: var(--pa-loud); transform-origin: left; transform: scaleX(0); }\n#pa .pa-sections span { font: 800 10px var(--pa-font); letter-spacing: .08em; text-transform: uppercase; color: #4d4d52; text-align: left; padding-left: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; transition: color .15s; }\n#pa .pa-sections button:hover s { background: #3a3a3f; }\n#pa .pa-sections button:hover span { color: var(--pa-ink); }\n#pa .pa-sections span.pa-sw { font: 600 12px var(--pa-thai); letter-spacing: 0; text-transform: none; }\n#pa .pa-sections .pa-past s { background: #47474c; }\n#pa .pa-sections .pa-past i { transform: scaleX(0) !important; }\n#pa .pa-sections .pa-cur span { color: var(--pa-ink); }\n#pa .pa-sections s { transition: background .3s ease, height .4s var(--pa-glide), margin .4s var(--pa-glide); }\n#pa .pa-sections .pa-cur s { height: 10px; margin-top: -2px; margin-bottom: -2px; }\n#pa .pa-sections button:active s { transform: scaleY(.6); transition-duration: .06s; }\n#pa .pa-sections button { transition: transform .2s var(--pa-spring); }\n#pa .pa-sections button:hover { transform: translateY(-2px); }\n@media (prefers-reduced-motion: reduce) { #pa, #pa * { animation-duration: .01s !important; animation-delay: 0s !important; transition-duration: .01s !important; } }\n\n/* ---- \"Play song\": a control bar on the normal sheet page; the video is invisible ---- */\n.pa-bar { position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 2147483647; box-sizing: border-box;\n  width: min(780px, calc(100vw - 24px)); display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 12px;\n  border-radius: 999px; background: #0e0e0f; color: #f4f4f2; font: 700 14px/1 \"PA Allo\", Anuphan, system-ui, sans-serif;\n  box-shadow: 0 1px 2px rgba(0,0,0,.4), 0 12px 34px rgba(0,0,0,.35); }\n.pa-bar * { box-sizing: border-box; }\n.pa-bar button { font: inherit; color: inherit; background: none; border: 0; margin: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }\n.pa-bar .pa-b-btn { flex: none; width: 40px; height: 40px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;\n  font-size: 20px; background: #1f1f22; transition: transform .15s cubic-bezier(.22,1,.36,1), background .15s; }\n.pa-bar .pa-b-btn small { font-size: 9px; margin-left: 1px; align-self: flex-end; margin-bottom: 9px; }\n.pa-bar .pa-b-btn:hover { background: #2a2a2e; transform: translateY(-1px); }\n.pa-bar .pa-b-play { width: 48px; height: 48px; background: #f08a24; color: #0e0e0f; font-size: 18px; letter-spacing: -.12em; }\n.pa-bar .pa-b-play:hover { background: #ff9a3a; }\n.pa-bar .pa-b-time, .pa-bar .pa-b-dur { flex: none; font-variant-numeric: tabular-nums; color: #c9c9c6; min-width: 34px; text-align: center; }\n.pa-bar .pa-b-seek { flex: 1; min-width: 60px; accent-color: #f08a24; cursor: pointer; height: 20px; margin: 0; }\n.pa-bar .pa-b-off { flex: none; display: inline-flex; align-items: center; gap: 2px; padding: 0 4px; height: 36px; border-radius: 999px; background: #1f1f22; }\n.pa-bar .pa-b-off button { width: 26px; height: 28px; border-radius: 50%; font-size: 16px; }\n.pa-bar .pa-b-off button:hover { background: #2f2f33; }\n.pa-bar .pa-b-off b { min-width: 42px; text-align: center; font-variant-numeric: tabular-nums; font-size: 12px; color: #c9c9c6; }\n.pa-bar .pa-dim { opacity: .3; pointer-events: none; }\n.pa-bar .pa-b-vol { flex: none; display: inline-flex; align-items: center; gap: 4px; height: 36px; padding: 0 10px 0 4px; border-radius: 999px; background: #1f1f22; }\n.pa-bar .pa-b-vol button { width: 28px; height: 28px; border-radius: 50%; font-size: 15px; }\n.pa-bar .pa-b-vol button:hover { background: #2f2f33; }\n.pa-bar .pa-b-volr { width: 78px; margin: 0; height: 20px; accent-color: #f4f4f2; cursor: pointer; }\n.pa-bar .pa-b-follow { flex: none; height: 36px; padding: 0 14px; border-radius: 999px; background: #1f1f22; color: #8c8c8c; }\n.pa-bar .pa-b-follow.pa-on { background: #f4f4f2; color: #0e0e0f; }\n.pa-bar .pa-b-follow:disabled { opacity: .3; cursor: default; }\n.pa-bar .pa-b-x { flex: none; width: 32px; height: 32px; border-radius: 50%; font-size: 13px; color: #8c8c8c; }\n.pa-bar .pa-b-x:hover { color: #f4f4f2; background: #1f1f22; }\n.pa-bar .pa-b-msg { position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); max-width: calc(100vw - 40px);\n  padding: 8px 14px; border-radius: 999px; background: #0e0e0f; color: #f4f4f2; font: 600 13px/1.3 Anuphan, system-ui, sans-serif;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; box-shadow: 0 6px 20px rgba(0,0,0,.3); display: none; }\n.pa-bar .pa-b-msg.pa-show { display: block; }\nhtml.pa-song-on body { padding-bottom: 96px !important; }\n/* the player: there, playing, never seen. iPad must tap it once to get sound, so it shows until it plays */\n/* big on purpose: YouTube picks the stream (and its audio) by player size */\n.pa-hidden-v { position: fixed; right: 0; bottom: 0; width: 1280px; height: 720px; opacity: 0; pointer-events: none; z-index: -1; }\n.pa-hidden-v iframe { width: 100%; height: 100%; border: 0; display: block; }\n.pa-hidden-v.pa-tap { opacity: 1; pointer-events: auto; z-index: 2147483646; right: 16px; bottom: 90px; width: 320px; height: 180px; border-radius: 14px; overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0,0,0,.35); }\n@media (max-width: 640px) {\n  .pa-bar { gap: 6px; padding: 6px 8px; bottom: 10px; }\n  .pa-bar .pa-b-dur, .pa-bar .pa-b-time { display: none; }\n  .pa-bar .pa-b-btn { width: 36px; height: 36px; font-size: 18px; }\n  .pa-bar .pa-b-play { width: 42px; height: 42px; }\n  .pa-bar .pa-b-follow { padding: 0 10px; }\n  .pa-bar .pa-b-volr { display: none; }\n  .pa-bar .pa-b-vol { padding: 0 4px; }\n}\n/* following along: the line being played gets a warm band (chords stay as they are) */\n.pa-line-now { background: #fff0de !important; box-shadow: 0 0 0 .35em #fff0de; border-radius: .35em; transition: background .25s, box-shadow .25s; }\n\n/* the same follow-along inside dochord's Full view */\n#cj1wrap .pa-line-now { background: #fff0de !important; box-shadow: 0 0 0 .3em #fff0de; border-radius: .3em; }\n#cj1wrap.cj1-dark .pa-line-now { background: rgba(240,138,36,.2) !important; box-shadow: 0 0 0 .3em rgba(240,138,36,.2); }\n/* Full view fits the song to the screen: leave room so the bar never sits on the last lines */\nhtml.pa-song-on #cj1sh { margin-bottom: 72px !important; }\n";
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

  // ---- what a chord DOES in the key: function (T tonic / S subdominant / D dominant) + a tag for
  // chords from outside the key ("V/vi", "vii°/V", "from minor"). Bass notes are ignored.
  // semis above tonic -> [triad type, function], diatonic chords only
  var DIA_MAJOR = { 0: ['maj', 'T'], 2: ['min', 'S'], 4: ['min', 'T'], 5: ['maj', 'S'], 7: ['maj', 'D'], 9: ['min', 'T'], 11: ['dim', 'D'] };
  var DIA_MINOR = { 0: ['min', 'T'], 2: ['dim', 'S'], 3: ['maj', 'T'], 5: ['min', 'S'], 7: ['min', 'D'], 8: ['maj', 'S'], 10: ['maj', 'D'], 11: ['dim', 'D'] };
  function triad(q) {
    var s = splitQuality(q);
    if (/^[°ø]/.test(s.suffix)) return 'dim';
    if (/^\+/.test(s.suffix)) return 'aug';
    if (/^sus/.test(s.suffix)) return 'maj';
    return s.minor ? 'min' : 'maj';
  }
  function degreeRoman(semis, key, type) {
    var d = degreeName(semis, key);
    var r = ROMAN[d.step];
    if (type === 'min' || type === 'dim') r = r.toLowerCase();
    return d.acc + r + (type === 'dim' ? '°' : '');
  }
  function analyse(chordText, key) {
    if (!key || key.tonic === null) return null;
    var c = parseChord(chordText);
    if (!c || c.root === null) return null;
    var s = ((c.root - key.tonic) % 12 + 12) % 12, type = triad(c.quality);
    var dia = key.minor ? DIA_MINOR : DIA_MAJOR;
    if (dia[s] && dia[s][0] === type) return { fn: dia[s][1], tag: null };
    if (key.minor && s === 7 && type === 'maj') return { fn: 'D', tag: null };       // harmonic-minor V
    // borrowed from the parallel key - checked first unless it's spelled as a dominant 7th
    var other = key.minor ? DIA_MAJOR : DIA_MINOR;
    var dom7 = type === 'maj' && /^7/.test(splitQuality(c.quality).suffix);
    if (!dom7 && other[s] && other[s][0] === type)
      return { fn: !key.minor && s === 10 ? 'S' : other[s][1], tag: key.minor ? 'from major' : 'from minor' };
    // secondary dominant: a major chord a fifth above a (non-tonic, non-dim) chord of the key
    var tgt = (s + 5) % 12;
    if (type === 'maj' && tgt !== 0 && dia[tgt] && dia[tgt][0] !== 'dim')
      return { fn: 'D', tag: 'V/' + degreeRoman(tgt, key, dia[tgt][0]) };
    // secondary leading-tone: a dim chord a semitone below a chord of the key
    var lt = (s + 1) % 12;
    if (type === 'dim' && dia[lt] && dia[lt][0] !== 'dim')
      return { fn: 'D', tag: 'vii°/' + degreeRoman(lt, key, dia[lt][0]) };
    return { fn: null, tag: null };
  }

  // share of the chords that sit plainly in the key
  function fit(key, chords) {
    var n = 0, ok = 0;
    chords.forEach(function (t) { var a = analyse(t, key); if (!a) return; n++; if (a.fn && !a.tag) ok++; });
    return n ? ok / n : 0;
  }
  // the page's key, unless the chords clearly say otherwise (dochord's "Key" label is sometimes off:
  // 15536 says "Key F" over a G-Em-C-D sheet) -> {key, fromChords}
  function pickKey(pageKey, chords) {
    var g = guessKey(chords);
    if (!pageKey || pageKey.tonic === null) return { key: g, fromChords: true };
    if (g && fit(g, chords) - fit(pageKey, chords) >= 0.25) return { key: g, fromChords: true };
    return { key: pageKey, fromChords: false };
  }

  return { parseKey: parseKey, parseChord: parseChord, toNumeral: toNumeral, guessKey: guessKey, analyse: analyse,
    fit: fit, pickKey: pickKey };
})();



// Names what the chords are doing: progressions (2-5-1, royal road...), line cliches, borrowed chords,
// secondary dominants, key changes. Pure functions, no DOM. Needs theory.js. Used by content.js, test.js.
//
// find(list, home) : list = [{t: 'Am7', sec: 0, li: 3}] in sheet order, home = {tonic, minor}
//  -> { keys: [key per chord], labels: [...], changes: n }
// label = { type: 'prog'|'chord'|'key', from, to (indexes into list), name, sure, first, ... } + card fields
// Everything is matched in the relative MAJOR frame (Am song = C frame), chord = semitones above it + type.

var ChordProgressions = (function () {
  var T = typeof ChordTheory !== 'undefined' ? ChordTheory : require('./theory.js');
  var NOTE = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  var STEP = { I: 0, II: 2, III: 4, IV: 5, V: 7, VI: 9, VII: 11 };

  // cad = ends on its landing chord, which may also start the next pattern
  // near = may be matched with one chord swapped (shown with "?")
  // min = name when the song's key is minor; patterns without it are skipped there
  var P = [
    // ---- long ones
    { n: 'royal road + 2-5-1', p: 'IV V iii|III vi ii V I', cad: 1, why: 'The royal road (4-5-3-6) dodges home and lands on sad vi, then a 2-5-1 finally brings you home. The dodge is what makes the landing feel earned.' },
    { n: 'canon', p: 'I V vi iii IV I IV|ii V', near: 1, why: "Pachelbel's Canon. The roots repeat one move: down a 4th, up a step. Underneath, a bass line can walk straight down the scale, so it always feels like it is falling forward." },
    { n: 'canon (first half)', p: 'I V vi iii IV', why: "The opening of Pachelbel's Canon: down a 4th, up a step, repeat. A bass line can walk down the scale through it." },
    { n: 'circle of 5ths', p: 'iii|III vi|VI ii|II V I', cad: 1, why: 'Every root drops a 5th to the next one. Falling a 5th is the strongest move in harmony, and here it happens four times in a row until you hit home.' },
    { n: 'Coltrane changes', p: 'I bIII bVI VII III V I', cad: 1, why: 'Three keys a major 3rd apart (I, bVI, III), each reached through its own V. It cuts the octave into three equal parts, so no key feels like the boss.' },
    // ---- four-chord loops
    { n: 'royal road', p: 'IV V iii|III vi', near: 1, why: 'The J-pop one (王道進行, 4-5-3-6). IV to V promises home, but it slips to iii and then vi. You were set up for happy and got bittersweet.' },
    { n: 'Just the Two of Us', p: 'IV III vi v|I', why: 'IV drops a half step to III, the V of vi, which pulls hard into vi. The last chord (v or I7) leads back to IV, so the loop never rests. Japan calls it the Marunouchi progression.' },
    { n: 'Komuro', p: 'vi IV V I', near: 1, cad: 1, min: 1, why: 'The 90s J-pop dance one (6-4-5-1), named after Tetsuya Komuro. Starts dark on vi and climbs out to a bright home.' },
    { n: 'axis', p: 'I V vi IV', near: 1, why: 'The four-chord song (1-5-6-4). Home, tension, sad, away. It ends on IV, not V, so it leans softly back to the start and can loop forever.' },
    { n: 'axis, from vi', p: 'vi IV I V', near: 1, min: 1, why: 'Same four chords as 1-5-6-4, started from vi. Starting on the minor chord makes the loop feel sad or epic, even though the notes are the same.' },
    { n: 'axis, from IV', p: 'IV I V vi', why: 'The 1-5-6-4 loop started from IV. It begins already away from home and rests on vi, so it feels like it is floating.' },
    { n: 'axis, from V', p: 'V vi IV I', why: 'The 1-5-6-4 loop started from V. It opens on tension and lands home through IV, which is a softer landing than V.' },
    { n: "50s", p: 'I vi IV V', near: 1, why: 'Doo-wop (1-6-4-5). I to vi only changes one note, so it slides gently, then IV and V build up to send you back home.' },
    { n: '1-6-2-5', p: 'I vi|VI ii|II V', near: 1, why: 'The turnaround. From vi on, every root falls a 5th (6 to 2 to 5) and the next fall is back to I. It is a machine for returning to the start.' },
    { n: '3-6-2-5', p: 'iii|III vi|VI ii|II V', near: 1, why: 'A 1-6-2-5 that swaps home for iii, so it keeps falling in 5ths without ever resting on I. Good for stretching an ending.' },
    { n: '6-2-5-1', p: 'vi|VI ii|II V I', cad: 1, why: 'A 2-5-1 with one more fall of a 5th in front. Each root pulls to the next until home.' },
    { n: 'Andalusian', p: 'vi V IV III', min: 1, why: 'The flamenco staircase (Am G F E). The bass walks down four steps, and the last chord is major so its 3rd is a half step under vi and begs to go back up.' },
    { n: 'watchtower loop', p: 'vi V IV V', min: 1, why: 'Down two steps and back up (All Along the Watchtower). There is no strong V of vi, so it circles without ever closing.' },
    { n: 'Creep', p: 'I III IV iv', cad: 1, why: 'III is a surprise major chord, then IV turns minor. Inside is one line moving by half steps (5, #5, 6, b6), which is the whole ache.' },
    { n: '1-4-5-1', p: 'I IV V I', cad: 1, why: 'Home, away, tension, home. The shortest full story in tonal music; these three chords cover every note of the key.' },
    // ---- cadences
    { n: '2-5-1', p: 'ii V I', cad: 1, why: 'Away, tension, home. Roots fall by 5ths (2 to 5 to 1), and the 3rd and 7th of each chord slide down by step into the next. That is why it sounds so inevitable.' },
    { n: 'minor 2-5-1', p: 'ii° V I', cad: 1, why: 'The ii is borrowed from the minor key (its 5th is flat), so you expect a dark landing and get a major home instead.' },
    { n: 'tritone-sub 2-5-1', p: 'ii bII I', cad: 1, why: 'V is swapped for the chord a tritone away. Both share the same 3rd and 7th, so the pull is the same, but now the bass slides down by half steps.' },
    { n: '2-5-1 into vi', p: 'vii|vii° III vi', cad: 1, min: 'minor 2-5-1', why: 'A 2-5-1 aimed at the relative minor. III is not in the key: its major 3rd is a half step under vi, and that note does the pulling.' },
    { n: '2-5-1 into IV', p: 'v I IV', cad: 1, need: 0, why: 'v is the giveaway: for a moment I acts as the V of IV, so home itself turns into tension and pushes you to IV.' },
    { n: '2-5-1 into V', p: 'vi II V', cad: 1, why: 'A 2-5-1 aimed at V. II has a note from outside the key (#4) that leads up into V, so V feels like a destination.' },
    { n: '2-5-1 into ii', p: 'iii VI ii', cad: 1, why: 'A 2-5-1 aimed at ii. VI is major here; its raised note (#1) leads up into ii.' },
    { n: '2-5-1 into iii', p: 'bV° VII iii', cad: 1, why: 'A minor 2-5-1 aimed at iii. Both of the first chords are from outside the key and only make sense once iii lands.' },
    { n: 'backdoor 2-5-1', p: 'iv bVII I', cad: 1, why: 'The front door home is V. This comes in the back: iv and bVII are borrowed from the minor key, and their b6 falls a half step to 5. It lands home warmly, without the usual push.' },
    { n: 'backdoor', p: 'bVII7 I', cad: 1, why: 'bVII7 stands in for V7. It is borrowed from the minor key and its b6 slides down a half step into home, so you arrive soft instead of pushed.' },
    { n: 'tritone sub', p: 'bII7 I', cad: 1, why: 'bII7 has the same 3rd and 7th as V7, just swapped, so it pulls the same way. The bass drops a half step into home.' },
    { n: 'Mario cadence', p: 'bVI bVII I', cad: 1, why: 'The level-clear sound. Two major chords borrowed from minor climb in whole steps and land on major home. Heroic because it goes up, not because of a V.' },
    { n: 'minor plagal', p: 'IV iv I', cad: 1, why: 'IV turns minor before going home. One note melts down by half steps (6, b6, 5). Same road as an amen ending, but it hurts.' },
    { n: 'minor plagal', p: 'iv I', cad: 1, why: 'iv is borrowed from the minor key. Its b6 falls a half step to 5 on the way home, which is the nostalgic bit.' },
    { n: 'double plagal', p: 'bVII IV I', cad: 1, why: 'bVII is the IV of IV, so this is an amen ending done twice (Hey Jude outro). No V at all: it rolls home instead of snapping home.' },
    { n: 'mixolydian vamp', p: 'I bVII IV', why: 'bVII replaces the V, so nothing pushes to home. That flat 7 is the rock sound (Sweet Child, Sweet Home).' },
    { n: 'deceptive cadence', p: 'IV|ii V vi', cad: 1, min: 'aeolian cadence', why: 'V promises home and vi turns up instead. They share two notes, so it is close enough to work and wrong enough to sting.', minWhy: 'bVI and bVII climb in whole steps up to minor home. No V, so it lands by lifting rather than pulling.' },
    { n: '4-5-1', p: 'IV V I', cad: 1, why: 'Away, tension, home. IV and V share no notes, so the step between them feels like a real lift before you land.' },
    // ---- passing chords
    { n: 'passing diminished', p: 'I bII° ii', cad: 1, why: 'The dim chord fills the gap between I and ii so the bass climbs by half steps. It works as the V of ii with its root left out.' },
    { n: 'passing diminished', p: 'IV bV° V|I', cad: 1, why: 'The dim chord fills the gap above IV so the bass climbs by half steps. It works as the V of V with its root left out.' },
    { n: 'passing diminished', p: 'iii bIII° ii', cad: 1, why: 'The dim chord fills the gap between iii and ii, so everything slides down by half steps.' }
  ];
  P.forEach(function (d) { d.seq = d.p.split(' ').map(function (alts) { return alts.split('|').map(parseDeg); }); });

  function parseDeg(r) {
    var m = r.match(/^(b?)([IViv]+)(°?)(7?)$/);
    return { s: (STEP[m[2].toUpperCase()] - (m[1] ? 1 : 0) + 12) % 12,
      type: m[3] ? 'dim' : m[2] === m[2].toUpperCase() ? 'maj' : 'min', dom: !!m[4], txt: r };
  }

  // ---- one chord, independent of key
  function read(t) {
    var c = T.parseChord(t);
    if (!c || c.root === null) return null;
    var q = c.quality, type = 'maj';
    if (/^(m7b5|m7-5|m7\(b5\)|ø|dim|o|°)/.test(q)) type = 'dim';
    else if (/^(min|mi|m(?!aj)|-)/.test(q)) type = 'min';
    else if (/^5/.test(q)) type = 'any';
    return { root: c.root, bass: c.bass === null ? c.root : c.bass, q: q, type: type,
      dom: type === 'maj' && /^(7|9|11|13)/.test(q) };
  }
  function fits(e, c, tonic) {
    return (c.root - tonic + 12) % 12 === e.s && (c.type === e.type || c.type === 'any') && (!e.dom || c.dom);
  }

  // ---- key changes: cheapest path through the 12 major frames
  var DIA = { 0: 'maj', 2: 'min', 4: 'min', 5: 'maj', 7: 'maj', 9: 'min', 11: 'dim' };
  function cost(c, k) {
    var s = (c.root - k + 12) % 12;
    if (DIA[s] && (c.type === DIA[s] || c.type === 'any')) return 0;
    if (c.type === 'maj' && s === 4) return 0.3;                                  // V of vi: everyday
    if (c.type === 'maj' && [2, 9, 11, 10, 8, 3].indexOf(s) >= 0) return 0.6;      // other V/x, bVII bVI bIII
    if (c.type === 'min' && (s === 5 || s === 7)) return 0.6;                      // iv, v
    if (c.type === 'dim') return 0.5;
    return 1;
  }
  function sum(g, a, b, k) { var t = 0; for (var i = a; i < b; i++) t += cost(g[i].c, k); return t; }
  function segments(g, home) {
    var n = g.length, INF = 1e9, cur = [], back = [], k, j, i;
    if (!n) return [];
    for (k = 0; k < 12; k++) cur[k] = cost(g[0].c, k) + (k === home ? 0 : 3);
    for (i = 1; i < n; i++) {
      var nx = [], bk = [], sw = g[i].sec !== g[i - 1].sec ? 0.9 : 2.2;
      for (k = 0; k < 12; k++) {
        var best = INF, from = k;
        for (j = 0; j < 12; j++) { var v = cur[j] + (j === k ? 0 : sw); if (v < best - 1e-9 || (v <= best && j === k)) { best = v; from = j; } }
        nx[k] = best + cost(g[i].c, k) + (k === home ? 0 : 0.1);
        bk[k] = from;
      }
      cur = nx; back[i] = bk;
    }
    k = cur.indexOf(Math.min.apply(null, cur));
    var path = [];
    for (i = n - 1; i >= 0; i--) { path[i] = k; if (i) k = back[i][k]; }
    var segs = [];
    path.forEach(function (x, i) {
      var l = segs[segs.length - 1];
      if (l && l.k === x) l.b = i + 1; else segs.push({ a: i, b: i + 1, k: x, sure: true });
    });
    // how much better does the new key explain this stretch than staying in the old one?
    var out = [];
    segs.forEach(function (s) {
      var prev = out.length ? out[out.length - 1] : { k: home, sure: true, a: 0, b: 0 };
      if (s.k === prev.k) { if (out.length) { prev.b = s.b; return; } out.push(s); return; }
      var len = s.b - s.a, gain = sum(g, s.a, s.b, prev.k) - sum(g, s.a, s.b, s.k), kinds = {}, tonic = false;
      for (var i = s.a; i < s.b; i++) {
        kinds[g[i].c.root + g[i].c.type] = 1;
        var d = (g[i].c.root - s.k + 12) % 12;
        if ((d === 0 && g[i].c.type === 'maj') || (d === 9 && g[i].c.type === 'min')) tonic = true;
      }
      kinds = Object.keys(kinds).length;
      if (len >= 5 && kinds >= 3 && tonic && gain >= 2.5 && s.k !== home) { out.push(s); return; }
      if (s.k === home) { out.push(s); return; }                                   // coming back is never in doubt
      // not enough evidence: stay in the old key, but remember the hunch
      s.maybe = len >= 4 && kinds >= 3 && tonic && gain >= 1.5 ? s.k : null;
      if (out.length) { if (s.maybe !== null) (prev.hunch = prev.hunch || []).push({ a: s.a, k: s.k }); prev.b = s.b; }
      else out.push({ a: s.a, b: s.b, k: home, sure: true, hunch: s.maybe !== null ? [{ a: s.a, k: s.k }] : null });
    });
    return out;
  }

  // ---- line cliche: the chord's root stays put while one voice walks by step
  function voices(c) {
    var q = c.q.replace(/[()]/g, ''), v = [];
    if (c.bass !== c.root) v.push((c.bass - c.root + 12) % 12);                    // Am Am/G# Am/G
    if (/(maj|ma|M|Δ)7/.test(q)) v.push(11);
    else if (/7|9|11|13/.test(q) && !/add/.test(q)) v.push(10);
    else if (/b6|#5|aug|\+/.test(q)) v.push(8);
    else if (/6/.test(q)) v.push(9);
    if (!v.length) v = [12, 7];                                                   // plain triad: root or 5th
    return v;
  }
  function cliches(list, cs) {
    var out = [], i = 0;
    while (i < list.length) {
      var best = i;
      [-1, 1].forEach(function (dir) {
        voices(cs[i]).forEach(function (v) {
          var j = i, at = v, moves = 0, last = i;
          while (j + 1 < list.length && cs[j + 1].root === cs[i].root && cs[j + 1].type === cs[i].type && list[j + 1].sec === list[i].sec) {
            if (list[j + 1].t === list[j].t) { j++; if (moves) last = j; continue; }
            var nx = voices(cs[j + 1]).filter(function (x) { var d = (x - at) * dir; return d === 1 || d === 2; })[0];
            if (nx === undefined) break;
            at = nx; j++; moves++; last = j;
          }
          if (moves >= 2 && last > best) best = last;
        });
      });
      if (best > i) {
        var bass = false; for (var b = i; b <= best; b++) if (cs[b].bass !== cs[b].root) bass = true;
        out.push({ from: i, to: best, d: { n: 'line cliché', why: 'The chord never really changes; one ' + (bass ? 'bass note' : 'inner note') +
          ' walks by step while everything else holds still (' + list.slice(i, best + 1).map(function (x) { return x.t; }).filter(function (x, n, a) { return x !== a[n - 1]; }).join(', ') +
          '). It fakes motion on a chord that is standing still.' } });
        i = best;
      }
      i++;
    }
    return out;
  }
  // bass walking by step under different chords (G D/F# Em D C)
  function bassWalks(g) {
    var out = [], i = 0;
    function st(a, b) { var d = (b - a + 12) % 12; return d === 1 || d === 2 ? 1 : d === 10 || d === 11 ? -1 : 0; }
    while (i < g.length - 1) {
      var dir = st(g[i].c.bass, g[i + 1].c.bass), j = i + 1;
      if (!dir) { i++; continue; }
      while (j + 1 < g.length && g[j + 1].sec === g[i].sec && st(g[j].c.bass, g[j + 1].c.bass) === dir) j++;
      var slash = 0; for (var k = i; k <= j; k++) if (g[k].c.bass !== g[k].c.root) slash++;
      if (j - i >= 3 && slash && g[j].sec === g[i].sec) out.push({ a: i, b: j, d: { n: dir < 0 ? 'walking-down bass' : 'walking-up bass',
        why: 'The slash chords are there so the bass can move by step (' + g.slice(i, j + 1).map(function (x) { return NOTE[x.c.bass]; }).join(' ') +
          '). Your ear follows the bass line, so the chords feel glued together.' } });
      i = j;
    }
    return out;
  }

  // ---- matching
  var SUB = { '0maj': ['4min', '9min'], '2min': ['5maj'], '4min': ['0maj'], '5maj': ['2min'], '7maj': ['11dim'], '9min': ['0maj', '4min'] };
  function name(d, minor) { return minor && typeof d.min === 'string' ? d.min : d.n; }
  function matches(g, seg, minor, near) {
    var out = [];
    P.forEach(function (d) {
      if ((minor && !d.min) || (near && !d.near)) return;
      var L = d.seq.length;
      for (var i = seg.a; i + L <= seg.b; i++) {
        var bad = [], ok = true;
        for (var x = 0; x < L && ok; x++) {
          var it = g[i + x];
          // stay inside one section; only the landing chord may be the next section's first
          if (it.sec !== g[i].sec && !(d.cad && x === L - 1 && g[i + x - 1].sec === g[i].sec)) { ok = false; break; }
          if (!d.seq[x].some(function (e) { return fits(e, it.c, seg.k); })) { bad.push(x); if (!near || bad.length > 1) ok = false; }
        }
        if (!ok || (near && bad.length !== 1)) continue;
        if (near) {
          var c = g[i + bad[0]].c, e = d.seq[bad[0]][0], id = (c.root - seg.k + 12) % 12 + c.type;
          var swap = (SUB[e.s + e.type] || []).indexOf(id) >= 0;
          var flip = (c.root - seg.k + 12) % 12 === e.s && c.type !== e.type;
          if (!swap && !flip) continue;
          out.push({ a: i, b: i + L - 1, d: d, off: bad[0], want: e.txt, how: swap ? 'swap' : 'flip' });
        } else out.push({ a: i, b: i + L - 1, d: d });
      }
    });
    return out;
  }
  // best non-overlapping set; longer wins (cubed), then whatever starts a line
  function choose(ms, g, taken) {
    ms = ms.filter(function (m) { return !taken.some(function (t) { return m.a <= t.b && t.a <= m.b && !(t.b === m.a && t.d && t.d.cad && t.b > t.a); }); });
    ms.forEach(function (m) {
      var L = m.b - m.a + 1, s = g[m.a], p = g[m.a - 1];
      m.w = L * L * L + (!p || p.sec !== s.sec ? 1.5 : p.li !== s.li ? 0.5 : 0) - m.a * 1e-4;
    });
    ms.sort(function (x, y) { return x.b - y.b || x.a - y.a; });
    var best = [], i, j;
    for (i = 0; i < ms.length; i++) {
      best[i] = { w: ms[i].w, prev: -1 };
      for (j = 0; j < i; j++) {
        var clear = ms[j].b < ms[i].a || (ms[j].b === ms[i].a && ms[j].d.cad);
        if (clear && best[j].w + ms[i].w > best[i].w) best[i] = { w: best[j].w + ms[i].w, prev: j };
      }
    }
    var at = -1, out = [];
    best.forEach(function (b, i) { if (at < 0 || b.w > best[at].w) at = i; });
    while (at >= 0) { out.unshift(ms[at]); at = best[at].prev; }
    return out;
  }

  // ---- single chords from outside the key
  function outsider(c, next, key, tonic) {
    var s = (c.root - key.tonic + 12) % 12, a = T.analyse(NOTE[c.root] + (c.type === 'min' ? 'm' : c.type === 'dim' ? 'dim' : c.dom ? '7' : ''), key);
    var par = NOTE[key.tonic] + (key.minor ? '' : 'm');
    function goes(root) { return !!next && next.root === root; }
    if (!key.minor && s === 0 && c.dom && goes((key.tonic + 5) % 12))
      return { n: 'V/IV', sure: true, why: 'Home with a flat 7 added. That one note turns home into the V of IV, so it stops resting and pushes to IV.' };
    if (!key.minor && s === 10 && c.dom)
      return { n: 'backdoor V', sure: true, why: 'bVII7, borrowed from ' + par + '. It can replace V7: its b6 falls a half step on the way home.' };
    if (!key.minor && s === 1 && c.dom && goes(key.tonic))
      return { n: 'tritone sub', sure: true, why: 'Replaces V7. Both chords share the same 3rd and 7th, and the bass drops a half step to home.' };
    if (!a) return null;
    if (a.tag && /^from/.test(a.tag))
      return { n: 'borrowed', sure: true, why: 'Modal interchange: this chord lives in ' + par + ', the parallel ' + (key.minor ? 'major' : 'minor') +
        '. Same home note, different scale, so the mood shifts for a second without leaving the key.' };
    if (a.tag) {
      var to = (c.root + (c.type === 'dim' ? 1 : 5)) % 12, tn = a.tag.split('/')[1];
      var hit = goes(to) || (c.type === 'dim' && !!next && next.bass === to);
      return { n: a.tag, sure: hit, why: 'Secondary dominant: for one moment ' + tn + ' is treated like home, and this is its ' + a.tag.split('/')[0] + '. ' +
        (hit ? 'It goes exactly where it pulls.' : 'Here it does not go to ' + tn + ', so the pull is left hanging. It may just be there for colour.') };
    }
    if (!a.fn) return { n: 'outside', sure: false, why: 'Not in the key, not borrowed from ' + par + ', and not the V of anything here. Could be a passing chord, or a typo on the sheet.' };
    return null;
  }

  function job(t, key) {
    var c = read(t), a = T.analyse(t, key);
    if (!c || !a) return '';
    var s = (c.root - key.tonic + 12) % 12;
    if (!key.minor && s === 10 && c.dom) return 'backdoor: lands softly on home';
    if (a.tag && /^from/.test(a.tag)) return 'borrowed ' + a.tag.replace('from', 'from the parallel');
    if (a.tag) return 'pulls to ' + a.tag.split('/')[1];
    if (a.fn === 'T') return s === 0 ? 'home' : (key.minor ? 'home-ish, brighter' : s === 9 ? 'home, but sad' : 'home-ish, unsettled');
    if (a.fn === 'S') return 'away from home';
    if (a.fn === 'D') return 'tension, wants home';
    return 'from outside the key';
  }

  function keyName(k, minor, list) {
    var root = (k + (minor ? 9 : 0)) % 12, hit = list.filter(function (x) { var c = x.c; return c && c.root === root; })[0];
    return (hit ? hit.t.match(/^[A-G][#b♯♭]?/)[0] : NOTE[root]) + (minor ? 'm' : '');
  }

  // where the song STARTS: a sheet that changes key later can tie or fool a whole-song key guess (and
  // dochord's own label), so if the opening plainly sits in another key, count from that one
  function opening(list, home) {
    var a = [];
    for (var i = 0; i < list.length && (a.length < 8 || list[i].sec === list[i - 1].sec) && a.length < 24; i++) a.push(list[i].t);
    return a.length < 6 ? home : T.pickKey(home, a).key || home;
  }

  function find(list, home) {
    var none = { keys: list.map(function () { return home; }), labels: [], changes: 0 };
    if (!home || home.tonic === null) return none;
    var idx = [], L = [], cs = [];
    list.forEach(function (x, i) { var c = read(x.t); if (c) { idx.push(i); L.push({ t: x.t, sec: x.sec, li: x.li, c: c }); cs.push(c); } });
    // groups: the same chord written again isn't a move (C C D -> C D)
    var g = [];
    L.forEach(function (x, i) {
      var p = g[g.length - 1];
      if (p && p.sec === x.sec && p.c.root === x.c.root && p.c.type === x.c.type && p.c.bass === x.c.bass) { p.last = i; if (x.c.dom && !p.c.dom) { p.c = x.c; p.at = i; } return; }
      g.push({ c: x.c, sec: x.sec, li: x.li, first: i, last: i, at: i });
    });
    if (!g.length) return none;
    var minor = home.minor, rel = minor ? (home.tonic + 3) % 12 : home.tonic;
    var segs = segments(g, rel), labels = [], keys = none.keys.slice(), changes = 0;
    function lastOn(gi) { var e = g[gi].first; while (e < g[gi].last && L[e + 1].li === L[e].li) e++; return e; }
    // a chord held over from the line before: the pattern starts where it's written again
    function firstOn(gi) { var f = g[gi].last; while (f > g[gi].first && L[f - 1].li === L[f].li) f--; return f; }
    function row(from, to, key) {
      var out = [];
      for (var i = from; i <= to; i++) if (!out.length || out[out.length - 1].t !== L[i].t) out.push({ t: L[i].t, rn: T.toNumeral(L[i].t, key), job: job(L[i].t, key) });
      return out;
    }

    segs.forEach(function (seg, si) {
      var key = { tonic: minor ? (seg.k + 9) % 12 : seg.k, minor: minor };
      var end = si + 1 < segs.length ? g[segs[si + 1].a].first : L.length;
      for (var i = g[seg.a].first; i < end; i++) keys[idx[i]] = key;
      var prevK = si ? segs[si - 1].k : rel;
      if (seg.k !== prevK) { changes++; labels.push(keyLabel(seg.a, prevK, seg.k, true)); }
      (seg.hunch || []).forEach(function (h) { labels.push(keyLabel(h.a, seg.k, h.k, false)); });

      var all = matches(g, seg, minor, false).concat(bassWalks(g).filter(function (m) { return m.a >= seg.a && m.b < seg.b; }));
      // line cliches live on un-merged chords: turn them into group spans
      var cl = cliches(L, cs).filter(function (m) { return m.from >= g[seg.a].first && m.to < end; });
      cl.forEach(function (m) {
        var a = 0, b = 0; g.forEach(function (x, i) { if (x.first <= m.from) a = i; if (x.first <= m.to) b = i; });
        labels.push({ type: 'prog', from: m.from, to: m.to, name: m.d.n, why: m.d.why, sure: true, chords: row(m.from, m.to, key), inside: [], key: key });
        m.a = a; m.b = b;
      });
      var sure = choose(all, g, cl.filter(function (m) { return m.b > m.a; }));
      var near = choose(matches(g, seg, minor, true), g, sure.concat(cl));
      sure.concat(near).forEach(function (m) {
        var from = firstOn(m.a), shared = m.b > m.a && firstOn(m.b) === g[m.b].first && sure.concat(near).some(function (o) { return o !== m && o.a === m.b; }), to = shared ? g[m.b].first : lastOn(m.b), inside = [];
        all.forEach(function (o) {
          var n = name(o.d, minor);
          if (o !== m && o.a >= m.a && o.b <= m.b && o.b - o.a < m.b - m.a && n !== name(m.d, minor) && inside.indexOf(n) < 0) inside.push(n);
        });
        var why = minor && m.d.minWhy || m.d.why;
        if (m.want) {
          var at = L[g[m.a + m.off].first].t, rn = T.toNumeral(at, key);
          why = 'Not exactly: this one has ' + rn + ' where it should be ' + m.want + (m.how === 'swap' ? '. Those two share most of their notes, so it does nearly the same job. ' : '. Same root, different colour. ') + why;
        }
        labels.push({ type: 'prog', from: from, to: to, shared: shared, name: name(m.d, minor), why: why, sure: !m.want, chords: row(from, to, key), inside: inside, key: key });
      });
      for (i = seg.a; i < seg.b; i++) {
        var o = outsider(g[i].c, g[i + 1] && g[i + 1].c, key);
        if (o) labels.push({ type: 'chord', from: g[i].at, to: g[i].at, name: o.n, why: o.why, sure: o.sure, chords: row(g[i].at, g[i].at, key), inside: [], key: key });
      }
    });
    function keyLabel(gi, a, b, ok) {
      var i = g[gi].first, d = (b - a + 12) % 12, up = d <= 6, n = up ? d : 12 - d;
      var A = keyName(a, minor, L), B = keyName(b, minor, L);
      return { type: 'key', from: i, to: i, name: 'key ' + A + ' → ' + B, sure: ok, chords: [], inside: [],
        why: ok ? 'From here the chords stop fitting ' + A + ' and fit ' + B + ', ' + n + (n === 1 ? ' semitone ' : ' semitones ') + (up ? 'up' : 'down') + '. Home has moved, so every chord gets a new job.'
          : 'For a few chords this fits ' + B + ' better than ' + A + '. Too short to be sure: it may only be borrowing. Numerals stay in ' + A + '.' };
    }

    // singles sitting inside a bracket become its dot; "first" = full name, later ones in the section are faint
    labels.sort(function (a, b) { return a.from - b.from || b.to - a.to; });
    var seen = {}, progs = labels.filter(function (l) { return l.type === 'prog'; });
    labels = labels.filter(function (l) {
      if (l.type !== 'chord') return true;
      var hosts = progs.filter(function (p) { return p.from <= l.from && p.to >= l.from; });
      if (!hosts.length) return true;
      hosts[0].dots = (hosts[0].dots || []).concat({ i: idx[l.from], t: l.chords[0].t, name: l.name, why: l.why });
      return false;
    });
    labels.forEach(function (l) {
      var id = L[l.from].sec + '|' + l.type + '|' + l.name + '|' + l.sure + (l.type === 'chord' ? l.chords[0].t : '');
      l.first = l.type === 'key' || !seen[id]; seen[id] = 1;
      l.from = idx[l.from]; l.to = idx[l.to];
    });
    return { keys: keys, labels: labels, changes: changes };
  }

  return { find: find, opening: opening, patterns: P };
})();



// Draws what progressions.js found: brackets with names over the chords, and the card you get by tapping one.
// Everything lives in its own layer next to the sheet (never inside it), so dochord's transpose / Compact /
// Full view and play-along's line reading see the page exactly as before.

var TheoryView = (function () {
  var views = { page: null, full: null };   // { th, els, layer, sig }
  var card = null, timer = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function draw(which, th, els) {
    var v = views[which];
    if (!th || !els.length) {
      if (v) { v.layer.remove(); views[which] = null; closeCard(); if (which === 'page') roomOff(); }
      if (!views.page && !views.full && timer) { clearInterval(timer); timer = null; }
      return;
    }
    if (!v) v = views[which] = { layer: document.createElement('div'), sig: '' };
    v.layer.className = 'th-layer th-' + which;
    v.th = th; v.els = els;
    place(which);
    // fonts landing, text size, Compact, Full view re-fitting, window size: re-measure when anything moved
    if (!timer) timer = setInterval(function () { place('page'); place('full'); }, 300);
  }

  function place(which) {
    var v = views[which];
    if (!v) return;
    var host = which === 'full' ? document.getElementById('cj1wrap') : document.body, sh = which === 'full' ? document.getElementById('cj1sh') : null;
    if (!host || (sh === null && which === 'full') || !v.els[0].isConnected) { v.layer.remove(); v.sig = ''; if (which === 'full') views.full = null; return; }
    if (which === 'page' && document.getElementById('cj1wrap')) return;          // covered anyway
    var ox, oy, clip = null;
    if (sh) { clip = sh.getBoundingClientRect(); ox = clip.left; oy = clip.top; }
    else if (getComputedStyle(host).position !== 'static') { var b = host.getBoundingClientRect(); ox = b.left + host.clientLeft; oy = b.top + host.clientTop; }
    else { ox = -window.scrollX; oy = -window.scrollY; }
    var R = v.els.map(function (e) { var r = box(e); return { l: r.left - ox, r: r.right - ox, t: r.top - oy, b: r.bottom - oy }; });
    var sig = R.map(function (r) { return Math.round(r.l) + ',' + Math.round(r.t) + ',' + Math.round(r.r); }).join(';') + '|' +
      v.th.labels.map(function (l) { return l.from + l.name + l.to; }).join(';') + (clip ? clip.width + 'x' + clip.height : '');
    if (sig === v.sig && v.layer.isConnected) return;
    if (which === 'page' && makeRoom(v)) { v.sig = ''; return place(which); }      // lines moved: measure again
    v.sig = sig;
    if (sh) { v.layer.style.cssText = 'left:' + sh.offsetLeft + 'px;top:' + sh.offsetTop + 'px;width:' + clip.width + 'px;height:' + clip.height + 'px'; }
    if (v.layer.parentNode !== host) host.appendChild(v.layer);
    paint(v, R);
  }

  // Open the chord lines up just enough for a name: measure the real gap between each line's chords and the
  // words above, and grow the padding by what's missing. Lines with a key label above a name get one more row.
  var pad = 0, tries = 0;
  function roomOff() {
    pad = tries = 0;
    document.documentElement.style.removeProperty('--th-pad');
    document.querySelectorAll('.th-tall').forEach(function (e) { e.classList.remove('th-tall'); });
  }
  function makeRoom(v) {
    if (tries > 5) { tries = 0; return false; }
    var moved = false, short = 0, seen = [], starts = {};
    v.th.labels.forEach(function (l) { if (l.type !== 'key') starts[l.from] = 1; });
    var tall = v.th.labels.filter(function (l) { return l.type === 'key' && starts[l.from]; }).map(function (l) { return v.els[l.from].closest('p'); });
    document.querySelectorAll('.th-tall').forEach(function (e) { if (tall.indexOf(e) < 0) { e.classList.remove('th-tall'); moved = true; } });
    tall.forEach(function (e) { if (e && !e.classList.contains('th-tall')) { e.classList.add('th-tall'); moved = true; } });
    v.els.forEach(function (e) {
      var q = e.closest('p'), up = q && q.previousElementSibling;
      if (!q || seen.indexOf(q) >= 0) return;
      seen.push(q);
      if (!up || up.tagName !== 'P') return;
      var g = document.createRange(); g.selectNodeContents(up);
      var t = box(e).top, rs = Array.prototype.filter.call(g.getClientRects(), function (x) { return x.width > 1 && x.height > 6; });
      var words = Array.prototype.reduce.call(up.childNodes, function (a, n) {      // the words only, not the tall chord boxes
        if (n.nodeType !== 3 || !n.data.trim()) return a;
        g.selectNodeContents(n); return Math.max(a, g.getBoundingClientRect().bottom);
      }, -1e9);
      var gap = t - words;
      if (rs.length && gap > -60 && gap < 200) short = Math.max(short, 22 - gap);    // other column: no gap to speak of
    });
    if (short > 1) { pad += Math.ceil(short); document.documentElement.style.setProperty('--th-pad', pad + 'px'); moved = true; }
    tries = moved ? tries + 1 : 0;
    return moved;
  }

  // Where the chord's letters really are. dochord's chord boxes are far taller than the letters in them, so
  // the box top is no use: drop an empty marker in once per size to find the text baseline, then remember it.
  var base = {};
  function box(e) {
    var r = e.getBoundingClientRect(), on = e.matches('span.c_chord') && e.hasAttribute('data-rn');
    var cs = getComputedStyle(e, on ? (document.documentElement.getAttribute('data-rn-mode') === 'both' ? '::before' : '::after') : null);
    var fs = parseFloat(cs.fontSize) || 16, id = e.tagName + fs + '|' + Math.round(r.height);
    if (base[id] === undefined) {
      var m = document.createElement('span');
      m.style.cssText = 'display:inline-block;width:0;height:0;margin:0;padding:0;border:0;vertical-align:baseline';
      e.appendChild(m);
      var y = m.getBoundingClientRect().bottom - r.top;
      m.remove();
      base[id] = y > 0 && y <= r.height + fs ? y : r.height / 2 + fs * 0.36;
    }
    var bottom = r.top + base[id];
    return { left: r.left, right: Math.max(r.right, r.left + fs * 0.6), top: bottom - fs * 0.74, bottom: bottom };
  }

  function paint(v, R) {
    v.layer.textContent = '';
    var ROW = v.layer.classList.contains('th-full') ? Math.max(9, Math.min(18, (R[0].b - R[0].t) * 1.05)) : 18;
    v.layer.style.setProperty('--th-row', ROW + 'px');
    var bits = [];
    v.th.labels.forEach(function (l) {
      // one piece per visual row (a pattern can run over two lyric lines, and lines can wrap)
      var rows = [];
      for (var i = l.from; i <= l.to; i++) {
        var r = R[i], last = rows[rows.length - 1];
        if (last && Math.abs(last.t - r.t) < 6 && r.l >= last.l) { last.r = Math.max(last.r, r.r); last.to = i; }
        else rows.push({ t: r.t, l: r.l, r: r.r, from: i, to: i });
      }
      if (l.shared && rows.length) {                                             // landing chord also opens the next bracket
        var e = rows[rows.length - 1], q = R[l.to];
        if (e.from < e.to) e.r = q.l + (q.r - q.l) * 0.4; else if (rows.length > 1) rows.pop();
      }
      rows.forEach(function (w, n) { bits.push({ l: l, w: w, open: n > 0, more: n < rows.length - 1, n: n }); });
    });
    // room for each name = up to the next thing on the same row
    bits.forEach(function (b) {
      var lim = Infinity;
      bits.forEach(function (o) { if (o !== b && Math.abs(o.w.t - b.w.t) < 6 && o.w.l > b.w.l + 2 && (o.l.type === 'key') === (b.l.type === 'key')) lim = Math.min(lim, o.w.l); });
      b.room = lim - b.w.l - 6;
    });
    // the name goes where the pattern STARTS; only if it can't fit there, on the roomiest later piece
    v.th.labels.forEach(function (l) {
      var mine = bits.filter(function (b) { return b.l === l; }), need = l.name.length * ROW * 0.42 + 12;
      var pick = mine.filter(function (b) { return b.room >= need; })[0] || mine.slice().sort(function (a, b) { return b.room - a.room; })[0];
      if (pick) pick.named = true;
    });
    bits.forEach(function (b) {
      var l = b.l, w = b.w, e = document.createElement('button');
      e.type = 'button';
      e.className = 'th-b th-' + l.type + (l.sure ? '' : ' th-maybe') + (l.first ? '' : ' th-again') + (b.open ? ' th-open' : '') + (b.more ? ' th-more' : '');
      // a key label sits on the normal row, and only moves up one when a name is already there
      var up = l.type === 'key' && bits.some(function (o) { return o !== b && Math.abs(o.w.t - w.t) < 6 && o.w.l < w.l + 110 && o.w.r > w.l - 4; }) ? ROW + 3 : 0;
      e.style.left = w.l + 'px';
      e.style.top = (w.t - ROW - 3 - up) + 'px';
      if (l.type === 'prog') e.style.width = Math.max(14, w.r - w.l) + 'px';
      var text = l.name + (l.sure ? '' : '?');
      e.setAttribute('aria-label', text);
      if (b.named && (l.first || l.type === 'chord')) {
        var s = document.createElement('span');
        s.textContent = text;
        if (b.room < 400) s.style.maxWidth = Math.max(18, b.room - (l.type === 'prog' ? 8 : 0)) + 'px';
        e.appendChild(s);
      }
      (l.dots || []).forEach(function (d) {
        if (d.i < w.from || d.i > w.to) return;
        var o = document.createElement('i'), q = R[d.i];
        o.style.left = (q.r - w.l) + 'px';
        e.appendChild(o);
      });
      e.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); openCard(l, e); });
      v.layer.appendChild(e);
    });
  }

  function openCard(l, at) {
    closeCard();
    card = document.createElement('div');
    card.className = 'th-card';
    card.setAttribute('role', 'dialog');
    card.innerHTML = '<b class="th-t">' + esc(l.name) + (l.sure ? '' : '?') + '</b>' +
      (l.sure ? '' : '<span class="th-u">not sure about this one</span>') +
      '<p>' + esc(l.why) + '</p>' +
      (l.chords.length ? '<table>' + l.chords.map(function (c) {
        var a = ChordTheory.analyse(c.t, l.key);
        return '<tr><td class="th-rn" data-rn-fn="' + (a && a.fn || '') + '">' + esc(c.rn || '') + '</td><td>' + esc(c.t) + '</td><td>' + esc(c.job) + '</td></tr>';
      }).join('') + '</table>' : '') +
      (l.dots || []).filter(function (d, i, a) { return a.findIndex(function (x) { return x.t === d.t; }) === i; })
        .map(function (d) { return '<p class="th-d"><b>' + esc(d.t) + ', ' + esc(d.name) + '.</b> ' + esc(d.why) + '</p>'; }).join('') +
      (l.inside.length ? '<p class="th-in">Also inside: ' + l.inside.map(esc).join(', ') + '</p>' : '');
    (document.getElementById('cj1wrap') || document.body).appendChild(card);
    var r = at.getBoundingClientRect(), c = card.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight;
    card.style.left = Math.max(10, Math.min(W - c.width - 10, r.left)) + 'px';
    // under the chord row, or above the bracket if there's no room
    var below = r.bottom + 34;
    card.style.top = Math.max(10, below + c.height < H - 10 ? below : r.top - c.height - 8) + 'px';
    setTimeout(function () {
      document.addEventListener('pointerdown', outside, true);
      document.addEventListener('keydown', key, true);
      window.addEventListener('scroll', closeCard, { once: true, passive: true });
    }, 0);
  }
  function outside(e) { if (card && !card.contains(e.target)) closeCard(); }
  function key(e) { if (e.key === 'Escape' && card) { e.stopPropagation(); closeCard(); } }
  function closeCard() {
    if (!card) return;
    card.remove(); card = null;
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', key, true);
    window.removeEventListener('scroll', closeCard);
  }

  return { draw: draw };
})();

// Overlays Roman-numeral chord names on dochord.com song pages.
// The site's own chord text is left untouched (its transpose JS keeps working);
// we hide it with CSS and show data-rn through ::after.

(function () {
  var CHORD_SEL = 'span.c_chord';
  var KEY_SEL = '.single-key__select-label';
  var settings = { mode: 'numeral', theory: false, thkey: 'new' }; // mode 'numeral' | 'both' | 'off'; theory = progression names; thkey 'new' | 'same' after a key change
  var theory = null;           // last analysis of the sheet on screen
  var scheduled = false;

  function currentKey(chords) {
    var label = document.querySelector(KEY_SEL);
    var key = label ? ChordTheory.parseKey(label.textContent) : null;
    var p = ChordTheory.pickKey(key, chords.map(function (el) { return el.textContent; }));
    return { key: p.key, guessed: p.fromChords };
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

  function save(k, v) {
    settings[k] = v;
    var o = {}; o[k] = v;
    if (hasChromeStorage()) chrome.storage.sync.set(o);
    else try { localStorage.setItem('rn-' + k, String(v)); } catch (e) {}
    schedule();
  }

  // "Theory :" row, same look: Off / On, and (only when the song changes key) New key / Same key
  function ensureTheoryRow(after) {
    var row = document.getElementById('rn-theory');
    if (!row) {
      row = document.createElement('div');
      row.id = 'rn-theory';
      row.className = 'single-action';
      var item = function (k, v, glyph, text, title) {
        return '<a class="single-action-view-item" href="javascript:;" data-th-set="' + k + ':' + v + '" title="' + title +
          '"><div class="single-action-view-item__icon rn-glyph">' + glyph + '</div><div class="single-action-view-item__text">' + text + '</div></a>';
      };
      row.innerHTML = '<div class="single-action-view"><div class="single-action-view-title">Theory :</div><div class="single-action-view-list">' +
        item('theory', 'true', '2-5-1', 'On', 'Show progression names over the chords') + item('theory', 'false', '–', 'Off', 'Hide progression names') +
        '</div></div><div class="single-action-view rn-keys"><div class="single-action-view-title">After key change :</div><div class="single-action-view-list">' +
        item('thkey', 'new', 'I', 'New key', 'Numerals count from the new key') + item('thkey', 'same', 'II', 'Same key', 'Numerals keep counting from the first key') + '</div></div>';
      row.addEventListener('click', function (e) {
        var a = e.target.closest('[data-th-set]');
        if (!a) return;
        var kv = a.getAttribute('data-th-set').split(':');
        save(kv[0], kv[0] === 'theory' ? kv[1] === 'true' : kv[1]);
      });
      after.insertAdjacentElement('afterend', row);
    }
    row.querySelectorAll('[data-th-set]').forEach(function (a) {
      var kv = a.getAttribute('data-th-set').split(':');
      a.classList.toggle('rn-on', String(settings[kv[0]]) === kv[1]);
    });
    row.classList.toggle('rn-haskeys', !!(settings.theory && theory && theory.changes));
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
    ensureTheoryRow(row);
  }

  function render() {
    scheduled = false;
    var root = document.documentElement;
    root.setAttribute('data-rn-mode', settings.mode);
    root.toggleAttribute('data-th', !!settings.theory);
    var chords = Array.prototype.slice.call(document.querySelectorAll(CHORD_SEL));
    var info = chords.length ? currentKey(chords) : null;
    if (settings.theory && info && info.key) {
      var list = sheetList(chords);
      info.key = ChordProgressions.opening(list, info.key);
      theory = ChordProgressions.find(list, info.key);
    } else theory = null;
    ensureToggle();
    if (!info) return;
    // follow the site's text-size control: numeral size = the lyric line's size
    var p = chords[0].parentElement;
    if (p) root.style.setProperty('--rn-size', getComputedStyle(p).fontSize);
    chords.forEach(function (el, i) {
      var key = keyAt(theory, i, info.key);
      // function colour (home / away / tension) so the chord reads at a glance, numeral or letter
      var an = key ? ChordTheory.analyse(el.textContent, key) : null, fn = an && an.fn ? an.fn : '';
      if ((el.getAttribute('data-rn-fn') || '') !== fn) { if (fn) el.setAttribute('data-rn-fn', fn); else el.removeAttribute('data-rn-fn'); }
      var rn = settings.mode === 'off' ? null : ChordTheory.toNumeral(el.textContent, key);
      if (rn) {
        if (el.getAttribute('data-rn') !== rn) el.setAttribute('data-rn', rn);
        if (el.getAttribute('data-rn-letter') !== el.textContent.trim()) el.setAttribute('data-rn-letter', el.textContent.trim());
      } else if (el.hasAttribute('data-rn')) {
        el.removeAttribute('data-rn');
      }
    });
    root.toggleAttribute('data-rn-guessed', !!info.guessed);
    renderFull(info.key);
    if (typeof TheoryView !== 'undefined') TheoryView.draw('page', theory, chords);
  }

  function keyAt(th, i, home) { return th && settings.thkey === 'new' && th.keys[i] ? th.keys[i] : home; }
  // the sheet as the engine wants it: chord text + which section + which line (sections = <hr> / boxed INTRO)
  function sheetList(els) {
    var box = els[0].closest('.single-entry-content-cord') || document.body, sec = 0, lastBq, hr = false, started = false, of = new Map(), n = 0;
    box.querySelectorAll('p, hr').forEach(function (e) {
      if (e.tagName === 'HR') { hr = true; return; }
      var bq = e.closest('blockquote');
      if (started && (hr || bq !== lastBq)) sec++;
      started = true; hr = false; lastBq = bq;
      of.set(e, { sec: sec, li: n++ });
    });
    return els.map(function (el) {
      var o = of.get(el.closest('p')) || { sec: sec, li: n };
      return { t: el.textContent.trim(), sec: o.sec, li: o.li };
    });
  }

  // dochord's "Full" view (#cj1wrap) rebuilds the sheet as its own plain text: chords are <i> (lyric
  // lines) and <b> (INTRO/INSTRU rows), not span.c_chord. It's a throwaway copy, so rewrite them in place.
  function renderFull(key0) {
    var els = document.querySelectorAll('#cj1wrap .cj1a > i, #cj1wrap .cj1s b');
    els = Array.prototype.slice.call(els);
    var th = null;
    if (settings.theory && els.length) {
      // .cj1b = a break between sections, .cj1g = a boxed INTRO / INSTRU
      var sec = 0, last = null, lines = [];
      document.querySelectorAll('#cj1sh > *').forEach(function (b) {
        if (b.classList.contains('cj1b')) { sec++; last = null; return; }
        var boxed = b.classList.contains('cj1g');
        if (last !== null && last !== boxed) sec++;
        last = boxed;
        b.setAttribute('data-th-sec', sec);
      });
      th = ChordProgressions.find(els.map(function (el) {
        var ln = el.closest('.cj1p, .cj1s'), b = el.closest('[data-th-sec]');
        if (lines.indexOf(ln) < 0) lines.push(ln);
        return { t: el.getAttribute('data-rn-letter') || el.textContent.trim(), sec: b ? +b.getAttribute('data-th-sec') : 0, li: lines.indexOf(ln) };
      }), key0);
    }
    fullButton();
    els.forEach(function (el, i) {
      var key = keyAt(th, i, key0);
      var letter = el.getAttribute('data-rn-letter') || el.textContent.trim();
      if (!letter) return;
      var rn = settings.mode === 'off' || !key ? null : ChordTheory.toNumeral(letter, key);
      var an = key ? ChordTheory.analyse(letter, key) : null;
      var want = settings.mode + '|' + (rn || letter) + '|' + (an && an.fn || '');
      if (el.getAttribute('data-rn-shown') === want) return;
      el.setAttribute('data-rn-letter', letter);
      el.setAttribute('data-rn-shown', want);
      if (an && an.fn) el.setAttribute('data-rn-fn', an.fn); else el.removeAttribute('data-rn-fn');
      el.classList.add('rn-full');
      if (!rn) el.textContent = letter;
      else if (settings.mode === 'both') el.innerHTML = rn + '<sub>' + letter.replace(/[&<>]/g, '') + '</sub>';
      else el.textContent = rn;
    });
    if (typeof TheoryView !== 'undefined') TheoryView.draw('full', th, els);
  }

  // a Theory on/off button in the Full view's own bottom bar
  function fullButton() {
    var bar = document.getElementById('cj1bar');
    if (!bar) return;
    var b = document.getElementById('rn-full-th');
    if (!b) {
      b = document.createElement('button');
      b.id = 'rn-full-th'; b.type = 'button'; b.textContent = '2-5-1'; b.title = 'Theory: show progression names';
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        save('theory', !settings.theory);
        // the lines need more / less room now: let dochord fit the sheet to the screen again
        setTimeout(function () { var f = document.getElementById('cj1fit'); if (f) f.click(); }, 80);
      });
      bar.appendChild(b);
    }
    b.classList.toggle('rn-on', !!settings.theory);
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
    try { settings.mode = localStorage.getItem('rn-mode') || 'numeral'; settings.theory = localStorage.getItem('rn-theory') === 'true'; settings.thkey = localStorage.getItem('rn-thkey') || 'new'; } catch (e) {}
  }
  if (hasChromeStorage()) {
    chrome.storage.sync.get({ mode: 'numeral', theory: false, thkey: 'new' }, function (s) { settings = s; schedule(); });
    chrome.storage.onChanged.addListener(function (ch) {
      ['mode', 'theory', 'thkey'].forEach(function (k) { if (ch[k]) { settings[k] = ch[k].newValue; schedule(); } });
    });
  }
  schedule();
})();

// Play-along mode for dochord.com song pages.
//  - Chrome extension (PC): talks to the local helper, which analyses new songs.
//  - Userscript (iPad/Android): REMOTE mode — reads timings the PC already published to
//    github.com/pratpuang/chord-timings. New songs have to be opened once on the PC first.
// A "Play :" row under the Chord row opens a full-screen view: the lyric line being sung, big, with
// its chords written above the words like the sheet, and the next line faint underneath (v1.7 - the
// beat-synced chord carousel is gone, his call 2026-12-17: "i just look at the chord on the lyric").
// Line timing = when it's SUNG (helper's lyric pass); until that lands, when its first chord starts.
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
  var KARA_V = 5;          // lyric-timing version (helper/lyrics.py KARA_V); older records get re-timed on open
  function stale(rec) {
    return !rec.refined || rec.kara === undefined || (rec.kara && rec.kara.length > 0 && (rec.kara_v || 1) < KARA_V);
  }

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
  function fmtTime(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function fmtDur(s) { return s ? Math.floor(s / 60) + ':' + ('0' + Math.round(s % 60)).slice(-2) : ''; }

  // dochord's chord list in page order, repeats of the same chord merged (G G Em Em -> G Em):
  // a "change" to the same chord isn't a change you play.
  function readChords() { return readSheet().chords; }

  // The sheet as lyrics: every chord span sits right before the syllable it lands on.
  // -> chords (merged as above), lines [{text}], pos[i] = [line index, char offset] of chord i.
  function readSheet() {
    var chords = [], pos = [], spans = [], lines = [], lineOf = new Map(), blkNow = 0;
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
      var rec = { i: lines.length, text: text.replace(/\s+$/, ''), at: at, blk: blkNow, p: p };
      lines.push(rec);
      lineOf.set(p, rec);
      return rec;
    }
    // every lyric line, chords or not: lines with no chord are still sung (and the speech model
    // needs the whole text, or it squeezes the gaps)
    var c0 = document.querySelector('span.c_chord');
    var box = c0 && (c0.closest('.single-entry-content-cord') || c0.closest('blockquote, article') || document.body);
    if (box) {
      // sections: dochord separates them with <hr>, and boxes INTRO/INSTRU in a <blockquote>
      var nodes = box.querySelectorAll(box.querySelector('p.cv-th') ? 'p.cv-th, hr' : 'p, hr');
      var hr = false, lastBq, started = false;
      Array.prototype.forEach.call(nodes, function (n) {
        if (n.tagName === 'HR') { hr = true; return; }
        var bq = n.closest('blockquote');
        if (started && (hr || bq !== lastBq)) blkNow++;
        started = true; hr = false; lastBq = bq;
        lineFor(n);
      });
    }
    var raw = [];
    document.querySelectorAll('span.c_chord').forEach(function (e) {
      var t = e.textContent.trim();
      if (!t) return;
      var ln = lineFor(e);
      raw.push({ t: t, li: ln.i, at: ln.at.has(e) ? ln.at.get(e) : 0, sp: e });
    });
    // "( 2 Times )" / "x2" under a block: it's PLAYED that many times, so the chords are too -
    // otherwise the list runs out halfway through and the screen sits on a stale chord
    lines.forEach(function (l) {
      var n = repeatCount(l.text);
      if (n < 2) return;
      var at = l.text.search(REPEAT), run = [], end = -1;
      raw.forEach(function (r, k) {
        if (lines[r.li].blk === l.blk && (r.li < l.i || (r.li === l.i && r.at < at))) { run.push(r); end = k; }
      });
      if (!run.length) return;
      var copies = [];
      for (var c = 1; c < n; c++) copies = copies.concat(run);
      raw.splice.apply(raw, [end + 1, 0].concat(copies));
    });
    raw.forEach(function (r) {
      if (r.t === chords[chords.length - 1]) return;
      chords.push(r.t);
      pos.push([r.li, r.at]);
      spans.push(r.sp);
    });
    return { chords: chords, pos: pos, spans: spans, lineEls: lines.map(function (l) { return l.p; }),
      lines: lines.map(function (l) { return l.text; }),
      blocks: lines.map(function (l) { return l.blk; }),
      // every chord written on each line, in order, as it's printed (no merging, no repeats)
      lc: lines.map(function (l) {
        var a = [];
        l.at.forEach(function (o, sp) { var t = sp.textContent.trim(); if (t) a.push({ t: t, at: o }); });
        return a.sort(function (x, y) { return x.at - y.at; });
      }) };
  }
  var REPEAT = /\(\s*(\d+)\s*(times?|ครั้ง|รอบ)\s*\)|(?:^|\s)[x×]\s*(\d+)\b/i;
  function repeatCount(t) {
    var m = REPEAT.exec(t || '');
    return m ? Math.min(8, +(m[1] || m[3])) : 1;
  }
  // a line worth showing as lyrics (not "INTRO : | | |" or a bare bar line)
  function lyricText(t) {
    var s = (t || '').replace(REPEAT, ' ').replace(/\(?\s*till\s+end\s*\)?/i, ' ')
      .replace(/^\s*(intro|outro|solo|instru\w*|ending|interlude|hook|riff)\s*:?/i, '')
      .replace(/[|()\[\]:*]/g, ' ');
    return /[\u0E01-\u0E4Ea-z]/i.test(s) ? t : '';
  }
  var NOTE = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  function currentKey(chords) {
    var label = document.querySelector('.single-key__select-label');
    var k = label ? ChordTheory.parseKey(label.textContent) : null;
    var p = ChordTheory.pickKey(k, chords);
    if (!p.fromChords) return { key: p.key, text: label.textContent.replace(/key/i, '').trim(), guessed: false };
    return { key: p.key, text: p.key ? NOTE[p.key.tonic] + (p.key.minor ? 'm' : '') : '', guessed: true };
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
      '<div class="single-action-view-item__text">Play along</div></a>' +
      '<a class="single-action-view-item" href="#" id="pa-song" title="เปิดเพลงในหน้านี้">' +
      '<div class="single-action-view-item__icon rn-glyph">&#9835;</div>' +
      '<div class="single-action-view-item__text">Play song</div></a></div></div>';
    row.querySelector('#pa-open').addEventListener('click', function (e) { e.preventDefault(); songStop(); open(); });
    row.querySelector('#pa-song').addEventListener('click', function (e) { e.preventDefault(); songToggle(); });
    anchor.insertAdjacentElement('afterend', row);
  }
  new MutationObserver(ensureButton).observe(document.documentElement, { childList: true, subtree: true });
  ensureButton();
  loadFonts();                     // Allo for the sheet's chords too, not just the overlay

  // ---------- "Play song": the music on the normal sheet page, no video in the way ----------
  // Same recording as play-along if one was picked (PC or iPad), else dochord's own video, else (PC)
  // the top YouTube result for the title. The player is invisible; a bar at the bottom drives it.
  // If the song has been timed (Play along once), the sheet follows: the line being played lights up
  // and scrolls into view. "Follow" off = just the controls.
  var song = null;
  function followOn() { try { return localStorage.getItem('pa:follow') !== '0'; } catch (e) { return true; } }
  function songToggle() {
    if (song) { songStop(); return; }
    loadFonts();
    var bar = el('div', 'pa-bar',
      '<button class="pa-b-btn" data-s="back" title="Back 5 s (←)">&#8634;<small>5</small></button>' +
      '<button class="pa-b-btn pa-b-play" data-s="toggle" title="Play / pause (space)">&#9654;</button>' +
      '<button class="pa-b-btn" data-s="fwd" title="Forward 5 s (→)">&#8635;<small>5</small></button>' +
      '<span class="pa-b-time">0:00</span>' +
      '<input class="pa-b-seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek">' +
      '<span class="pa-b-dur">–:––</span>' +
      '<span class="pa-b-off" title="Lines early / late ([ and ])"><button data-s="early">&minus;</button><b>0.0s</b><button data-s="late">+</button></span>' +
      '<span class="pa-b-vol"><button data-s="mute" title="Mute (M)">&#128266;</button>' +
      '<input class="pa-b-volr" type="range" min="0" max="100" step="1" aria-label="Volume"></span>' +
      '<button class="pa-b-follow" data-s="follow" title="Follow the song on the sheet (F)">Follow</button>' +
      '<button class="pa-b-x" data-s="close" title="Stop (esc)">&#10005;</button>' +
      '<div class="pa-b-msg">Finding the song…</div>');
    var vbox = el('div', 'pa-hidden-v');
    document.body.appendChild(vbox);
    document.body.appendChild(bar);
    document.documentElement.classList.add('pa-song-on');
    song = { bar: bar, vbox: vbox, frame: null, t: 0, at: 0, state: -1, rate: 1, dur: 0, ready: false,
      follow: followOn(), vol: songVolSaved(), muted: false, sheet: null, rec: null, cur: -1, line: null, userAt: 0, raf: 0, dragging: false };
    document.getElementById('pa-song').classList.add('rn-on');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]');
      if (b) { e.preventDefault(); songControl(b.getAttribute('data-s')); }
    });
    var volr = bar.querySelector('.pa-b-volr');
    volr.value = song.vol;
    volr.addEventListener('input', function () {
      if (!song) return;
      song.vol = +volr.value; song.muted = song.vol === 0;
      try { localStorage.setItem('pa:vol', song.vol); } catch (e) {}
      songVolume();
    });
    var seek = bar.querySelector('.pa-b-seek');
    seek.addEventListener('input', function () { if (song) song.dragging = true; });
    seek.addEventListener('change', function () {
      if (!song) return;
      song.dragging = false;
      if (song.dur) songSeek(seek.value / 1000 * song.dur);
    });
    songPaint();
    var me = song;
    Promise.all([songVideo(), storeGet(), REMOTE ? fetchPublished() : Promise.resolve(null)]).then(function (r) {
      if (song !== me) return;
      var vid = r[0], rec = r[1], pub = r[2];
      if (!vid) { songMsg('No video found for this song. Open Play along once to pick one.'); return; }
      // timings only count if they belong to THIS recording and still match the sheet as printed
      var sheet = readSheet();
      var cand = [rec, pub].filter(function (x) { return x && x.video_id === vid && x.times && x.times.length === sheet.chords.length; })[0];
      song.sheet = sheet;
      song.rec = cand ? { video_id: vid, n: cand.times.length, times: cand.times, ends: cand.ends,
        offset: (rec && rec.video_id === vid && rec.offset) || cand.offset || 0, refined: cand.refined,
        kara: cand.kara || cand.karaoke, klines: cand.klines || cand.lines, kara_v: cand.kara_v } : null;
      if (cand === rec) song.rec = rec;               // keep the stored record so nudges save into it
      song.offset = song.rec ? song.rec.offset || 0 : 0;
      song.vid = vid;
      songFrame(!REMOTE);
      song.lines = song.rec ? buildCards(song.rec, sheet) : null;
      songMsg(songNote());
      songPaint();
      songTick();
      if (!song.rec || stale(song.rec)) songTime(me);
    });
    window.addEventListener('message', songOnYT);
    window.addEventListener('keydown', songKey, true);
    ['wheel', 'touchmove'].forEach(function (n) { window.addEventListener(n, songUser, { passive: true }); });
  }
  function songNote() {
    if (song.note) return song.note;
    return song.rec ? '' : 'Not timed yet: plays, but the sheet won’t follow. Open Play along once.';
  }
  // never timed, or timed by an older version: get it (re)timed while the song plays, then follow live.
  // PC asks the helper; iPad takes what the PC published.
  function songTime(me) {
    function live() { return song === me; }
    function note(t) { if (live()) { me.note = t; songMsg(songNote()); } }
    function take(d) {
      if (!live() || !d || !d.times || d.video_id !== me.vid || d.times.length !== me.sheet.chords.length) return;
      me.rec = { video_id: me.vid, n: d.times.length, times: d.times, ends: d.ends, offset: me.offset || 0,
        refined: !!d.refined, kara: d.karaoke, klines: d.lines, kara_v: d.kara_v };
      storeSet(me.rec);
      me.lines = buildCards(me.rec, me.sheet);
      me.cur = -2;
      songPaint();
    }
    if (REMOTE) {
      fetchPublished().then(function (d) { if (d && !stale({ refined: d.refined, kara: d.karaoke, kara_v: d.kara_v })) take(d); });
      return;
    }
    var fast = false;
    function look() {
      if (!live()) return;
      helper('/status/' + songId).then(function (r) {
        if (!live()) return;
        var s = r.ok && r.data;
        if (!s || s.state === 'error' || s.state === 'none') { note(''); return; }
        if (s.state === 'done') { take(s.result); note(''); return; }
        if (s.state === 'refining' && !fast) { fast = true; if (!me.rec) take(s.result); }   // chord timing first, singing later
        note(me.rec ? 'Rough timing for now. The proper one swaps in by itself in a few minutes.' : 'Timing this song… the sheet starts following in about a minute.');
        setTimeout(look, 2500);
      });
    }
    helper('/analyze', 'POST', { song_id: songId, video_id: me.vid, chords: me.sheet.chords,
      lines: me.sheet.lines, pos: me.sheet.pos, title: songTitle() }).then(function (r) { if (r.ok) look(); });
  }
  function songStop() {
    if (!song) return;
    clearInterval(song.hello);
    cancelAnimationFrame(song.raf);
    songMark(-1);
    song.bar.remove();
    song.vbox.remove();
    song = null;
    document.documentElement.classList.remove('pa-song-on');
    window.removeEventListener('message', songOnYT);
    window.removeEventListener('keydown', songKey, true);
    ['wheel', 'touchmove'].forEach(function (n) { window.removeEventListener(n, songUser); });
    var b = document.getElementById('pa-song');
    if (b) b.classList.remove('rn-on');
  }
  // PC: the helper's own downloaded copy of the song, played by an extension page (player.html) - full
  // quality. A hidden YouTube player streams whatever its tiny size earns it, which sounds awful.
  // iPad, or the helper is off / can't get the file: YouTube, kept big (quality follows player size).
  function songFrame(local) {
    clearInterval(song.hello);
    song.vbox.innerHTML = '';
    song.local = local; song.ready = false;
    var f = el('iframe');
    f.allow = 'autoplay; encrypted-media';
    f.src = local ? chrome.runtime.getURL('player.html') + '?v=' + song.vid
      : YT + '/embed/' + song.vid + '?enablejsapi=1&playsinline=1&rel=0&autoplay=1&controls=0&vq=hd1080&origin=' + encodeURIComponent(location.origin);
    song.frame = f;
    song.vbox.appendChild(f);
    // iPad Safari won't start sound until the video itself is tapped: show it until it plays
    song.vbox.classList.toggle('pa-tap', REMOTE);
    song.hello = setInterval(function () {
      if (!song || song.ready) return;
      if (song.local) songPost({ pa: 'cmd', func: 'hello' });
      else songPost({ event: 'listening', id: 'pa-song', channel: 'widget' });
    }, 250);
  }
  function songVolSaved() { var v = parseInt(localStorage.getItem('pa:vol'), 10); return v >= 0 && v <= 100 ? v : 100; }
  // volume lives in the player (extension audio or YouTube); same commands for both
  function songVolume() {
    if (!song) return;
    songCmd('setVolume', [song.vol]);
    songCmd(song.muted ? 'mute' : 'unMute');
    var b = song.bar.querySelector('[data-s="mute"]');
    b.innerHTML = song.muted || !song.vol ? '&#128263;' : song.vol < 50 ? '&#128265;' : '&#128266;';
    song.bar.querySelector('.pa-b-volr').style.setProperty('--v', (song.muted ? 0 : song.vol) + '%');
  }
  function songMsg(text) {
    var m = song && song.bar.querySelector('.pa-b-msg');
    if (m) { m.textContent = text; m.classList.toggle('pa-show', !!text); }
  }
  function songPost(o) {
    if (!song || !song.frame || !song.frame.contentWindow) return;
    if (song.local) song.frame.contentWindow.postMessage(o, new URL(song.frame.src).origin);
    else song.frame.contentWindow.postMessage(JSON.stringify(o), YT);
  }
  function songCmd(func, args) {
    songPost(song && song.local ? { pa: 'cmd', func: func, args: args || [] } : { event: 'command', func: func, args: args || [] });
  }
  function songOnYT(e) {
    if (!song || !song.frame || e.source !== song.frame.contentWindow) return;
    var d;
    if (song.local) {
      d = e.data;
      if (!d || d.pa !== 'audio') return;
      if (d.error) {
        if (song.ready && /^play:/.test(d.error)) { songMsg('Press ▶ to start.'); return; }
        songMsg('Helper couldn’t serve the song, so this is YouTube’s (lower-quality) audio.');
        songFrame(false);
        return;
      }
      d = { event: 'infoDelivery', info: d.info };
      if (song.state !== 1 && d.info.playerState === 1) songMsg(songNote());
    } else {
      if (e.origin !== YT) return;
      try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    }
    if (!d || !d.event) return;
    if (d.event === 'onError') {
      songMsg(d.info === 101 || d.info === 150 ? 'This video won’t play outside YouTube. Pick another in Play along.' : 'YouTube player error ' + d.info + '.');
      return;
    }
    if (d.event === 'onStateChange' && typeof d.info === 'number') { song.state = d.info; song.at = performance.now(); }
    var info = d.info;
    if (d.event === 'onReady' || (info && typeof info === 'object')) {
      if (!song.ready) { song.ready = true; clearInterval(song.hello); songVolume(); }
    }
    if (!info || typeof info !== 'object') { songPaint(); return; }
    if (typeof info.currentTime === 'number') { song.t = info.currentTime; song.at = performance.now(); }
    if (typeof info.playerState === 'number') { song.state = info.playerState; song.at = performance.now(); }
    if (typeof info.playbackRate === 'number') song.rate = info.playbackRate;
    if (typeof info.duration === 'number' && info.duration > 0) song.dur = info.duration;
    if (song.state === 1) song.vbox.classList.remove('pa-tap');
    songPaint();
  }
  function songClock() {
    if (!song) return 0;
    var t = song.t;
    if (song.state === 1) t += (performance.now() - song.at) / 1000 * song.rate;
    return song.dur ? Math.min(t, song.dur) : t;
  }
  function songSeek(to) {
    to = Math.max(0, song.dur ? Math.min(to, song.dur - 0.5) : to);
    songCmd('seekTo', [to, true]);
    song.t = to; song.at = performance.now();
    song.userAt = 0;                                   // a seek means "take me there": follow again now
    songPaint();
  }
  function songControl(what) {
    if (!song) return;
    if (what === 'close') { songStop(); return; }
    if (what === 'mute' || what === 'up' || what === 'down') {
      if (what === 'mute') song.muted = !song.muted;
      else { song.vol = Math.min(100, Math.max(0, song.vol + (what === 'up' ? 10 : -10))); song.muted = false;
        try { localStorage.setItem('pa:vol', song.vol); } catch (e) {} }
      if (!song.muted && !song.vol) song.vol = 50;
      song.bar.querySelector('.pa-b-volr').value = song.muted ? 0 : song.vol;
      songVolume();
      return;
    }
    if (what === 'toggle') songCmd(song.state === 1 ? 'pauseVideo' : 'playVideo');
    else if (what === 'back' || what === 'fwd') songSeek(songClock() + (what === 'back' ? -5 : 5));
    else if (what === 'follow') {
      song.follow = !song.follow;
      try { localStorage.setItem('pa:follow', song.follow ? '1' : '0'); } catch (e) {}
      song.userAt = 0;
      if (!song.follow) songMark(-1);
      song.cur = -2;
    } else if ((what === 'early' || what === 'late') && song.rec) {
      song.offset = Math.round((song.offset + (what === 'early' ? -0.1 : 0.1)) * 10) / 10;
      song.rec.offset = song.offset;
      storeSet(song.rec);
    }
    songPaint();
  }
  function songPaint() {
    if (!song) return;
    var b = song.bar, t = songClock();
    b.querySelector('.pa-b-play').innerHTML = song.state === 1 ? '&#10074;&#10074;' : '&#9654;';
    b.querySelector('.pa-b-time').textContent = fmtTime(t);
    b.querySelector('.pa-b-dur').textContent = song.dur ? fmtTime(song.dur) : '–:––';
    if (!song.dragging && song.dur) b.querySelector('.pa-b-seek').value = Math.round(t / song.dur * 1000);
    var f = b.querySelector('.pa-b-follow');
    f.classList.toggle('pa-on', song.follow && !!song.rec);
    f.disabled = !song.rec;
    f.textContent = song.follow ? 'Follow' : 'Free';
    var off = b.querySelector('.pa-b-off');
    off.classList.toggle('pa-dim', !song.rec);
    off.querySelector('b').textContent = (song.offset > 0 ? '+' : '') + (song.offset || 0).toFixed(1) + 's';
  }
  // the user scrolled by hand: leave the page where they put it for a few seconds
  function songUser() { if (song) song.userAt = performance.now(); }
  // li = sheet line to light (-1 = none)
  function songMark(li) {
    var sh = song && song.sheet;
    if (song) (song.marked || []).forEach(function (x) { x.classList.remove('pa-line-now'); });
    if (!song) return;
    song.marked = []; song.spanNow = null; song.line = null; song.fullLine = null;
    if (li < 0 || !sh) return;
    var ln = sh.lineEls[li];
    // dochord rebuilds lines/chords after load (Compact, Easy chords, view switches): the saved
    // elements go stale and nothing would light. Re-read the sheet; same order, fresh elements.
    if (!ln || !ln.isConnected) {
      var fresh = readSheet();
      if (fresh.chords.length === sh.chords.length) {
        song.sheet = sh = fresh; song.full = null;
        ln = sh.lineEls[li];
      }
    }
    function mark(x, cls) { if (x && x.isConnected) { x.classList.add(cls); song.marked.push(x); return x; } return null; }
    song.line = mark(ln, 'pa-line-now');
    // dochord's Full view is a rebuilt copy: find the same line in it (the phrase lights, chords don't - his call)
    var fm = fullMap();
    if (fm && ln) {
      var fl = fm.get(ln);
      if (fl) {
        song.fullLine = mark(fl, 'pa-line-now');
      }
    }
  }
  // original line element -> its line in #cj1wrap, matched in order by the words (chords stripped)
  function fullMap() {
    var sh = document.querySelector('#cj1wrap #cj1sh');
    if (!sh || !song || !song.sheet) return null;
    var stamp = sh.childElementCount + ':' + sh.textContent.length;
    if (song.full && song.full.sh === sh && song.full.stamp === stamp) return song.full.map;
    function norm(t) { return t.replace(/[\s|:()\[\]*]/g, ''); }
    function words(n) {
      var t = '';
      (function walk(e) {
        for (var c = e.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) t += c.data;
          else if (c.nodeType === 1 && !/^(I|B|SUB)$/.test(c.tagName) && !c.classList.contains('cj1h')) walk(c);
        }
      })(n);
      return norm(t);
    }
    function origWords(n) {
      var t = '';
      (function walk(e) {
        for (var c = e.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) t += c.data;
          else if (c.nodeType === 1 && !c.matches('span.c_chord')) walk(c);
        }
      })(n);
      return norm(t);
    }
    var cand = Array.prototype.map.call(sh.querySelectorAll('.cj1p, .cj1l, .cj1s'), function (e) { return { e: e, w: words(e) }; });
    var map = new Map(), j = 0;
    song.sheet.lineEls.forEach(function (ln) {
      if (!ln) return;
      var w = origWords(ln);
      for (var k = j; k < Math.min(cand.length, j + 8); k++) {
        if (cand[k].w === w) { map.set(ln, cand[k].e); j = k + 1; return; }
      }
    });
    song.full = { sh: sh, stamp: stamp, map: map };
    return map;
  }
  // keep the bar on top of dochord's Full view and clear of its bottom bar / the Scroll speed control
  function songPlace() {
    var bar = song.bar, wrap = document.getElementById('cj1wrap'), lift = 16;
    if (wrap && (wrap.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_PRECEDING)) document.body.appendChild(bar);
    var cjb = wrap && document.getElementById('cj1bar');
    if (cjb) lift = Math.max(lift, window.innerHeight - cjb.getBoundingClientRect().top + 10);
    var sr = document.querySelector('.single-scroll.is-active .single-scroll-range-wrapper, .single-scroll.is-active .single-scroll-range');
    if (sr) {
      var r = sr.getBoundingClientRect(), b = bar.getBoundingClientRect();
      if (r.width && r.height && r.left < b.right && b.left < r.right && r.bottom > window.innerHeight - 120)
        lift = Math.max(lift, window.innerHeight - r.top + 10);
    }
    if (song.lift !== lift) { song.lift = lift; bar.style.bottom = lift + 'px'; }
    bar.classList.toggle('pa-over-full', !!wrap);
  }
  function songTick() {
    if (!song) return;
    song.raf = requestAnimationFrame(songTick);
    var now = performance.now();
    if (now - (song.painted || 0) > 250) { song.painted = now; songPaint(); songPlace(); }
    if (!song.rec || !song.follow) return;
    // dochord's Scroll (auto-scroll at a fixed speed) would fight Follow: pause it while the song plays
    if (song.state === 1 && document.body.classList.contains('is-scrolling') && !document.querySelector('.single-scroll-range.is-paused')) {
      var pz = document.querySelector('.single-scroll-range__btn[data-action="pause"]');
      if (pz) { pz.click(); songMsg('Follow is scrolling now (dochord’s Scroll paused). F = Free to give it back.'); setTimeout(function () { songMsg(''); }, 4000); }
    }
    // same timeline as play-along: a line lights when it's SUNG (its first chord often lands on another
    // line's tail, or it has no chord at all); wordless rows go by their first chord
    var L = song.lines || [], t = songClock() + song.offset + KLEAD, lo = 0, hi = L.length - 1, c = -1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (L[mid].start <= t) { c = mid; lo = mid + 1; } else hi = mid - 1; }
    if (c === song.cur) return;
    var lineBefore = song.line;
    song.cur = c;
    songMark(c < 0 ? -1 : L[c].li);
    if (!song.line || song.line === lineBefore || now - song.userAt < 4000) return;
    if (document.getElementById('cj1wrap')) {
      // Full view: it fits the page, or (its scroll mode) scrolls inside #cj1sh
      var fsh = document.getElementById('cj1sh'), fl = song.fullLine;
      if (fl && fsh && fsh.scrollHeight > fsh.clientHeight + 4) {
        var fr = fl.getBoundingClientRect(), sr = fsh.getBoundingClientRect();
        if (fr.top < sr.top + sr.height * 0.15 || fr.bottom > sr.bottom - sr.height * 0.25)
          fsh.scrollBy({ top: fr.top - sr.top - sr.height * 0.3, behavior: 'smooth' });
      }
      return;
    }
    var r = song.line.getBoundingClientRect(), vh = window.innerHeight, barH = song.bar.offsetHeight + 24;
    if (r.top < vh * 0.18 || r.bottom > vh - barH - vh * 0.2)
      window.scrollBy({ top: r.top - vh * 0.33, behavior: 'smooth' });
  }
  function songKey(e) {
    if (!song || (ui && ui.root.classList.contains('pa-on'))) return;
    var tg = e.target;
    if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) && !tg.classList.contains('pa-b-seek')) return;
    var k = e.key, map = { ' ': 'toggle', ArrowLeft: 'back', ArrowRight: 'fwd', '[': 'early', ']': 'late', f: 'follow', F: 'follow', m: 'mute', M: 'mute', Escape: 'close' };
    if (!map[k] || e.ctrlKey || e.metaKey || e.altKey) return;
    songControl(map[k]);
    e.preventDefault();
    e.stopPropagation();
  }
  function songVideo() {
    return storeGet().then(function (rec) {
      if (rec && rec.video_id) return rec.video_id;
      var own = pageVideoId();
      if (REMOTE) return fetchPublished().then(function (d) { return (d && d.video_id) || own; });
      if (own) return own;
      return helper('/search?q=' + encodeURIComponent(songTitle())).then(function (r) {
        var x = r.ok && r.data.results && r.data.results[0];
        return x ? x.id : null;
      });
    });
  }

  // ---------- overlay ----------
  function buildUI() {
    var root = el('div', 'pa');
    root.id = 'pa';
    root.tabIndex = -1;
    root.innerHTML =
      // the top bar IS the player (v1.11, his call): play/pause · the song's sections (tap = jump) · time
      '<div class="pa-top"><span class="pa-key"></span>' +
      '<button data-pa="toggle" class="pa-play" title="Play / pause (space)"><span>&#9654;&#xFE0E;</span></button>' +
      '<span class="pa-title"></span><div class="pa-sections"></div><span class="pa-time"></span>' +
      '<button class="pa-x" title="Close (Esc)">&#10005;</button></div>' +
      '<div class="pa-setup"><p class="pa-msg"></p><div class="pa-results"></div>' +
      '<form class="pa-url"><input type="text" placeholder="…or paste a YouTube link" spellcheck="false">' +
      '<button type="submit">Use</button></form></div>' +
      '<div class="pa-stage"><div class="pa-cards">' +
      '<div class="pa-grid"><div class="pa-cell"></div><div class="pa-cell"></div><div class="pa-cell"></div><div class="pa-cell"></div></div></div></div>' +
      // bottom left: settings only. Seeking + timing live on the keyboard (← → [ ]) and the top bar
      '<div class="pa-controls">' +
      '<div class="pa-group"><button data-pa="smaller" title="Smaller text (-)">A&#8722;</button>' +
      '<button data-pa="bigger" title="Bigger text (=)">A+</button></div>' +
      '<div class="pa-group"><button data-pa="mode" class="pa-mode" title="Numbers / letters / both (n)"></button></div></div>' +
      // the video is only seen until it starts (iPad needs a finger on it); then it hides, audio only
      '<div class="pa-hint">tap to start</div>' +
      '<div class="pa-toast"></div><div class="pa-video"></div>';
    document.body.appendChild(root);
    ui = {
      root: root, key: root.querySelector('.pa-key'), title: root.querySelector('.pa-title'),
      msg: root.querySelector('.pa-msg'), results: root.querySelector('.pa-results'),
      form: root.querySelector('.pa-url'), input: root.querySelector('.pa-url input'),
      toast: root.querySelector('.pa-toast'),
      grid: root.querySelector('.pa-grid'), cells: root.querySelectorAll('.pa-cell'),
      time: root.querySelector('.pa-time'), mode: root.querySelector('.pa-mode'), playBtn: root.querySelector('.pa-play'),
      cards: root.querySelector('.pa-cards'),
      video: root.querySelector('.pa-video'), secs: root.querySelector('.pa-sections'),
      banner: null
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
      var sc = e.target.closest('[data-sec]');
      if (sc && play && play.secs) seekTo(play.secs[+sc.getAttribute("data-sec")].start + 0.02);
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
    ui.key.textContent = k.key ? 'Key ' + (k.text || '?') + (k.guessed ? ' (from the chords)' : '') : '';
    ui.title.textContent = songTitle();
    storeGet().then(function (rec) {
      if (rec && rec.n === chords.length && rec.times) {
        start(rec);
        if (stale(rec)) upgrade(rec);
      }
      else if (REMOTE) remoteLoad(chords);
      else if (rec && rec.video_id) analyse(rec.video_id);   // sheet reads differently now: redo, same video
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
        var rec = { video_id: d.video_id, n: d.times.length, times: d.times, ends: d.ends, offset: 0, refined: !!d.refined, kara: d.karaoke, klines: d.lines, kara_v: d.kara_v };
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
      lines: sheet.lines, pos: sheet.pos, title: songTitle() }).then(function (r) {
      if (!r.ok) { fail(r.offline ? 'The helper stopped responding.' : (r.data && r.data.error) || 'Couldn’t start.'); return; }
      poll(videoId, chords.length);
    });
  }
  function poll(videoId, n) {
    helper('/status/' + songId).then(function (r) {
      if (!r.ok) { fail('The helper stopped responding.'); return; }
      var s = r.data;
      if (s.state === 'done' || s.state === 'refining') {
        var rec = { video_id: videoId, n: n, times: s.result.times, ends: s.result.ends, offset: 0, refined: !!s.result.refined, kara: s.result.karaoke, klines: s.result.lines, kara_v: s.result.kara_v };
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
    play.rec.kara_v = d.kara_v;
    storeSet(play.rec);
    play.cards = buildCards(play.rec, play.sheet);
    play.secs = sections(play.sheet, play.rec.times);
    drawSections();
    play.cur = null;
    play.set = null;
    play.sec = -1;
    toast(d.karaoke && d.karaoke.length ? 'lines now follow the singing' : 'timing tightened');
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
      lines: sheet.lines, pos: sheet.pos, title: songTitle() }).then(function (r) {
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
    var sheet = readSheet();
    var k = currentKey(sheet.chords);
    var mode = document.documentElement.getAttribute('data-rn-mode') || 'numeral';
    ui.root.classList.toggle('pa-both', mode === 'both');

    var frame = el('iframe');
    frame.allow = 'autoplay; encrypted-media';
    frame.src = YT + '/embed/' + rec.video_id + '?enablejsapi=1&playsinline=1&rel=0&autoplay=1&origin=' +
      encodeURIComponent(location.origin);
    ui.video.innerHTML = '';
    ui.video.appendChild(frame);
    ui.root.classList.remove('pa-started');

    play = {
      sheet: sheet, rec: rec, frame: frame, t: 0, at: 0, state: -1, rate: 1, ready: false,
      offset: rec.offset || 0, raf: 0, hello: 0, key: k, mode: mode, cur: null, sec: -1
    };
    play.secs = sections(sheet, rec.times);
    drawSections();
    play.cards = buildCards(rec, sheet);
    modeLabel();
    window.addEventListener('message', onYT);
    // the iframe only starts reporting time after it hears "listening"
    play.hello = setInterval(function () {
      if (!play || play.ready) return;
      post({ event: 'listening', id: 'pa', channel: 'widget' });
    }, 250);
    // a player that never says hello (blank black box) gets reloaded, twice at most
    play.retry = 0;
    play.kick = setInterval(function () {
      if (!play || play.ready) { clearInterval(play && play.kick); return; }
      if (++play.retry > 2) { clearInterval(play.kick); return; }
      play.frame.src = play.frame.src;
    }, 8000);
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
    if (typeof info.duration === 'number' && info.duration > 0) play.dur = info.duration;
  }

  function clock() {
    if (!play) return 0;
    var t = play.t;
    if (play.state === 1) t += (performance.now() - play.at) / 1000 * play.rate;
    return t;
  }

  // "bVIImaj7/3" -> b + VII + (maj7/3): the degree is what you read, the quality rides small
  function split(t) {
    var m = /^([b#\u266d\u266f]?)([ivIV]+)(.*)$/.exec(t) || /^()([A-G][#b]?)(.*)$/.exec(t);
    if (!m) return esc(t);
    return (m[1] ? '<span class="pa-acc">' + esc(m[1]) + '</span>' : '') + esc(m[2]) +
      (m[3] ? '<span class="pa-q">' + esc(m[3]) + '</span>' : '');
  }
  // one chord as it sits above the words: numeral (or name, per the Chord row), function colour
  function chordHTML(c) {
    var key = play.key.key, rn = key ? ChordTheory.toNumeral(c, key) : null;
    var main = play.mode === 'off' || !rn ? c : rn;
    var a = key ? ChordTheory.analyse(c, key) : null;
    return '<b class="pa-c' + (a && a.fn ? ' pa-fn-' + a.fn : '') + '">' + split(main) +
      (play.mode === 'both' && rn ? '<small>' + esc(c) + '</small>' : '') + '</b>';
  }

  function tick() {
    if (!play) return;
    var t = clock() + play.offset;
    var playing = play.state === 1;
    if (playing !== play.playing) {
      play.playing = playing;
      ui.playBtn.innerHTML = '<span>' + (playing ? '&#10074;&#10074;' : '&#9654;&#xFE0E;') + '</span>';   // new span = the swap animates
      ui.root.classList.toggle('pa-playing', playing);
    }
    if (playing && !play.started) { play.started = true; ui.root.classList.add('pa-started'); ui.root.focus(); }
    var sec = Math.floor(clock()), dur = play.dur || (play.secs ? play.secs[play.secs.length - 1].end : 0);
    if (sec !== play.shownSec) { play.shownSec = sec; ui.time.textContent = fmtTime(sec) + (dur ? ' / ' + fmtTime(dur) : ''); }
    if (play.cards) show(t);
    if (play.secs) sectionTick(t);
    play.raf = requestAnimationFrame(tick);
  }

  // ---------- the cards: one sheet line each ----------
  // A lyric line is timed by when it's SUNG (rec.kara = [[line, char, sec], ...] from the helper's
  // lyric pass); a line with no words (INTRO : | G | D |, a solo) by when its first chord starts.
  // Until the lyric pass lands, lyric lines use their first chord too.
  // Thai: marks that ride on a consonant (vowels above/below, tone marks), vowels that follow it
  // (ะ า ำ ๅ), vowels written BEFORE it (เ แ โ ใ ไ)
  var THAI_MARK = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/, THAI_AFTER = /[\u0E30\u0E32\u0E33\u0E45]/,
    THAI_LEAD = /[\u0E40-\u0E44]/, THAI = /[\u0E01-\u0E4E]/;
  var SEG = null;
  try { SEG = new Intl.Segmenter('th', { granularity: 'word' }); } catch (e) {}
  // Sheet authors drop a chord a letter or two INTO a syllable (ก็ทุ[C]กค่ำ, ก็ไ[G]ด้, ตั[D]ว, ช่[C]วง).
  // dochord floats chords so it barely shows; here it would split the word. Walk it back to the
  // syllable's start: off any mark / following vowel, onto the consonant, then onto a leading vowel.
  function snapThai(text, o) {
    if (o <= 0 || o >= text.length || !THAI.test(text[o]) || !THAI.test(text[o - 1])) return o;
    var ws = -1;
    if (SEG) {                                               // already on a word's first letter: leave it
      for (var seg of SEG.segment(text)) { if (seg.index === o) return o; if (seg.index < o) ws = seg.index; else break; }
    }
    var o0 = o;
    if (THAI_MARK.test(text[o]) || THAI_AFTER.test(text[o]) || THAI_MARK.test(text[o - 1])) {
      o--;                                                   // mid-syllable: back onto its consonant
      while (o > 0 && (THAI_MARK.test(text[o]) || THAI_AFTER.test(text[o]))) o--;
    }
    if (o > 0 && THAI_LEAD.test(text[o - 1])) o--;            // เ แ โ ใ ไ starts the syllable
    if (o === o0 && ws >= 0 && o - ws === 1) o = ws;          // one letter into a word (ห[C]ลง)
    return o;
  }

  // the line as shown: hook "*", "( 2 Times )", stray brackets blanked OUT IN PLACE, so char offsets
  // (chord positions, sung-letter times) still point at the same letters
  function mask(t) {
    t = t || '';
    var m = REPEAT.exec(t);
    if (m) t = t.slice(0, m.index) + m[0].replace(/./g, ' ') + t.slice(m.index + m[0].length);
    return t.replace(/\S+/g, function (w) { return /^[*()\[\]|:]+$/.test(w) ? w.replace(/./g, ' ') : w; })
      .replace(/(^|\s)\*+/g, function (x) { return x.replace(/\*/g, ' '); });
  }
  function buildCards(rec, sheet) {
    var lines = sheet.lines, cards = [], sung = {}, runs = [];
    // sung lines (only if the sheet still reads the way it did when the helper timed it). kara is in
    // sung order; v1.12 repeats a line once per time it's sung, so each run of one line = one card
    if (rec.kara && rec.kara.length && rec.klines && rec.klines.join('\n') === lines.join('\n')) {
      var run = null;
      rec.kara.forEach(function (k) {
        if (!run || run.li !== k[0] || run.times[k[1]] != null) runs.push(run = { li: k[0], times: {} });
        run.times[k[1]] = k[2];
        sung[k[0]] = true;
      });
    }
    runs.forEach(function (r) {
      var li = r.li, text = mask(lines[li]), times = r.times, ph = [], re = /\S+/g, m, last = 0;
      while ((m = re.exec(text))) {
        var t0 = null;
        for (var c = m.index; c < m.index + m[0].length; c++) if (times[c] != null) { if (t0 == null) t0 = times[c]; last = Math.max(last, times[c]); }
        ph.push({ a: m.index, b: m.index + m[0].length, t0: t0 });
      }
      var timed = ph.filter(function (p) { return p.t0 != null; });
      if (!timed.length) return;
      timed.forEach(function (p, k) { p.t1 = timed[k + 1] ? timed[k + 1].t0 : last + 0.6; });
      cards.push({ li: li, start: timed[0].t0, end: timed[timed.length - 1].t1, ph: ph, sung: true });
    });
    // the rest: by chord time, every time the chord list walks onto the line (repeats included)
    var prev = -1;
    sheet.pos.forEach(function (p, i) {
      var li = p[0];
      if (li !== prev && !sung[li] && rec.times[i] != null) {
        var words = !!lyricText(lines[li]);
        cards.push({ li: li, start: rec.times[i], row: !words, ph: words ? phrases(lines[li]) : [] });
      }
      prev = li;
    });
    cards.sort(function (a, b) { return a.start - b.start; });
    // a row placed by its chord (instru, "Eh.. eh eh") must not cut into a line that's still being sung:
    // one that follows it on the sheet waits for the singing to end, one that precedes it goes in the gap before
    var sungCards = cards.filter(function (c) { return c.sung; });
    cards = cards.filter(function (c) {
      if (c.sung) return true;
      var k = sungCards.findIndex(function (x) { return x.start <= c.start && c.start < x.end - 0.4; });
      if (k < 0) return true;
      var x = sungCards[k], prev = sungCards[k - 1], next = sungCards[k + 1];
      if (c.li > x.li || x.end - c.start < 1.2) {
        c.start = x.end - 0.4;
        return !next || next.start - c.start > 0.8;
      }
      c.start = Math.max(prev ? prev.end - 0.4 : 0, x.start - 4);
      return x.start - c.start > 0.8;
    });
    cards.sort(function (a, b) { return a.start - b.start; });
    // sets of 4 for the 2x2 grid, never straddling a sheet block (a 4-line verse/hook = one set)
    var set = -1, inSet = 0, blk = null;
    cards.forEach(function (c) {
      var b = sheet.blocks[c.li];
      if (set < 0 || inSet === 4 || b !== blk) { set++; inSet = 0; blk = b; }
      c.set = set; c.slot = inSet++;
    });
    cards.forEach(function (c, k) {
      var nx = cards[k + 1];
      if (c.end == null) c.end = nx ? nx.start : c.start + 8;
    });
    return cards.length ? cards : null;
  }
  function phrases(t) {
    var re = /\S+/g, m, out = [], s = mask(t);
    while ((m = re.exec(s))) out.push({ a: m.index, b: m.index + m[0].length, t0: null });
    return out;
  }


  // A line as chunks: each word (split again wherever a chord is written mid-word), with its chord
  // (or an empty slot) stacked ABOVE it. Chunks are inline boxes in normal text flow, so a chord can
  // never sit on top of another one or on the words - a wide chord just widens its own chunk.
  function cardHTML(card) {
    var sh = play.sheet, raw = sh.lines[card.li] || '', text = mask(raw);
    if (card.row) {
      var cs = sh.lc[card.li].map(function (c) { return chordHTML(c.t); }).join('');
      return '<span class="pa-row">' + cs + '</span>';   // its name is lit in the section timeline
    }
    // chord offsets: a chord written in the gap between words belongs to the next word; never split
    // a Thai vowel/tone mark from its consonant
    var at = sh.lc[card.li].map(function (c) {
      var o = Math.min(c.at, text.length);
      while (o < text.length && /\s/.test(text[o])) o++;
      return { t: c.t, o: snapThai(text, o) };
    });
    // Thai has no spaces between words: without these break points a long phrase is one unbreakable
    // block and caps the text size. Chunks may wrap at Thai word boundaries (Intl.Segmenter).
    var brk = {};
    if (SEG) for (var sg of SEG.segment(text)) brk[sg.index] = 1;
    function chunk(c, str) {
      return '<span class="pa-k' + (c ? ' pa-kc' : '') + '">' + (c ? chordHTML(c) : '') +
        '<span class="pa-s">' + (str ? esc(str) : '&nbsp;') + '</span></span>';
    }
    var out = '', ci = 0, lastW = -1, words = [];
    card.ph.forEach(function (p, k) {
      var cuts = [];
      while (ci < at.length && at[ci].o < p.b) { cuts.push(at[ci]); ci++; }
      var segs = [], from = p.a;
      // chords at or before the word's start ride on its first chunk; stacked chords get empty chunks
      var lead = cuts.filter(function (c) { return c.o <= p.a; });
      var mid = cuts.filter(function (c) { return c.o > p.a; });
      for (var q = 0; q < lead.length - 1; q++) segs.push({ c: lead[q].t, a: p.a, b: p.a });
      var cur = lead.length ? lead[lead.length - 1].t : null;
      mid.forEach(function (c) { segs.push({ c: cur, a: from, b: c.o }); cur = c.t; from = c.o; });
      segs.push({ c: cur, a: from, b: p.b });
      // then split each piece again at Thai word boundaries (the chord stays on its first part)
      var parts = [];
      segs.forEach(function (g) {
        var st = g.a, c = g.c;
        // only between two Thai letters: never split "(โอเย้)" off its brackets
        for (var x = g.a + 1; x < g.b; x++) if (brk[x] && THAI.test(text[x]) && THAI.test(text[x - 1])) { parts.push(chunk(c, text.slice(st, x))); c = null; st = x; }
        parts.push(chunk(c, text.slice(st, g.b)));
      });
      words.push({ k: k, parts: parts });
    });
    // chords written after the last word (the line's tail): glued to its last chunk so they can
    // never drop onto a line of their own
    var tail = at.slice(ci).map(function (c) { return chunk(c.t, ''); }).join('');
    if (tail && words.length) { var lw = words[words.length - 1]; lw.parts.push('<span class="pa-glue">' + lw.parts.pop() + tail + '</span>'); }
    out = words.map(function (w) { return '<span class="pa-w" data-ph="' + w.k + '">' + w.parts.join('') + '</span>'; }).join(' ');
    if (tail && !words.length) out = '<span class="pa-w pa-tail">' + tail + '</span>';
    return out;
  }

  var KLEAD = 0.25;   // a touch early so you read it as it's sung
  // 2x2: the current set of 4 lines, all the same size; the one being sung lit, the rest faded
  function show(t) {
    var K = play.cards, tt = t + KLEAD, n = -1;
    for (var j = 0; j < K.length; j++) { if (K[j].start <= tt) n = j; else break; }
    // before the first line, or a long gap after a sung line: point at what's coming, dimmed
    var soon = n < 0 || (K[n].sung && tt > K[n].end + 1.5 && K[n + 1]);
    var card = soon ? K[n + 1] || K[0] : K[n];
    // what each of the 4 cells should hold: the current set, except once the bottom pair is being sung
    // the top pair already rolls on to the next set's first two lines, so you can read ahead
    var want = K.filter(function (c) { return c.set === card.set; }).slice(0, 4);
    if (card.slot >= 2) {
      var nxt = K.filter(function (c) { return c.set === card.set + 1; });
      if (nxt.length) { want[0] = nxt[0]; want[1] = nxt[1]; }
    }
    if (play.set == null) play.held = [];
    var changed = [];
    for (var q = 0; q < 4; q++) if (play.held[q] !== want[q]) changed.push(q);
    if (changed.length) {
      var quiet = play.quiet, first = play.set == null && !quiet, pr = ui.cards.getBoundingClientRect();
      play.quiet = false;
      changed.forEach(function (q) {
        var cell = ui.cells[q], c = want[q];
        // the old line lifts off as a ghost while the new one fades up in its place
        if (!quiet && !first && cell.textContent.trim()) {
          var ghost = document.createElement('div'), gr = cell.getBoundingClientRect(), gc = cell.cloneNode(true);
          ghost.className = 'pa-ghost';
          ghost.style.cssText = 'left:' + (gr.left - pr.left) + 'px;top:' + (gr.top - pr.top) + 'px;width:' + gr.width + 'px;height:' + gr.height +
            'px;grid-template-columns:1fr;grid-template-rows:1fr;font-size:' + ui.grid.style.fontSize;
          gc.className = gc.className.replace('pa-cell', 'pa-gcell').replace(' pa-new', '');
          ghost.appendChild(gc); ui.cards.appendChild(ghost);
          setTimeout(function () { ghost.remove(); }, 700);
        }
        play.held[q] = c;
        cell.innerHTML = c ? '<div class="pa-in">' + cardHTML(c) + '</div>' : '';   // one block: flex would split the words
        cell.className = 'pa-cell' + (c && c.row ? ' pa-isrow' : '') + (c && c.sung ? ' pa-timed' : '') + (c ? '' : ' pa-empty');
        if (!quiet) { void cell.offsetWidth; cell.classList.add('pa-new'); }
      });
      ui.grid.classList.remove('pa-flip');
      if (quiet) { void ui.grid.offsetWidth; ui.grid.classList.add('pa-flip'); }
      play.set = card.set;
      play.cur = null;
      fitAll();
    }
    if (play.cur !== card) {
      play.cur = card;
      for (var r = 0; r < 4; r++) {
        ui.cells[r].classList.toggle('pa-cur', r === card.slot);
        if (r !== card.slot) ui.cells[r].querySelectorAll('.pa-now, .pa-done').forEach(function (w) { w.className = 'pa-w'; });
      }
      play.words = ui.cells[card.slot].querySelectorAll('.pa-w[data-ph]');
    }
    ui.grid.classList.toggle('pa-soon', !!soon);
    // the phrase being sung lights; sung ones go white, later ones stay grey
    if (!card.sung) return;
    for (var s = 0; s < card.ph.length; s++) {
      var p = card.ph[s], w = play.words[s];
      if (!w) continue;
      var st = soon || p.t0 == null || tt < p.t0 ? 'pa-w' : (tt >= p.t1 && s < card.ph.length - 1 ? 'pa-w pa-done' : 'pa-w pa-now');
      if (w.className !== st) w.className = st;
    }
  }
  // one font size for all four cells (same size, his ask): shrink until the fullest cell fits its box
  var fitShrunk = false;
  // Chords float above their syllable without taking width (no gaps in the words). Where two would
  // touch on the same row, push the later chunk right just enough - the only time words get a gap.
  function spaceChords() {
    var ks = ui.grid.querySelectorAll('.pa-k');
    for (var i = 0; i < ks.length; i++) ks[i].style.marginLeft = '';
    var cells = ui.cells;
    for (var q = 0; q < 4; q++) {
      var cs = cells[q].querySelectorAll('.pa-k > .pa-c'), prev = null;
      var pad = parseFloat(ui.grid.style.fontSize) * 0.35;
      for (var j = 0; j < cs.length; j++) {
        var r = cs[j].getBoundingClientRect();
        if (prev && Math.abs(prev.top - r.top) < 4 && prev.right + pad > r.left) {
          var k = cs[j].parentNode;
          k.style.marginLeft = (prev.right + pad - r.left) + 'px';
          r = cs[j].getBoundingClientRect();
        }
        prev = r;
      }
    }
  }
  // does anything in this cell (words or a floating chord) reach past its edges? Measured, not
  // scrollWidth: the cell no longer clips, and centred overflow would hide off its top/left
  function spills(cell) {
    var box = cell.getBoundingClientRect(), r, els = cell.querySelectorAll('.pa-in, .pa-c');
    for (var i = 0; i < els.length; i++) {
      r = els[i].getBoundingClientRect();
      if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) return true;
    }
    return false;
  }
  function fitAll() {
    var g = ui.grid;
    g.classList.add('pa-measure');   // measure the resting layout, not a frame of some pop/lift animation
    g.style.fontSize = '';
    var css = parseFloat(getComputedStyle(g).fontSize);
    function over(px) {
      g.style.fontSize = px + 'px';
      spaceChords();
      for (var q = 0; q < 4; q++) if (spills(ui.cells[q])) return true;
      return false;
    }
    // biggest size this set can take (up to 2x the default)
    var lo = 8, hi = css * 2, maxFit = hi;
    if (over(hi)) { for (var i = 0; i < 14; i++) { var mid = (lo + hi) / 2; if (over(mid)) hi = mid; else lo = mid; } maxFit = lo; }
    // his A-/A+ scales the default (or what fits, if that's smaller); never past what fits
    var px = Math.min(Math.min(css, maxFit) * textScale(), maxFit);
    // wrapping makes "fits" non-monotonic in size: check the size we actually use, step down till it fits
    for (var n = 0; n < 60 && px > 8 && over(px); n++) px -= 0.5;
    fitShrunk = px >= maxFit - 0.5 && textScale() > 1;
    g.classList.remove('pa-measure');
  }


  window.addEventListener('resize', function () { if (play && play.cur) fitAll(); });
  // Anuphan/Allo arrive after the first layout and are wider than the fallback font: fit again
  if (document.fonts) {
    document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', function () { if (play && play.set != null) fitAll(); });
    document.fonts.ready.then(function () { if (play && play.set != null) fitAll(); });
  }
  // ---------- sections: intro / A / B / hook / instru, named the way Thai chord sheets do ----------
  // A block is what dochord puts between <hr>s. INTRO/INSTRU/SOLO/OUTRO say what they are; "*" marks
  // the hook; other blocks get letters by chord pattern (same chords = same letter: verse 1 and 2 are A).
  function sections(sheet, times) {
    if (!sheet.blocks || !times || !times.length) return null;
    var out = [];
    sheet.pos.forEach(function (p, ci) {
      var b = sheet.blocks[p[0]], last = out[out.length - 1];
      if (!last || last.blk !== b) out.push(last = { blk: b, ci: ci, chords: [] });
      last.chords.push(sheet.chords[ci]);
    });
    if (out.length < 2) return null;
    var hookSig = {}, letters = {}, next = 0;
    out.forEach(function (x) {
      var ls = sheet.lines.filter(function (l, li) { return sheet.blocks[li] === x.blk; });
      var kw = /^\W*(intro|instru\w*|solo|outro|ending|interlude|hook)/i.exec(ls[0] || '');
      x.sig = x.chords.join(' ');
      x.words = firstWords(ls);
      if (kw) x.label = kw[1].toLowerCase().replace(/^instru\w*/, 'instru').replace('ending', 'outro');
      else if (ls.some(function (l) { return /^\s*\*/.test(l); })) { x.label = 'hook'; hookSig[x.sig] = 1; }
    });
    out.forEach(function (x) {
      if (x.label) return;
      if (hookSig[x.sig]) { x.label = 'hook'; return; }
      if (!letters[x.sig]) letters[x.sig] = 'ABCDEFGH'.charAt(next++) || '?';
      x.label = letters[x.sig];
    });
    out.forEach(function (x, k) { x.start = k || x.label !== 'intro' ? times[x.ci] : 0; });
    if (out[0].label !== 'intro' && times[0] > 3) out.unshift({ label: 'intro', start: 0, ci: -1 });
    var endAll = times[times.length - 1] + 6;
    out.forEach(function (x, k) { x.end = out[k + 1] ? out[k + 1].start : endAll; });
    return out;
  }
  // the top bar names a section by how it starts singing (his ask, v1.11.1); wordless parts keep intro / instru
  function firstWords(ls) {
    for (var i = 0; i < ls.length; i++) {
      if (!lyricText(ls[i])) continue;
      var t = lyricText(ls[i]).replace(REPEAT, ' ').replace(/^\s*(hook|riff)\s*:?/i, '').replace(/[|()\[\]:*]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!t) continue;
      var w = t.split(' ').slice(0, 2).join(' ');
      if (w.length <= 18) return w;
      var out = '';   // one long unspaced Thai phrase: cut at a word boundary
      if (SEG) { var it = SEG.segment(w)[Symbol.iterator](), n; while (!(n = it.next()).done && (out + n.value.segment).length <= 16) out += n.value.segment; }
      return (out || w.slice(0, 16)).trim() + '…';
    }
    return '';
  }
  function drawSections() {
    var S = play.secs;
    ui.secs.innerHTML = !S ? '' : S.map(function (x, k) {
      return '<button data-sec="' + k + '" style="flex-grow:' + Math.max(1, x.end - x.start).toFixed(1) + '" data-label="' + esc(x.label) + '" title="Jump to ' +
        esc(x.words || x.label) + '"><s><i></i></s><span' + (x.words ? ' class="pa-sw"' : '') + '>' + esc(x.words || x.label) + '</span></button>';
    }).join('');
    play.secEls = ui.secs.querySelectorAll('[data-sec]');
  }
  function sectionTick(t) {
    var S = play.secs, k = -1;
    for (var j = 0; j < S.length; j++) if (S[j].start <= t) k = j;
    if (k !== play.sec) {
      for (var q = 0; q < play.secEls.length; q++) play.secEls[q].className = q < k ? 'pa-past' : q === k ? 'pa-cur' : '';
      play.sec = k;
    }
    if (k >= 0) play.secEls[k].firstChild.firstChild.style.transform = 'scaleX(' + Math.min(1, (t - S[k].start) / (S[k].end - S[k].start)).toFixed(3) + ')';
  }
  function showOffset() {
    if (ui && play) toast('lines ' + (play.offset > 0 ? '+' : '') + play.offset.toFixed(1) + 's');
  }
  // chords as numbers (IV), letters (F) or both; the dochord page's own Chord row follows along
  var MODES = ['numeral', 'off', 'both'], MODE_TXT = { numeral: 'IV', off: 'F', both: 'IV&#8201;F' },
    MODE_SAY = { numeral: 'chords: numbers', off: 'chords: letters', both: 'chords: numbers + letters' };
  function modeLabel() {
    if (!MODE_TXT[play.mode]) play.mode = 'numeral';
    ui.mode.innerHTML = '<span>' + MODE_TXT[play.mode] + '</span>';
  }

  function stopPlay() {
    if (!play) return;
    cancelAnimationFrame(play.raf);
    clearInterval(play.hello);
    clearInterval(play.kick);
    window.removeEventListener('message', onYT);
    if (ui) {
      ui.video.innerHTML = ''; for (var q = 0; q < 4; q++) ui.cells[q].innerHTML = ''; ui.secs.innerHTML = ''; ui.time.textContent = '';
      ui.root.classList.remove('pa-playing', 'pa-peek', 'pa-started');
      ui.cards.querySelectorAll('.pa-ghost').forEach(function (g) { g.remove(); });
    }
    play = null;
  }

  function toast(text) {
    ui.toast.textContent = text;
    ui.toast.classList.add('pa-show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { ui.toast.classList.remove('pa-show'); }, 900);
  }

  function seekTo(to) {
    to = Math.max(0, to);
    cmd('seekTo', [to, true]);
    play.t = to; play.at = performance.now();
  }
  // his own text size, A- / A+ (all songs, this device); fitAll still shrinks a set that won't fit
  function textScale() { var v = parseFloat(localStorage.getItem('pa:text')); return v >= 0.6 && v <= 2 ? v : 1; }
  function control(what) {
    if (what === 'bigger' || what === 'smaller') {
      var v = Math.round(Math.min(2, Math.max(0.6, textScale() + (what === 'bigger' ? 0.1 : -0.1))) * 10) / 10;
      try { localStorage.setItem('pa:text', v); } catch (e) {}
      fitAll();
      toast('text ' + Math.round(v * 100) + '%' + (fitShrunk ? ' (max that fits this part)' : ''));
      return;
    }
    if (what === 'mode') {
      play.mode = MODES[(MODES.indexOf(play.mode) + 1) % MODES.length];
      ui.root.classList.toggle('pa-both', play.mode === 'both');
      var set = document.querySelector('#rn-toggle [data-rn-set="' + play.mode + '"]');
      if (set) set.click();
      modeLabel();
      play.set = null; play.quiet = true;   // redraw the same four lines in place; only the chords flip
      show(clock() + play.offset);
      toast(MODE_SAY[play.mode]);
      return;
    }
    if (what === 'video') { ui.root.classList.toggle('pa-peek'); return; }
    if (what === 'toggle') cmd(play.state === 1 ? 'pauseVideo' : 'playVideo');
    else if (what === 'back' || what === 'fwd') {
      seekTo(clock() + (what === 'back' ? -5 : 5));
    } else if (what === 'early' || what === 'late') {
      play.offset = Math.round((play.offset + (what === 'early' ? -0.1 : 0.1)) * 10) / 10;
      play.rec.offset = play.offset;
      storeSet(play.rec);
      showOffset();
      return;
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
    else if (k === '=' || k === '+') control('bigger');
    else if (k === '-' || k === '_') control('smaller');
    else if (k === 'n' || k === 'N') control('mode');
    else if (k === 'v' || k === 'V') control('video');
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
