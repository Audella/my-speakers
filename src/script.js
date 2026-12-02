// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: volume-up;

// ===== Mes enceintes — pilote les Bose SoundTouch sur le Wi-Fi de la maison =====

const HTML = __HTML__;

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
