/* Once Upon a Christmas - M✦ MARRYANNN */
"use strict";
const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);

/* ---------- personalized greeting ---------- */
const toName = (params.get("to") || params.get("t") || "").trim();
const fromName = (params.get("from") || params.get("f") || "").trim();
const customMsg = (params.get("msg") || params.get("m") || "").trim();
const theme = params.get("theme") || { r: "rose", e: "emerald" }[params.get("th")];
let photoWho = (params.get("who") === "them" || params.get("w") === "1") ? "them" : "me";
if (["midnight", "rose", "emerald"].includes(theme)) document.body.dataset.theme = theme;

let curTo = "", curFrom = "", curMsg = "";
function setGreeting(to, from, msg) {
  curTo = to || ""; curFrom = from || ""; if (msg) curMsg = msg;
  const gn = document.querySelector("#globeName");
  if (gn) gn.textContent = photoWho === "them"
    ? (to ? "for " + to : "for you")
    : (from ? "from " + from : "M✦");
  $("#toLine").textContent = to ? `to ${to}` : "to someone truly special";
  $("#fromLine").textContent = from ? `with love, ${from}` : "with love, always";
  if (msg) $("#message").textContent = msg;
  $("#coverTo").textContent = to ? `A wish is waiting for ${to}` : "A wish is waiting for you";
  document.title = to ? `Merry Christmas, ${to} ✦` : "Once Upon a Christmas | M✦ MARRYANNN";
}
setGreeting(toName, fromName, customMsg);
$("#inTo").value = toName;
$("#inFrom").value = fromName;
$("#inMsg").value = customMsg;
$("#inTheme").value = document.body.dataset.theme;

/* ---------- countdown ---------- */
function updateCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25);
  const el = $("#countdown");
  if (now.getMonth() === 11 && now.getDate() === 25) {
    el.textContent = "🎄 It's Christmas Day";
    return;
  }
  const target = now > christmas ? new Date(year + 1, 11, 25) : christmas;
  const sleeps = Math.ceil((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  el.textContent = sleeps === 1 ? "🎄 1 sleep left" : `🎄 ${sleeps} sleeps left`;
}
updateCountdown();
setInterval(updateCountdown, 60000);

/* ---------- tree lights ---------- */
(function makeLights() {
  const wrap = $("#lights");
  const colors = ["#ffd98a", "#ff5d7e", "#7ae0ff", "#9dffb0", "#ffb35c", "#e6a8ff"];
  for (let i = 0; i < 48; i++) {
    const y = 9 + Math.random() * 82;
    const half = 5 + (y / 100) * 37;
    const x = 50 + (Math.random() * 2 - 1) * half;
    const s = document.createElement("span");
    s.className = "light";
    s.style.left = x + "%";
    s.style.top = y + "%";
    s.style.setProperty("--c", colors[i % colors.length]);
    s.style.setProperty("--d", (Math.random() * 1.7).toFixed(2) + "s");
    wrap.appendChild(s);
  }
})();

/* ---------- snow, stars, shooting stars ---------- */
const canvas = $("#snow");
const ctx = canvas.getContext("2d");
let W = 0, H = 0, flakes = [], stars = [], shooting = null, mouseX = 0.5;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: 130 }, () => ({
    x: Math.random() * W, y: Math.random() * H * 0.62,
    r: Math.random() * 1.5 + 0.4, p: Math.random() * 6.28
  }));
  flakes = Array.from({ length: Math.min(190, W / 7) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 2.6 + 0.8, s: Math.random() * 0.9 + 0.35,
    sway: Math.random() * 6.28, swaySpeed: Math.random() * 0.012 + 0.004
  }));
}
addEventListener("resize", resize);
resize();
function drawSky(t) {
  ctx.clearRect(0, 0, W, H);
  for (const st of stars) {
    ctx.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(t / 900 + st.p));
    ctx.fillStyle = "#fff6d8";
    ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.29); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (!shooting && Math.random() < 0.0035) {
    shooting = { x: W * (0.25 + Math.random() * 0.6), y: H * Math.random() * 0.25, life: 1 };
  }
  if (shooting) {
    const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - 110, shooting.y + 46);
    g.addColorStop(0, "rgba(255,246,216," + (0.95 * shooting.life) + ")");
    g.addColorStop(1, "rgba(255,246,216,0)");
    ctx.strokeStyle = g; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(shooting.x, shooting.y);
    ctx.lineTo(shooting.x - 110, shooting.y + 46); ctx.stroke();
    shooting.x += 9; shooting.y -= 3.8; shooting.life -= 0.022;
    if (shooting.life <= 0) shooting = null;
  }
  const wind = Math.sin(t / 3800) * 0.45 + (mouseX - 0.5) * 0.9;
  ctx.fillStyle = "rgba(255,255,255,.92)";
  for (const f of flakes) {
    f.y += f.s; f.sway += f.swaySpeed;
    f.x += Math.sin(f.sway) * 0.55 + wind * f.r * 0.28;
    if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
    if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
    ctx.globalAlpha = 0.45 + f.r * 0.18;
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.29); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawSky);
}
requestAnimationFrame(drawSky);

/* ---------- parallax ---------- */
addEventListener("pointermove", (e) => {
  mouseX = e.clientX / innerWidth;
  document.documentElement.style.setProperty("--px", (mouseX - 0.5).toFixed(3));
  document.documentElement.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
});

/* ---------- music box + chimes ---------- */
let audioCtx = null, master = null, musicOn = false, musicToken = 0;
function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    master = audioCtx.createGain();
    master.gain.value = 0.5;
    master.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
}
function chime(freq, when = 0, volume = 0.22) {
  ensureAudio();
  const t0 = audioCtx.currentTime + when;
  [[freq, volume], [freq * 2, volume * 0.35], [freq * 3.01, volume * 0.1]].forEach(([f, v]) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine"; osc.frequency.value = f;
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(v, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);
    osc.connect(gain).connect(master);
    osc.start(t0); osc.stop(t0 + 1.6);
  });
}
const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5 };
const JINGLE = [
  ["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],
  ["E5",1],["G5",1],["C5",1.5],["D5",0.5],["E5",4],
  ["F5",1],["F5",1],["F5",1.5],["F5",0.5],["F5",1],["E5",1],["E5",1],["E5",0.5],["E5",0.5],
  ["E5",1],["D5",1],["D5",1],["E5",1],["D5",2],["G5",2],
  ["E5",1],["E5",1],["E5",2],["E5",1],["E5",1],["E5",2],
  ["E5",1],["G5",1],["C5",1.5],["D5",0.5],["E5",4],
  ["F5",1],["F5",1],["F5",1.5],["F5",0.5],["F5",1],["E5",1],["E5",1],["E5",0.5],["E5",0.5],
  ["G5",1],["G5",1],["F5",1],["D5",1],["C5",4]
];
function playMusic(token) {
  let delay = 0;
  const beat = 0.34;
  for (const [note, beats] of JINGLE) {
    setTimeout(() => { if (musicOn && token === musicToken) chime(N[note], 0, 0.16); }, delay * 1000);
    delay += beats * beat;
  }
  setTimeout(() => { if (musicOn && token === musicToken) playMusic(token); }, (delay + 1.4) * 1000);
}
function setMusic(on) {
  musicOn = on;
  musicToken++;
  const btn = $("#musicBtn");
  const label = btn.querySelector(".nav-label");
  if (label) label.textContent = on ? "Playing" : "Music";
  else btn.textContent = on ? "♪ Playing" : "♪ Music";
  btn.classList.toggle("on", on);
  if (on) { ensureAudio(); playMusic(musicToken); }
}
$("#musicBtn").addEventListener("click", () => setMusic(!musicOn));

/* ---------- sparkle bursts ---------- */
function burst(x, y, count = 16) {
  const layer = $("#burstLayer");
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.textContent = Math.random() < 0.5 ? "✦" : "✧";
    const ang = Math.random() * 6.28, dist = 42 + Math.random() * 92;
    s.style.left = x + "px"; s.style.top = y + "px";
    s.style.fontSize = (10 + Math.random() * 15) + "px";
    s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    s.style.setProperty("--dy", Math.sin(ang) * dist - 34 + "px");
    layer.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}
document.querySelectorAll(".ornament").forEach((o) => {
  o.addEventListener("click", () => {
    chime(parseFloat(o.dataset.note), 0, 0.26);
    const r = o.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 14);
  });
});
$("#star").addEventListener("click", () => {
  [1046.5, 1318.5, 1568, 2093].forEach((f, i) => chime(f, i * 0.09, 0.2));
  const r = $("#star").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 30);
});

/* ---------- sleigh ---------- */
function flySleigh() {
  const s = $("#sleigh");
  s.classList.remove("fly");
  void s.offsetWidth;
  s.classList.add("fly");
}

/* ---------- open the storybook ---------- */
$("#openBtn").addEventListener("click", () => {
  document.body.classList.add("opened");
  const cover = $("#cover");
  cover.classList.add("opening");
  setMusic(true);
  setTimeout(flySleigh, 650);
  setTimeout(speakWish, 1150);
  setTimeout(() => {
    const r = $("#star").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 34);
    [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => chime(f, i * 0.1, 0.18));
  }, 750);
  setTimeout(() => { cover.style.display = "none"; }, 1000);
  setInterval(flySleigh, 21000);
});

/* ---------- panel ---------- */
const panel = $("#panel"), scrim = $("#scrim");
function openPanel(which) {
  panel.hidden = false; scrim.hidden = false;
  $("#wishForm").hidden = which !== "wish";
  $("#createForm").hidden = which !== "create";
  const first = panel.querySelector("form:not([hidden]) input, form:not([hidden]) textarea");
  if (first && matchMedia("(pointer:fine)").matches) first.focus();
}
function closePanel() { panel.hidden = true; scrim.hidden = true; }
$("#wishBtn").addEventListener("click", () => openPanel("wish"));
$("#createBtn").addEventListener("click", () => openPanel("create"));
$("#closePanel").addEventListener("click", closePanel);
scrim.addEventListener("click", closePanel);
addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(); });

/* ---------- wish lantern ---------- */
$("#wishForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const wish = $("#wishInput").value.trim() || "A magical Christmas";
  closePanel();
  const lantern = document.createElement("div");
  lantern.className = "lantern";
  lantern.textContent = wish;
  lantern.style.setProperty("--left", (16 + Math.random() * 54) + "vw");
  lantern.style.setProperty("--drift", (Math.random() * 240 - 120) + "px");
  $("#lanternLayer").appendChild(lantern);
  [523.25, 659.25, 783.99].forEach((f, i) => chime(f, i * 0.14, 0.18));
  setTimeout(() => burst(innerWidth / 2, innerHeight * 0.72, 22), 350);
  setTimeout(() => lantern.remove(), 11500);
  $("#wishInput").value = "";
});

/* ---------- create + share link ---------- */
function buildLink() {
  const base = location.protocol.startsWith("http")
    ? location.origin + location.pathname
    : location.href.split("?")[0].split("#")[0];
  const p = new URLSearchParams();
  const to = $("#inTo").value.trim(), from = $("#inFrom").value.trim(), msg = $("#inMsg").value.trim();
  if (to) p.set("t", to);
  if (from) p.set("f", from);
  if (msg) p.set("m", msg);
  const th = { rose: "r", emerald: "e" }[$("#inTheme").value];
  if (th) p.set("th", th);
  if (photoWho === "them") p.set("w", "1");
  let link = base + (p.toString() ? "?" + p.toString() : "");
  const includePhoto = !$("#inPhotoLink") || $("#inPhotoLink").checked;
  if (photoData && includePhoto) {
    const type = photoData.startsWith("data:image/webp") ? "w" : "j";
    const b64 = photoData.split(",")[1].replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    link += "#p=" + type + "." + b64;
  }
  return link;
}
["inTo", "inFrom", "inMsg"].forEach((id) => {
  $("#" + id).addEventListener("input", () =>
    setGreeting($("#inTo").value.trim(), $("#inFrom").value.trim(), $("#inMsg").value.trim()));
});
$("#inTheme").addEventListener("change", (e) => { document.body.dataset.theme = e.target.value; });

$("#createForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const link = buildLink();
  $("#outLink").value = link;
  $("#linkRow").hidden = false;
  const to = $("#inTo").value.trim();
  const text = `🎄 ${to ? to + ", I" : "I"} made you a fairytale Christmas wish. Open it here: ${link}`;
  const wa = $("#waLink");
  wa.href = "https://wa.me/?text=" + encodeURIComponent(text);
  wa.hidden = false;
  burst(innerWidth / 2, innerHeight * 0.6, 20);
  chime(1046.5, 0, 0.18); chime(1318.5, 0.12, 0.18);
});

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove();
  }
  if (btn) {
    const label = btn.querySelector(".nav-label") || btn;
    const old = label.textContent;
    label.textContent = "Copied ✓";
    setTimeout(() => { label.textContent = old; }, 1800);
  }
}
$("#copyBtn").addEventListener("click", (e) => copyText($("#outLink").value, e.currentTarget));
$("#shareBtn").addEventListener("click", async () => {
  const link = buildLink();
  const shareData = {
    title: "Once Upon a Christmas ✦",
    text: "🎄 I made you a fairytale Christmas wish. Open it:",
    url: link
  };
  if (navigator.share) {
    try { await navigator.share(shareData); return; } catch { /* user cancelled */ }
  }
  copyText(link, $("#shareBtn"));
});

/* ---------- snow globe photo ---------- */
let photoData = "";
function setPhoto(src) {
  const img = $("#globePhoto");
  img.src = src;
  img.hidden = false;
  $("#globePlaceholder").style.display = "none";
}
(function loadPhotoFromLink() {
  const photoUrl = params.get("photo");
  if (photoUrl && /^https?:\/\//.test(photoUrl)) { setPhoto(photoUrl); return; }
  if (location.hash.startsWith("#p=")) {
    try {
      const raw = location.hash.slice(3);
      if (raw.startsWith("w.") || raw.startsWith("j.")) {
        let b64 = raw.slice(2).replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        const mime = raw[0] === "w" ? "image/webp" : "image/jpeg";
        photoData = "data:" + mime + ";base64," + b64;
        setPhoto(photoData);
      } else {
        const data = decodeURIComponent(raw);
        if (data.startsWith("data:image/")) { photoData = data; setPhoto(data); }
      }
    } catch { /* ignore broken photo */ }
  }
})();
$("#inPhoto").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const bitmap = await createImageBitmap(file);
    const make = (size, quality, type = "image/jpeg") => {
      const c = document.createElement("canvas");
      c.width = size; c.height = size;
      const side = Math.min(bitmap.width, bitmap.height);
      c.getContext("2d").drawImage(bitmap,
        (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side,
        0, 0, size, size);
      return c.toDataURL(type, quality);
    };
    const webp = make(84, 0.46, "image/webp");
    photoData = webp.startsWith("data:image/webp") ? webp : make(84, 0.46);
    if (photoData.length > 6500) {
      const small = make(64, 0.42, "image/webp");
      photoData = small.startsWith("data:image/webp") ? small : make(64, 0.42);
    }
    setPhoto(photoData);
    $("#photoNote").textContent = "Photo is inside the globe and tucked into your link ✨";
    burst(innerWidth * 0.14, innerHeight * 0.72, 18);
    chime(1046.5, 0, 0.18);
  } catch {
    $("#photoNote").textContent = "That photo could not be read, try another one.";
  }
});

/* globe snow + shake */
(function globeSnow() {
  const wrap = $("#globeSnow");
  for (let i = 0; i < 36; i++) {
    const dot = document.createElement("i");
    dot.style.left = Math.random() * 96 + "%";
    dot.style.top = "-8px";
    dot.style.animationDuration = (3 + Math.random() * 4.5) + "s";
    dot.style.animationDelay = (-Math.random() * 6) + "s";
    const s = 3 + Math.random() * 4;
    dot.style.width = s + "px"; dot.style.height = s + "px";
    wrap.appendChild(dot);
  }
})();
function shakeGlobe() {
  const wrap = $("#globeWrap");
  wrap.classList.remove("shaken");
  void wrap.offsetWidth;
  wrap.classList.add("shaken");
  const r = wrap.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 16);
  [880, 1046.5, 1318.5].forEach((f, i) => chime(f, i * 0.08, 0.16));
  setTimeout(() => wrap.classList.remove("shaken"), 750);
}
$("#globeWrap").addEventListener("click", shakeGlobe);
$("#globeWrap").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shakeGlobe(); }
});

/* ---------- fairytale narrator ---------- */
function speakWish() {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const msg = curMsg || $("#message").textContent;
  const text = `Merry Christmas${curTo ? ", " + curTo : ""}. ${msg}` +
               `${curFrom ? " With love, " + curFrom + "." : ""}`;
  const utter = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  utter.voice = voices.find(v => /female|samantha|zira|aria|jenny/i.test(v.name)) ||
                voices.find(v => v.lang && v.lang.startsWith("en")) || null;
  utter.rate = 0.92;
  utter.pitch = 1.12;
  const btn = $("#voiceBtn");
  utter.onstart = () => {
    btn.classList.add("speaking");
    btn.textContent = "🔊 Reading your wish…";
    if (master) master.gain.setTargetAtTime(0.13, audioCtx.currentTime, 0.2);
  };
  const done = () => {
    btn.classList.remove("speaking");
    btn.textContent = "🔊 Hear your wish read aloud";
    if (master) master.gain.setTargetAtTime(0.5, audioCtx.currentTime, 0.3);
  };
  utter.onend = done;
  utter.onerror = done;
  speechSynthesis.speak(utter);
}
$("#voiceBtn").addEventListener("click", speakWish);
if ("speechSynthesis" in window) speechSynthesis.getVoices();

/* ---------- toast, fortunes, fireworks ---------- */
let toastTimer = null;
function showToast(text, ms = 4200) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
}
const FORTUNES = [
  "🔮 The moon says: someone is thinking of you right now, smiling.",
  "🔮 A door you thought was closed will open before the new year.",
  "🔮 Your laughter this Christmas will heal something you cannot see.",
  "🔮 Good news is travelling to you faster than Santa's sleigh.",
  "🔮 The next person who makes you laugh is part of your story.",
  "🔮 Plant one small dream this week. It will not stay small.",
  "🔮 Love, money and peace are all walking toward your house.",
  "🔮 You are somebody's favourite Christmas memory already."
];
$("#countdown").addEventListener("click", () => {
  showToast(FORTUNES[Math.floor(Math.random() * FORTUNES.length)]);
  chime(1318.5, 0, 0.16);
});
function fireworks() {
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      burst(innerWidth * (0.14 + Math.random() * 0.72),
            innerHeight * (0.1 + Math.random() * 0.34), 30);
      chime([784, 880, 1046.5, 1318.5, 1568][i % 5], 0, 0.18);
    }, i * 260);
  }
  flySleigh();
}

/* ---------- hidden magic hunt ---------- */
let magicFound = 0;
const MAGIC_NOTES = [659.25, 783.99, 880, 1046.5, 1318.5];
document.querySelectorAll(".hidden-magic").forEach((el) => {
  el.addEventListener("click", () => {
    if (el.classList.contains("found")) return;
    el.classList.add("found");
    magicFound++;
    const counter = $("#magicCounter");
    counter.hidden = false;
    counter.textContent = `✦ Magic found ${magicFound}/5`;
    const r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 20);
    chime(MAGIC_NOTES[magicFound - 1], 0, 0.24);
    if (magicFound === 5) {
      counter.textContent = "✦ All the Christmas magic found ✦";
      fireworks();
      showToast("✨ You found all 5 hidden sparkles. The fairytale grants you one wish…", 5200);
      setTimeout(() => openPanel("wish"), 1900);
    }
  });
});

/* ---------- magic wand trail ---------- */
let lastTrail = 0;
addEventListener("pointermove", (e) => {
  const now = performance.now();
  if (!document.body.classList.contains("opened") || now - lastTrail < 55) return;
  lastTrail = now;
  const s = document.createElement("span");
  s.className = "spark";
  s.textContent = "✦";
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  s.style.fontSize = (8 + Math.random() * 8) + "px";
  s.style.setProperty("--dx", (Math.random() * 36 - 18) + "px");
  s.style.setProperty("--dy", (Math.random() * 30 + 12) + "px");
  $("#burstLayer").appendChild(s);
  setTimeout(() => s.remove(), 950);
});

$("#inPhotoWho").value = photoWho;
$("#inPhotoWho").addEventListener("change", (e) => {
  photoWho = e.target.value;
  setGreeting(curTo, curFrom, curMsg);
});
