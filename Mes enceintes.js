// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: volume-up;

// ===== Mes enceintes — pilote les Bose SoundTouch sur le Wi-Fi de la maison =====

const HTML = "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">\n<meta name=\"apple-mobile-web-app-title\" content=\"Enceintes\">\n<meta name=\"theme-color\" content=\"#181c26\">\n<title>Mes enceintes</title>\n<style>\n:root{\n  --bg:#181c26; --card:#232838; --card2:#2b3144; --line:#363d54;\n  --txt:#f1f2f6; --mut:#9aa1b5; --acc:#f5a623; --acc2:#ffcf7a; --ok:#4cd17b; --red:#ff6b6b;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;background:var(--bg);color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif;font-size:16px}\nbody{padding:calc(env(safe-area-inset-top) + 12px) 14px calc(env(safe-area-inset-bottom) + 40px);max-width:640px;margin:0 auto}\nheader{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}\nh1{font-size:24px;margin:0;font-weight:700}\nh2{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);margin:22px 0 10px;font-weight:600;display:flex;justify-content:space-between;align-items:center}\nbutton{font:inherit;color:inherit;border:0;cursor:pointer}\n.icon-btn{background:var(--card);width:42px;height:42px;border-radius:12px;font-size:20px;display:grid;place-items:center}\n.icon-btn.spin{animation:spin 1s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n.chips{display:flex;flex-wrap:wrap;gap:10px}\n.chip{background:var(--acc);color:#1b1b1b;font-weight:650;padding:13px 18px;border-radius:14px;font-size:16px;position:relative}\n.chip.alt{background:var(--card);color:var(--txt);border:1px dashed var(--line)}\n.chip.ghost{background:var(--card);color:var(--txt)}\n.chip .x{position:absolute;top:-8px;right:-8px;background:var(--red);color:#fff;width:24px;height:24px;border-radius:50%;font-size:14px;line-height:24px;text-align:center;display:none}\n.editing .chip .x{display:block}\n.link{background:none;color:var(--acc2);font-size:13px;text-transform:none;letter-spacing:0;padding:4px}\n.card{background:var(--card);border-radius:18px;padding:14px 14px 6px;margin-bottom:12px}\n.card.zone{border:2px solid var(--acc)}\n.card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px}\n.card-title{font-weight:700;font-size:17px}\n.np{color:var(--mut);font-size:13px;margin-top:3px;line-height:1.35}\n.np b{color:var(--acc2);font-weight:600}\n.row{padding:10px 0;border-top:1px solid var(--line)}\n.card .row:first-of-type{border-top:0}\n.row-top{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.name{font-weight:600}\n.tag{font-size:11px;background:var(--acc);color:#1b1b1b;border-radius:6px;padding:2px 6px;margin-left:6px;font-weight:700;vertical-align:middle}\n.tag.off{background:var(--line);color:var(--mut)}\n.small{background:var(--card2);padding:7px 11px;border-radius:10px;font-size:13px}\n.small.danger{color:var(--red)}\n.vol{display:flex;align-items:center;gap:12px;margin-top:8px}\n.vol .mute{background:var(--card2);width:40px;height:40px;border-radius:12px;font-size:18px;flex:none}\n.vol .mute.on{background:var(--red)}\n.vol .val{width:34px;text-align:right;font-variant-numeric:tabular-nums;color:var(--mut);flex:none}\ninput[type=range]{-webkit-appearance:none;appearance:none;flex:1;height:8px;border-radius:8px;background:linear-gradient(to right,var(--acc) var(--p,0%),var(--line) var(--p,0%));outline:none}\ninput[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}\ninput[type=range]::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#fff;border:0}\nselect{font:inherit;background:var(--card2);color:var(--txt);border:0;border-radius:10px;padding:7px 10px;font-size:13px;max-width:170px}\n.btns{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}\n.joins{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;font-size:13px;color:var(--mut)}\n.joins button{background:var(--card2);color:var(--acc2);padding:8px 12px;border-radius:10px;font-size:14px;font-weight:600}\n.gvol{background:var(--card2);border-radius:12px;padding:10px 12px;margin:8px 0 4px}\n.gvol .lbl{font-size:12px;color:var(--mut);font-weight:600;text-transform:uppercase;letter-spacing:.06em}\n.gvol .vol{margin-top:4px}\n.empty{text-align:center;padding:40px 10px;color:var(--mut)}\n.big{background:var(--acc);color:#1b1b1b;font-weight:700;padding:16px 22px;border-radius:16px;font-size:17px;margin-top:14px}\n.hint{color:var(--mut);font-size:13px;line-height:1.45;margin-top:8px}\n.foot{color:var(--mut);font-size:12px;text-align:center;margin-top:28px;line-height:1.6}\n.foot b{color:var(--txt);user-select:all}\n#toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 20px);transform:translateX(-50%) translateY(120px);background:#fff;color:#111;padding:12px 18px;border-radius:14px;font-weight:600;transition:transform .25s;max-width:90%;text-align:center;z-index:20}\n#toast.show{transform:translateX(-50%) translateY(0)}\n#toast.err{background:var(--red);color:#fff}\n.modal{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:flex-end;justify-content:center;z-index:10}\n.modal.open{display:flex}\n.sheet{background:var(--card);width:100%;max-width:640px;border-radius:22px 22px 0 0;padding:20px 18px calc(env(safe-area-inset-bottom) + 20px);max-height:90vh;overflow:auto}\n.sheet h3{margin:0 0 14px;font-size:19px}\n.sheet input[type=text]{width:100%;font:inherit;background:var(--card2);color:var(--txt);border:0;border-radius:12px;padding:13px;margin-bottom:14px}\n.pick{display:flex;align-items:center;justify-content:space-between;padding:12px 4px;border-top:1px solid var(--line)}\n.pick label{display:flex;align-items:center;gap:12px;font-weight:600}\n.pick input[type=checkbox]{width:22px;height:22px;accent-color:var(--acc)}\n.pick .master{font-size:13px;color:var(--mut);display:flex;align-items:center;gap:6px}\n.pick input[type=radio]{accent-color:var(--acc);width:18px;height:18px}\n.sheet-btns{display:flex;gap:10px;margin-top:18px}\n.sheet-btns button{flex:1;padding:14px;border-radius:14px;font-weight:700}\n.sheet-btns .ok{background:var(--acc);color:#1b1b1b}\n.sheet-btns .cancel{background:var(--card2)}\n</style>\n</head>\n<body>\n<header>\n  <h1>Mes enceintes</h1>\n  <button class=\"icon-btn\" id=\"scanBtn\" title=\"Rechercher les enceintes\">⟳</button>\n</header>\n\n<div id=\"app\"><div class=\"empty\">Chargement…</div></div>\n\n<div class=\"foot\" id=\"foot\"></div>\n<div id=\"toast\"></div>\n\n<div class=\"modal\" id=\"groupModal\">\n  <div class=\"sheet\">\n    <h3>Nouveau groupe</h3>\n    <input type=\"text\" id=\"gName\" placeholder=\"Nom (ex. Salon + Cuisine)\" maxlength=\"30\">\n    <div id=\"gPicks\"></div>\n    <p class=\"hint\">Coche les enceintes du groupe, puis choisis celle marquée <b>♪ musique ici</b> : c'est sur elle que tu lances la musique (Spotify, AirPlay, Bluetooth). Les autres la suivent.</p>\n    <div class=\"sheet-btns\">\n      <button class=\"cancel\" id=\"gCancel\">Annuler</button>\n      <button class=\"ok\" id=\"gSave\">Enregistrer</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"modal\" id=\"ipModal\">\n  <div class=\"sheet\">\n    <h3>Ajouter une enceinte par son adresse</h3>\n    <p class=\"hint\">Si une enceinte n'est pas trouvée automatiquement, tape son adresse IP (visible dans l'interface de ta box internet, liste des appareils connectés).</p>\n    <input type=\"text\" id=\"ipInput\" placeholder=\"ex. 192.168.1.42\" inputmode=\"decimal\">\n    <div class=\"sheet-btns\">\n      <button class=\"cancel\" id=\"ipCancel\">Annuler</button>\n      <button class=\"ok\" id=\"ipSave\">Ajouter</button>\n    </div>\n  </div>\n</div>\n\n<script>\n\"use strict\";\nconst arr = x => x == null ? [] : (Array.isArray(x) ? x : [x]);\nconst $ = s => document.querySelector(s);\nconst esc = s => String(s == null ? \"\" : s).replace(/[&<>\"']/g, c => ({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\n\nlet speakers = [];   // {name, ip, mac, type}\nlet groups = [];     // {name, master, members:[mac]}\nlet live = {};       // mac -> state\nlet editing = false;\nlet busy = false;\nconst touched = {};  // mac -> timestamp of last volume touch\nlet dragging = false;\nconst gdrag = {};    // master -> {g0, base:{mac:vol}}\n[\"touchstart\", \"pointerdown\", \"mousedown\"].forEach(ev => document.addEventListener(ev, e => { if (e.target.type === \"range\") dragging = true; }, {passive: true}));\n[\"touchend\", \"touchcancel\", \"pointerup\", \"mouseup\"].forEach(ev => document.addEventListener(ev, () => { setTimeout(() => { dragging = false; for (const k in gdrag) delete gdrag[k]; }, 300); }, {passive: true}));\n\n// Pont avec Scriptable : la page dépose ses demandes, le script les traite et répond.\nlet Q = [], seq = 0;\nconst pend = {};\nwindow.__take = function () { const out = JSON.stringify(Q); Q = []; return out; };\nwindow.__reply = function (r) {\n  const p = pend[r.id]; if (!p) return;\n  delete pend[r.id];\n  r.ok ? p.res(r.data) : p.rej(new Error(r.error || \"Erreur\"));\n};\nfunction api(path, body) {\n  return new Promise((res, rej) => {\n    const id = ++seq;\n    pend[id] = {res, rej};\n    const msg = {id, cmd: path, body: body === undefined ? null : body};\n    Q.push(msg);\n  });\n}\n\nfunction toast(msg, err) {\n  const t = $(\"#toast\");\n  t.textContent = msg;\n  t.className = \"show\" + (err ? \" err\" : \"\");\n  clearTimeout(toast._t);\n  toast._t = setTimeout(() => t.className = \"\", 2600);\n}\n\nconst nameOf = mac => (speakers.find(s => s.mac === mac) || {}).name || \"Enceinte\";\n\nfunction nowPlaying(st) {\n  if (!st || !st.online) return \"Injoignable\";\n  if (!st.source || st.source === \"STANDBY\") return \"En veille\";\n  if (st.source === \"INVALID_SOURCE\") return \"Aucune source\";\n  const src = {BLUETOOTH: \"Bluetooth\", AUX: \"Entrée AUX\", AIRPLAY: \"AirPlay\", SPOTIFY: \"Spotify\", TUNEIN: \"Radio\", UPNP: \"Musique locale\", PRODUCT: \"TV\", STORED_MUSIC: \"Musique locale\"}[st.source] || st.source;\n  const what = [st.track, st.artist].filter(Boolean).join(\" · \") || st.station || \"\";\n  const paused = st.playStatus === \"PAUSE_STATE\" ? \" (pause)\" : \"\";\n  return \"<b>\" + esc(src) + \"</b>\" + (what ? \" — \" + esc(what) : \"\") + paused;\n}\n\n// Build zones from live state\nfunction computeZones() {\n  const zones = {}; // master mac -> Set members (excluding master)\n  for (const s of speakers) {\n    const st = live[s.mac];\n    if (!st || !st.zoneMaster) continue;\n    const m = st.zoneMaster;\n    if (!speakers.some(x => x.mac === m)) continue;\n    zones[m] = zones[m] || new Set();\n    for (const mm of arr(st.zoneMembers)) if (mm !== m && speakers.some(x => x.mac === mm)) zones[m].add(mm);\n    if (s.mac !== m) zones[m].add(s.mac);\n  }\n  for (const m of Object.keys(zones)) if (zones[m].size === 0) delete zones[m];\n  return zones;\n}\n\nfunction volRow(s, opts) {\n  const st = live[s.mac] || {};\n  const v = st.volume == null ? 0 : st.volume;\n  const off = !st.online;\n  return `\n  <div class=\"row\" data-mac=\"${s.mac}\">\n    <div class=\"row-top\">\n      <div class=\"name\">${esc(s.name)}${opts.master ? '<span class=\"tag\">♪ musique ici</span>' : \"\"}${off ? '<span class=\"tag off\">hors ligne</span>' : \"\"}</div>\n      <div class=\"btns\">${opts.extra || \"\"}</div>\n    </div>\n    ${opts.np ? `<div class=\"np\">${nowPlaying(st)}</div>` : \"\"}\n    <div class=\"vol\">\n      <button class=\"mute ${st.mute ? \"on\" : \"\"}\" data-act=\"mute\" data-mac=\"${s.mac}\" ${off ? \"disabled\" : \"\"}>${st.mute ? \"🔇\" : \"🔊\"}</button>\n      <input type=\"range\" min=\"0\" max=\"100\" value=\"${v}\" style=\"--p:${v}%\" data-act=\"vol\" data-mac=\"${s.mac}\" ${off ? \"disabled\" : \"\"}>\n      <span class=\"val\" id=\"val-${s.mac}\">${v}</span>\n    </div>\n  </div>`;\n}\n\nfunction render() {\n  const app = $(\"#app\");\n  if (!speakers.length) {\n    app.innerHTML = `<div class=\"empty\">Aucune enceinte enregistrée.<br>\n      <button class=\"big\" data-act=\"scan\">Rechercher mes enceintes</button>\n      <p class=\"hint\">L'iPhone doit être sur le Wi-Fi de la maison. Si l'iPhone demande l'accès au réseau local, réponds « Autoriser ».</p>\n      <button class=\"link\" data-act=\"addip\">Ajouter une enceinte par son adresse IP</button></div>`;\n    return;\n  }\n  const zones = computeZones();\n  const inZone = new Set();\n  for (const m in zones) { inZone.add(m); zones[m].forEach(x => inZone.add(x)); }\n\n  let h = \"\";\n  // Presets\n  h += `<h2>Groupes en un clic <button class=\"link\" data-act=\"edit\">${editing ? \"Terminé\" : \"Modifier\"}</button></h2>\n  <div class=\"chips ${editing ? \"editing\" : \"\"}\">`;\n  groups.forEach((g, i) => {\n    h += `<button class=\"chip\" data-act=\"preset\" data-i=\"${i}\">${esc(g.name)}<span class=\"x\" data-act=\"delpreset\" data-i=\"${i}\">✕</span></button>`;\n  });\n  if (speakers.length > 1) h += `<button class=\"chip ghost\" data-act=\"all\">Toutes ensemble</button>`;\n  if (Object.keys(zones).length) h += `<button class=\"chip ghost\" data-act=\"ungroupall\">Tout séparer</button>`;\n  h += `<button class=\"chip alt\" data-act=\"newgroup\">＋ Nouveau groupe</button></div>`;\n\n  // Active zones\n  const zoneMasters = Object.keys(zones);\n  if (zoneMasters.length) {\n    h += `<h2>Groupes actifs</h2>`;\n    for (const m of zoneMasters) {\n      const ms = speakers.find(s => s.mac === m);\n      h += `<div class=\"card zone\"><div class=\"card-head\"><div><div class=\"card-title\">${esc([ms.name, ...[...zones[m]].map(nameOf)].join(\" + \"))}</div>\n        <div class=\"np\">${nowPlaying(live[m])}</div></div>\n        <button class=\"small danger\" data-act=\"dissolve\" data-mac=\"${m}\">Séparer</button></div>`;\n      const macs = [m, ...zones[m]];\n      const vols = macs.map(x => (live[x] && live[x].volume) || 0);\n      const gv = Math.round(vols.reduce((a, b) => a + b, 0) / vols.length);\n      h += `<div class=\"gvol\"><div class=\"lbl\">Volume du groupe</div><div class=\"vol\">\n        <input type=\"range\" min=\"0\" max=\"100\" value=\"${gv}\" style=\"--p:${gv}%\" data-act=\"gvol\" data-master=\"${m}\" data-macs=\"${macs.join(\",\")}\">\n        <span class=\"val\" id=\"gval-${m}\">${gv}</span></div></div>`;\n      h += volRow(ms, {master: true, extra: powerBtn(m)});\n      for (const mm of zones[m]) {\n        const s = speakers.find(x => x.mac === mm);\n        h += volRow(s, {extra: `<button class=\"small\" data-act=\"remove\" data-master=\"${m}\" data-mac=\"${mm}\">Retirer</button>`});\n      }\n      const free = speakers.filter(x => !inZone.has(x.mac));\n      if (free.length) h += `<div class=\"joins\" style=\"margin:4px 0 10px\">Ajouter : ` +\n        free.map(x => `<button data-act=\"addto\" data-master=\"${m}\" data-mac=\"${x.mac}\">+ ${esc(x.name)}</button>`).join(\"\") + `</div>`;\n      h += `</div>`;\n    }\n  }\n\n  // Solo speakers\n  const solos = speakers.filter(s => !inZone.has(s.mac));\n  if (solos.length) {\n    h += `<h2>${zoneMasters.length ? \"Enceintes seules\" : \"Mes enceintes\"}</h2>`;\n    for (const s of solos) {\n      const others = speakers.filter(o => o.mac !== s.mac);\n      const joins = others.length ? `<div class=\"joins\" style=\"margin:0 0 10px\">Grouper avec : ` +\n        others.map(o => `<button data-act=\"join\" data-mac=\"${s.mac}\" data-other=\"${o.mac}\">+ ${esc(o.name)}</button>`).join(\"\") + `</div>` : \"\";\n      h += `<div class=\"card\">` + volRow(s, {np: true, extra: powerBtn(s.mac)}) + joins + `</div>`;\n    }\n  }\n  h += `<p class=\"hint\">Astuce : dans un groupe, lance la musique sur l'enceinte marquée <b>♪ musique ici</b>, les autres suivent automatiquement.</p>\n  <p style=\"text-align:center\"><button class=\"link\" data-act=\"addip\">Ajouter une enceinte par son adresse IP</button></p>`;\n  app.innerHTML = h;\n}\n\nfunction powerBtn(mac) {\n  const st = live[mac] || {};\n  if (!st.online) return \"\";\n  const on = st.source && st.source !== \"STANDBY\";\n  return `<button class=\"small\" data-act=\"power\" data-mac=\"${mac}\">${on ? \"⏻ Éteindre\" : \"⏻ Allumer\"}</button>`;\n}\n\n// ---------- Data ----------\nasync function loadAll() {\n  const d = await api(\"/api/config\");\n  speakers = arr(d.speakers);\n  groups = arr(d.groups).map(g => ({name: g.name, master: g.master, members: arr(g.members)}));\n  if (d.urls) {\n    const urls = arr(d.urls);\n    $(\"#foot\").innerHTML = urls.length\n      ? `Sur l'iPhone (même Wi-Fi), ouvre dans Safari :<br><b>${urls.map(esc).join(\"</b> ou <b>\")}</b><br>puis Partager › « Sur l'écran d'accueil »`\n      : \"\";\n  }\n  render();\n  await refresh();\n}\n\nasync function refresh() {\n  if (!speakers.length || busy) return;\n  try {\n    const st = arr(await api(\"/api/state\"));\n    const now = Date.now();\n    for (const x of st) {\n      // ne pas écraser un curseur que l'on vient de toucher\n      if (touched[x.mac] && now - touched[x.mac] < 4000 && live[x.mac]) {\n        x.volume = live[x.mac].volume; x.mute = live[x.mac].mute;\n      }\n      x.zoneMembers = arr(x.zoneMembers);\n      live[x.mac] = x;\n    }\n    if (!dragging) render();\n  } catch (e) { /* silencieux, on réessaie */ }\n}\n\nasync function act(label, fn) {\n  if (busy) return;\n  busy = true;\n  document.body.style.opacity = .7;\n  try { await fn(); if (label) toast(label); }\n  catch (e) { toast(e.message, true); }\n  finally { busy = false; document.body.style.opacity = 1; setTimeout(refresh, 600); setTimeout(refresh, 2500); }\n}\n\nasync function scan() {\n  const b = $(\"#scanBtn\");\n  b.classList.add(\"spin\");\n  toast(\"Recherche des enceintes… (environ 15 s)\");\n  try {\n    const d = await api(\"/api/scan\", {});\n    speakers = arr(d.speakers);\n    toast(speakers.length ? speakers.length + \" enceinte(s) trouvée(s)\" : \"Aucune enceinte trouvée\", !speakers.length);\n    render(); refresh();\n  } catch (e) { toast(e.message, true); }\n  finally { b.classList.remove(\"spin\"); }\n}\n\n// ---------- Volume ----------\nconst volTimers = {};\nfunction sendVolume(mac, v) {\n  clearTimeout(volTimers[mac]);\n  volTimers[mac] = setTimeout(() => {\n    api(\"/api/volume\", {mac, value: v}).catch(e => toast(e.message, true));\n  }, 150);\n}\n\ndocument.addEventListener(\"input\", e => {\n  const t = e.target;\n  if (t.dataset.act === \"gvol\") {\n    const m = t.dataset.master, macs = t.dataset.macs.split(\",\"), g = +t.value;\n    if (!gdrag[m]) {\n      const base = {};\n      macs.forEach(x => base[x] = (live[x] && live[x].volume) || 0);\n      gdrag[m] = {g0: +t.defaultValue, base};\n    }\n    const d = g - gdrag[m].g0;\n    t.style.setProperty(\"--p\", g + \"%\");\n    const gl = document.getElementById(\"gval-\" + m);\n    if (gl) gl.textContent = g;\n    for (const x of macs) {\n      const v = Math.max(0, Math.min(100, gdrag[m].base[x] + d));\n      touched[x] = Date.now();\n      if (live[x]) live[x].volume = v;\n      const r = document.querySelector(`input[data-act=vol][data-mac=\"${x}\"]`);\n      if (r) { r.value = v; r.style.setProperty(\"--p\", v + \"%\"); }\n      const lab = document.getElementById(\"val-\" + x);\n      if (lab) lab.textContent = v;\n      sendVolume(x, v);\n    }\n    return;\n  }\n  if (t.dataset.act !== \"vol\") return;\n  const mac = t.dataset.mac, v = +t.value;\n  touched[mac] = Date.now();\n  t.style.setProperty(\"--p\", v + \"%\");\n  const lab = document.getElementById(\"val-\" + mac);\n  if (lab) lab.textContent = v;\n  if (live[mac]) live[mac].volume = v;\n  sendVolume(mac, v);\n});\n\nfunction joinSpeakers(me, other) {\n  {\n    const st = live[other] || {};\n    const zones = computeZones();\n    let master;\n    if (zones[other]) master = other;                       // l'autre est déjà principale\n    else if (st.zoneMaster && zones[st.zoneMaster]) master = st.zoneMaster;\n    if (master) return act(\"Ajoutée au groupe\", () => api(\"/api/zone/add\", {master, mac: me}));\n    // aucun groupe : la principale est celle qui joue\n    const mePlays = live[me] && live[me].source && live[me].source !== \"STANDBY\";\n    const m = mePlays ? me : other, s = mePlays ? other : me;\n    act(\"Groupe créé\", () => api(\"/api/zone\", {master: m, members: [s]}));\n  }\n}\n\ndocument.addEventListener(\"click\", e => {\n  const t = e.target.closest(\"[data-act]\");\n  if (!t) return;\n  const a = t.dataset.act;\n  if (a === \"vol\" || a === \"gvol\") return;\n  if (a === \"join\") { joinSpeakers(t.dataset.mac, t.dataset.other); return; }\n  if (a === \"addto\") { act(\"Ajoutée au groupe\", () => api(\"/api/zone/add\", {master: t.dataset.master, mac: t.dataset.mac})); return; }\n  if (a === \"delpreset\") {\n    e.stopPropagation();\n    const i = +t.dataset.i;\n    groups.splice(i, 1);\n    api(\"/api/groups\", groups).then(render).catch(err => toast(err.message, true));\n    return;\n  }\n  switch (a) {\n    case \"scan\": scan(); break;\n    case \"edit\": editing = !editing; render(); break;\n    case \"preset\": {\n      if (editing) return;\n      const g = groups[+t.dataset.i];\n      const known = g.members.filter(m => speakers.some(s => s.mac === m));\n      act(\"« \" + g.name + \" » activé\", () => api(\"/api/zone\", {master: g.master, members: known.filter(m => m !== g.master)}));\n      break;\n    }\n    case \"all\": {\n      // principale = celle qui joue, sinon la première\n      const playing = speakers.find(s => live[s.mac] && live[s.mac].source && ![\"STANDBY\", \"INVALID_SOURCE\"].includes(live[s.mac].source));\n      const m = (playing || speakers[0]).mac;\n      act(\"Toutes les enceintes groupées\", () => api(\"/api/zone\", {master: m, members: speakers.map(s => s.mac).filter(x => x !== m)}));\n      break;\n    }\n    case \"ungroupall\": {\n      const ms = Object.keys(computeZones());\n      act(\"Enceintes séparées\", async () => { for (const m of ms) await api(\"/api/zone/dissolve\", {master: m}); });\n      break;\n    }\n    case \"dissolve\": act(\"Groupe séparé\", () => api(\"/api/zone/dissolve\", {master: t.dataset.mac})); break;\n    case \"remove\": act(\"Enceinte retirée\", () => api(\"/api/zone/remove\", {master: t.dataset.master, mac: t.dataset.mac})); break;\n    case \"power\": act(\"\", () => api(\"/api/key\", {mac: t.dataset.mac, key: \"POWER\"})); break;\n    case \"mute\": {\n      const mac = t.dataset.mac;\n      touched[mac] = Date.now();\n      if (live[mac]) live[mac].mute = !live[mac].mute;\n      render();\n      api(\"/api/key\", {mac, key: \"MUTE\"}).catch(err => toast(err.message, true));\n      break;\n    }\n    case \"newgroup\": openGroupModal(); break;\n    case \"addip\": $(\"#ipModal\").classList.add(\"open\"); $(\"#ipInput\").focus(); break;\n  }\n});\n\n// ---------- Nouveau groupe ----------\nfunction openGroupModal() {\n  if (speakers.length < 2) { toast(\"Il faut au moins 2 enceintes\", true); return; }\n  $(\"#gName\").value = \"\";\n  $(\"#gPicks\").innerHTML = speakers.map((s, i) => `\n    <div class=\"pick\">\n      <label><input type=\"checkbox\" value=\"${s.mac}\" ${i < 2 ? \"checked\" : \"\"}> ${esc(s.name)}</label>\n      <span class=\"master\"><input type=\"radio\" name=\"gm\" value=\"${s.mac}\" ${i === 0 ? \"checked\" : \"\"}> ♪ musique ici</span>\n    </div>`).join(\"\");\n  $(\"#groupModal\").classList.add(\"open\");\n}\n$(\"#gCancel\").onclick = () => $(\"#groupModal\").classList.remove(\"open\");\n$(\"#gSave\").onclick = () => {\n  const members = [...document.querySelectorAll(\"#gPicks input[type=checkbox]:checked\")].map(x => x.value);\n  let master = (document.querySelector(\"#gPicks input[type=radio]:checked\") || {}).value;\n  if (members.length < 2) { toast(\"Coche au moins 2 enceintes\", true); return; }\n  if (!members.includes(master)) master = members[0];\n  const name = $(\"#gName\").value.trim() || members.map(nameOf).join(\" + \");\n  groups.push({name, master, members});\n  api(\"/api/groups\", groups).then(() => { $(\"#groupModal\").classList.remove(\"open\"); toast(\"Groupe enregistré\"); render(); })\n    .catch(e => toast(e.message, true));\n};\n\n// ---------- Ajout par IP ----------\n$(\"#ipCancel\").onclick = () => $(\"#ipModal\").classList.remove(\"open\");\n$(\"#ipSave\").onclick = async () => {\n  const ip = $(\"#ipInput\").value.trim();\n  try {\n    const d = await api(\"/api/add\", {ip});\n    speakers = arr(d.speakers);\n    $(\"#ipModal\").classList.remove(\"open\");\n    toast(\"Enceinte ajoutée\");\n    render(); refresh();\n  } catch (e) { toast(e.message, true); }\n};\n\n$(\"#scanBtn\").onclick = scan;\ndocument.addEventListener(\"visibilitychange\", () => { if (!document.hidden) refresh(); });\nsetInterval(() => { if (!document.hidden) refresh(); }, 4000);\n\nloadAll().then(() => { if (!speakers.length) scan(); }).catch(e => {\n  $(\"#app\").innerHTML = `<div class=\"empty\">Erreur au démarrage : ${esc(e.message)}</div>`;\n});\n</script>\n</body>\n</html>\n";

const FM = FileManager.local();
const CFG_PATH = FM.joinPath(FM.documentsDirectory(), "soundtouch-config.json");

function loadCfg() {
  try {
    if (FM.fileExists(CFG_PATH)) {
      const c = JSON.parse(FM.readString(CFG_PATH));
      return {speakers: c.speakers || [], groups: c.groups || [], subnets: c.subnets || []};
    }
  } catch (e) {}
  return {speakers: [], groups: [], subnets: []};
}
let cfg = loadCfg();
function save() { FM.writeString(CFG_PATH, JSON.stringify(cfg)); }

// ---------- Outils ----------
const normMac = m => String(m || "").replace(/[:"]/g, "").trim().toUpperCase();
const decode = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, "&");
function tag(x, t) {
  const m = x.match(new RegExp("<" + t + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + t + ">"));
  return m ? decode(m[1].trim()) : "";
}
function attr(x, t, a) {
  const m = x.match(new RegExp("<" + t + "\\b[^>]*\\s" + a + "=\"([^\"]*)\""));
  return m ? decode(m[1]) : "";
}
function members(x) {
  return [...x.matchAll(/<member\b[^>]*>([^<]*)<\/member>/g)].map(m => normMac(m[1]));
}
function find(mac) {
  mac = normMac(mac);
  const s = cfg.speakers.find(x => x.mac === mac);
  if (!s) throw new Error("Enceinte inconnue, relance une recherche");
  return s;
}
const subnetOf = ip => ip.split(".").slice(0, 3).join(".");

// ---------- Appels vers les enceintes (port 8090) ----------
async function stGet(ip, path, timeout) {
  const r = new Request("http://" + ip + ":8090" + path);
  r.timeoutInterval = timeout || 3;
  const s = await r.loadString();
  const code = r.response && r.response.statusCode;
  if (code && code >= 400) throw new Error("Erreur " + code);
  return s;
}
async function stPost(ip, path, body) {
  const r = new Request("http://" + ip + ":8090" + path);
  r.method = "POST";
  r.body = body;
  r.headers = {"Content-Type": "text/xml"};
  r.timeoutInterval = 4;
  let s;
  try { s = await r.loadString(); }
  catch (e) { throw new Error("Enceinte injoignable : vérifie qu'elle est allumée et sur le Wi-Fi"); }
  const code = r.response && r.response.statusCode;
  if ((code && code >= 400) || /<errors/.test(s)) throw new Error("L'enceinte a refusé la commande");
  return s;
}
async function getInfo(ip, timeout) {
  const x = await stGet(ip, "/info", timeout);
  const mac = normMac(attr(x, "info", "deviceID"));
  if (!mac) throw new Error("Pas une enceinte SoundTouch");
  return {name: tag(x, "name") || "Enceinte", ip, mac, type: tag(x, "type")};
}
function merge(sp) {
  cfg.speakers = cfg.speakers.filter(s => s.mac !== sp.mac).concat([sp]).sort((a, b) => a.name.localeCompare(b.name));
  const sub = subnetOf(sp.ip);
  if (!cfg.subnets.includes(sub)) cfg.subnets.unshift(sub);
}

// ---------- Recherche ----------
async function scan() {
  const subs = [...new Set([...cfg.subnets, ...cfg.speakers.map(s => subnetOf(s.ip)), "192.168.1", "192.168.0"])];
  let found = 0;
  for (const sub of subs) {
    const ips = [];
    for (let i = 1; i < 255; i++) ips.push(sub + "." + i);
    for (let k = 0; k < ips.length; k += 64) {
      const res = await Promise.all(ips.slice(k, k + 64).map(ip => getInfo(ip, 1.5).catch(() => null)));
      for (const sp of res) if (sp) { merge(sp); found++; }
    }
    if (found) break; // toutes les enceintes sont sur le même réseau
  }
  save();
  return found;
}

// ---------- État ----------
async function state() {
  return Promise.all(cfg.speakers.map(async s => {
    const st = {mac: s.mac, online: false, volume: null, mute: false, zoneMaster: null, zoneMembers: [],
                source: "", playStatus: "", track: "", artist: "", station: ""};
    const [v, z, n] = await Promise.all(["/volume", "/getZone", "/nowPlaying"].map(p => stGet(s.ip, p, 2.5).catch(() => null)));
    if (v || z || n) st.online = true;
    if (v) {
      const a = tag(v, "actualvolume");
      if (a !== "") st.volume = parseInt(a, 10);
      st.mute = tag(v, "muteenabled") === "true";
    }
    if (z) {
      const m = attr(z, "zone", "master");
      if (m) { st.zoneMaster = normMac(m); st.zoneMembers = members(z); }
    }
    if (n) {
      st.source = attr(n, "nowPlaying", "source");
      st.playStatus = tag(n, "playStatus");
      st.track = tag(n, "track");
      st.artist = tag(n, "artist");
      st.station = tag(n, "stationName") || tag(n, "itemName");
    }
    return st;
  }));
}

// ---------- Groupes ----------
const memberXml = s => '<member ipaddress="' + s.ip + '">' + s.mac + '</member>';
async function removeSlave(masterMac, mac) {
  const m = find(masterMac), s = find(mac);
  await stPost(m.ip, "/removeZoneSlave", '<zone master="' + m.mac + '">' + memberXml(s) + '</zone>');
}
async function dissolve(masterMac) {
  const m = find(masterMac);
  const z = await stGet(m.ip, "/getZone");
  const ms = members(z).filter(x => x !== m.mac).map(x => cfg.speakers.find(s => s.mac === x)).filter(Boolean);
  if (!ms.length) return;
  await stPost(m.ip, "/removeZoneSlave", '<zone master="' + m.mac + '">' + ms.map(memberXml).join("") + '</zone>');
}
async function setZone(masterMac, memberMacs) {
  const m = find(masterMac);
  const ms = (memberMacs || []).map(find).filter(s => s.mac !== m.mac);
  if (!ms.length) throw new Error("Choisis au moins une autre enceinte");
  // sortir d'abord les enceintes concernées de leurs anciens groupes
  for (const s of [m, ...ms]) {
    try {
      const zm = normMac(attr(await stGet(s.ip, "/getZone"), "zone", "master"));
      if (zm && zm !== m.mac) {
        if (zm === s.mac) await dissolve(s.mac);
        else await removeSlave(zm, s.mac).catch(() => {});
      }
    } catch (e) {}
  }
  await stPost(m.ip, "/setZone", '<zone master="' + m.mac + '" senderIPAddress="' + m.ip + '">' + ms.map(memberXml).join("") + '</zone>');
}

// ---------- Commandes venant de la page ----------
async function handle(cmd, b) {
  switch (cmd) {
    case "/api/config": return {speakers: cfg.speakers, groups: cfg.groups};
    case "/api/state": return state();
    case "/api/scan": await scan(); return {speakers: cfg.speakers};
    case "/api/add": {
      const ip = String(b && b.ip || "").trim();
      if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) throw new Error("Adresse IP invalide");
      let sp;
      try { sp = await getInfo(ip, 3); } catch (e) { throw new Error("Aucune enceinte SoundTouch à cette adresse"); }
      merge(sp); save();
      return {speakers: cfg.speakers};
    }
    case "/api/groups":
      cfg.groups = (b || []).filter(Boolean).map(g => ({name: String(g.name), master: normMac(g.master), members: (g.members || []).map(normMac)}));
      save(); return {ok: true};
    case "/api/volume": {
      const s = find(b.mac);
      const v = Math.max(0, Math.min(100, Math.round(+b.value || 0)));
      await stPost(s.ip, "/volume", "<volume>" + v + "</volume>");
      return {ok: true};
    }
    case "/api/key": {
      const s = find(b.mac);
      const k = String(b.key);
      if (!["POWER", "MUTE", "PLAY", "PAUSE", "PLAY_PAUSE", "NEXT_TRACK", "PREV_TRACK"].includes(k)) throw new Error("Touche inconnue");
      await stPost(s.ip, "/key", '<key state="press" sender="Gabbo">' + k + '</key>');
      await stPost(s.ip, "/key", '<key state="release" sender="Gabbo">' + k + '</key>');
      return {ok: true};
    }
    case "/api/zone": await setZone(b.master, b.members); return {ok: true};
    case "/api/zone/add": {
      const m = find(b.master), s = find(b.mac);
      await stPost(m.ip, "/addZoneSlave", '<zone master="' + m.mac + '">' + memberXml(s) + '</zone>');
      return {ok: true};
    }
    case "/api/zone/remove": await removeSlave(b.master, b.mac); return {ok: true};
    case "/api/zone/dissolve": await dissolve(b.master); return {ok: true};
  }
  throw new Error("Commande inconnue");
}

// ---------- Widget d'écran d'accueil ----------
if (config.runsInWidget) {
  const w = new ListWidget();
  w.backgroundColor = new Color("#181c26");
  const i = w.addText("🔊");
  i.font = Font.systemFont(36);
  w.addSpacer(6);
  const t = w.addText("Mes enceintes");
  t.textColor = Color.white();
  t.font = Font.boldSystemFont(15);
  Script.setWidget(w);
  Script.complete();
} else {
  const wv = new WebView();
  let closed = false;
  wv.present(true).then(() => { closed = true; });
  try { await wv.loadHTML(HTML); }
  catch (e) { const al = new Alert(); al.title = "Erreur d'affichage"; al.message = String(e); al.addAction("OK"); await al.present(); }
  const sleep = ms => new Promise(r => Timer.schedule(ms, false, r));
  const reply = r => { if (!closed) wv.evaluateJavaScript("__reply(" + JSON.stringify(r) + ")", false).catch(() => {}); };
  // La page dépose ses demandes dans une file ; on la relève toutes les 120 ms.
  while (!closed) {
    let msgs = [];
    try {
      const raw = await wv.evaluateJavaScript("window.__take ? window.__take() : '[]'", false);
      msgs = JSON.parse(raw || "[]");
    } catch (e) {}
    for (const msg of msgs) {
      handle(msg.cmd, msg.body)
        .then(data => reply({id: msg.id, ok: true, data}))
        .catch(e => reply({id: msg.id, ok: false, error: (e && e.message) || String(e)}));
    }
    await sleep(120);
  }
  Script.complete();
}
