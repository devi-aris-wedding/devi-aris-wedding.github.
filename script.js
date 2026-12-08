/* ===== DATA: ubah di sini ===== */
const CFG = {
  couple: "Agha & Aneta",
  events: [
    { t:"Akad Nikah", i:"💍", at:"2027-02-20T08:00:00+07:00", venue:"Kediaman Mempelai Pria", addr:"Jl. Mataram II",
      map:"https://maps.google.com/?q=Jl.+Mataram+II" },
    { t:"Resepsi Pernikahan", i:"🥂", at:"2027-02-20T11:00:00+07:00", venue:"Batavia Hotel Pematangsiantar",
      addr:"Jl. Gereja No. 101, Martimbang, Kec. Siantar Selatan, Kota Pematangsiantar, Sumatera Utara 21117",
      map:"https://maps.google.com/?q=Batavia+Hotel+Jl.+Gereja+No.101+Pematangsiantar" }
  ],
  story: [
    ["Awal Pertemuan","Kami berkenalan karena satu sekolah waktu SD, lalu berpisah karena Aneta pindah rumah. Beberapa tahun kemudian kami dipertemukan kembali lewat media sosial, saling menanyakan kabar."],
    ["Hari Lamaran","Kami memutuskan melanjutkan ke lamaran karena merasa cocok dan sudah sama-sama siap dalam segala hal untuk melangkah ke jenjang yang lebih serius."],
    ["Akad Cinta","Kami berharap rumah tangga kami sakinah, mawaddah, warahmah, dan till Jannah, sehidup sesurga."]
  ],
  gifts: [
    { bank:"BANK A", name:"Agha", no:"1234567890" },
    { bank:"BANK B", name:"Aneta", no:"0987654321" }
  ],
  photos: ["foto/foto-1.jpg","foto/foto-2.jpg","foto/foto-3.jpg","foto/foto-4.jpg","foto/foto-5.jpg","foto/foto-6.jpg","foto/foto-7.jpg","foto/foto-8.jpg"]
};

/* ===== Helper ===== */
const $ = s => document.querySelector(s);
const TZ = "Asia/Jakarta";
const fd = d => new Date(d).toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric", timeZone:TZ });
const ft = d => new Date(d).toLocaleTimeString("id-ID", { hour:"2-digit", minute:"2-digit", timeZone:TZ }).replace(":", ".");
function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

/* ===== Isi otomatis dari CFG ===== */
document.querySelectorAll("[data-couple]").forEach(e => e.textContent = CFG.couple);
const first = CFG.events[0];
$("#coverDate").textContent = fd(first.at);
$("#heroDate").textContent = fd(first.at);

// Nama tamu dari ?to=nama
const guest = new URLSearchParams(location.search).get("to");
if (guest) $("#guest").textContent = guest.slice(0, 60);

CFG.events.forEach(e => {
  const c = el("article", "card");
  c.append(el("div", "ic", e.i), el("h3", "", e.t),
    el("p", "", fd(e.at)), el("p", "", ft(e.at) + " WIB - Selesai"),
    el("p", "v", e.venue), el("p", "", e.addr));
  const a = el("a", "btn sm", "Petunjuk Lokasi");
  a.href = e.map; a.target = "_blank"; a.rel = "noopener noreferrer";
  c.append(a); $("#events").append(c);
});

CFG.story.forEach(([h, p]) => { const s = el("div", "st"); s.append(el("h3", "", h), el("p", "", p)); $("#story").append(s); });

/* ===== Hitung mundur ===== */
const pad = n => String(n).padStart(2, "0");
function tick() {
  let ms = Math.max(0, new Date(first.at) - Date.now());
  $("#d").textContent = pad(Math.floor(ms / 864e5));
  $("#h").textContent = pad(Math.floor(ms / 36e5) % 24);
  $("#m").textContent = pad(Math.floor(ms / 6e4) % 60);
  $("#s").textContent = pad(Math.floor(ms / 1e3) % 60);
}
tick(); setInterval(tick, 1000);

/* ===== Galeri + lightbox ===== */
let cur = 0;
CFG.photos.forEach((src, i) => {
  const b = el("button"); b.setAttribute("aria-label", "Buka foto " + (i + 1));
  const im = el("img"); im.src = src; im.alt = "Foto pernikahan " + (i + 1); im.loading = "lazy";
  b.append(im); b.onclick = () => openLb(i); $("#gal").append(b);
});
function openLb(i) {
  cur = (i + CFG.photos.length) % CFG.photos.length;
  $("#lbImg").src = CFG.photos[cur]; $("#lbImg").alt = "Foto pernikahan " + (cur + 1);
  $("#lb").classList.add("on");
}
$("#lbX").onclick = () => $("#lb").classList.remove("on");
$("#lbP").onclick = () => openLb(cur - 1);
$("#lbN").onclick = () => openLb(cur + 1);
$("#lb").addEventListener("click", e => { if (e.target.id === "lb") $("#lb").classList.remove("on"); });
document.addEventListener("keydown", e => {
  if (!$("#lb").classList.contains("on")) return;
  if (e.key === "Escape") $("#lb").classList.remove("on");
  if (e.key === "ArrowLeft") openLb(cur - 1);
  if (e.key === "ArrowRight") openLb(cur + 1);
});

/* ===== Salin nomor rekening ===== */
CFG.gifts.forEach(g => {
  const c = el("article", "card"); c.style.marginTop = "0";
  const b = el("button", "btn sm", "Salin");
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(g.no); }
    catch (_) { const t = el("textarea"); t.value = g.no; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (_) {} t.remove(); }
    b.textContent = "Tersalin ✓"; setTimeout(() => b.textContent = "Salin", 1800);
  };
  c.append(el("p", "bk", g.bank), el("p", "", g.name), el("p", "no", g.no), b);
  $("#gifts").append(c);
});

/* ===== RSVP & ucapan (localStorage, per perangkat) ===== */
const KEY = "undangan_ucapan_v2";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return []; } };
const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (_) {} };
function render() {
  const list = load(), wl = $("#wl");
  $("#nH").textContent = list.filter(x => x.status === "Hadir").length;
  $("#nT").textContent = list.filter(x => x.status === "Tidak Hadir").length;
  $("#nR").textContent = list.filter(x => x.status === "Masih Ragu").length;
  wl.replaceChildren();
  if (!list.length) { wl.append(el("p", "empty", "Belum ada ucapan. Jadilah yang pertama mengirim doa.")); return; }
  list.forEach(x => {
    const w = el("article", "w"), t = el("div", "t");
    t.append(el("strong", "", x.nama), el("span", "b", x.status));
    w.append(t, el("p", "", "“" + x.pesan + "”"), el("small", "", x.waktu));
    wl.append(w);
  });
}
if (guest) $("#nama").value = guest.slice(0, 60);
$("#rsvp").addEventListener("submit", e => {
  e.preventDefault();
  const nama = $("#nama").value.trim(), pesan = $("#pesan").value.trim();
  if (nama.length < 2 || pesan.length < 2) { $("#err").textContent = "Isi nama dan pesan, minimal 2 karakter."; return; }
  $("#err").textContent = "";
  const d = load();
  d.unshift({ nama, status: $("#stat").value, pesan, waktu: new Date().toLocaleString("id-ID", { day:"2-digit", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" }) });
  save(d); render(); $("#pesan").value = "";
});
render();

/* ===== Buka undangan, kelopak, musik ===== */
function petals() {
  const box = $("#petals");
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("i");
    p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 12}s;transform:scale(${0.6 + Math.random() * 0.8})`;
    box.append(p);
  }
}
const bgm = $("#bgm");
let on = false;
function music(play) {
  if (play) {
    bgm.volume = 0.7;
    bgm.play().then(() => { on = true; $("#mus").classList.add("on"); }).catch(() => { on = false; });
  } else {
    bgm.pause(); on = false; $("#mus").classList.remove("on");
  }
}
$("#mus").onclick = () => music(!on);
$("#up").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
$("#openBtn").onclick = () => {
  $("#cover").classList.add("gone"); document.body.classList.remove("locked");
  window.scrollTo(0, 0); petals(); music(true);
};
