/* ===== Hiasan bunga (tambahan, tidak mengubah script.js) ===== */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const P = ["#f4c9cf", "#e9a3b0", "#f8e1c8"];            // warna kelopak
  const GOLD = "#b88b4a", LEAF = "#8fa77a", LEAF2 = "#6f8a5f";

  function flower(cx, cy, r, c, n) {
    n = n || 6;
    let s = `<g transform="translate(${cx} ${cy})">`;
    for (let i = 0; i < n; i++)
      s += `<ellipse cx="0" cy="${-r * 0.62}" rx="${r * 0.42}" ry="${r * 0.62}" fill="${c}" stroke="#fff" stroke-opacity=".55" stroke-width=".8" transform="rotate(${(360 / n) * i})"/>`;
    s += `<circle r="${r * 0.28}" fill="${GOLD}"/><circle r="${r * 0.14}" fill="#e4be7b"/></g>`;
    return s;
  }
  function leaf(x, y, rot, l, c) {
    return `<path d="M0 0 Q${l * 0.5} ${-l * 0.45} ${l} 0 Q${l * 0.5} ${l * 0.45} 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
  }
  // sudut: ranting melengkung + bunga + daun
  const corner =
    `<svg xmlns="${NS}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">` +
    `<path d="M0 8 C60 14 110 40 150 110 C165 138 172 165 174 200" fill="none" stroke="${LEAF2}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M8 0 C20 60 50 100 100 130" fill="none" stroke="${LEAF2}" stroke-width="2" stroke-linecap="round"/>` +
    leaf(40, 17, 18, 30, LEAF) + leaf(78, 28, 35, 28, LEAF2) + leaf(112, 62, 55, 30, LEAF) +
    leaf(140, 100, 75, 28, LEAF2) + leaf(162, 140, 88, 26, LEAF) +
    leaf(14, 40, 80, 24, LEAF) + leaf(34, 82, 62, 26, LEAF2) + leaf(66, 112, 40, 24, LEAF) +
    flower(24, 22, 24, P[1], 7) + flower(66, 40, 16, P[0], 6) + flower(104, 78, 20, P[2], 6) +
    flower(150, 120, 15, P[0], 6) + flower(172, 168, 17, P[1], 6) + flower(26, 78, 14, P[0], 5) +
    flower(62, 118, 13, P[1], 5) +
    `<circle cx="95" cy="48" r="3" fill="${GOLD}"/><circle cx="48" cy="62" r="2.5" fill="${GOLD}"/><circle cx="130" cy="88" r="2.5" fill="${GOLD}"/>` +
    `</svg>`;

  // pembatas bunga kecil (satu baris)
  const divider =
    `<svg class="bg-div" xmlns="${NS}" viewBox="0 0 260 44" aria-hidden="true" focusable="false">` +
    `<path d="M10 22 H105 M155 22 H250" stroke="${GOLD}" stroke-width="1.2" stroke-linecap="round"/>` +
    leaf(96, 22, 200, 22, LEAF) + leaf(164, 22, -20, 22, LEAF) +
    flower(130, 22, 17, P[1], 7) + flower(84, 22, 8, P[0], 5) + flower(176, 22, 8, P[0], 5) +
    `</svg>`;

  function add(host, pos) {
    const d = document.createElement("div");
    d.innerHTML = corner;
    const svg = d.firstChild;
    svg.setAttribute("class", "bg-corner " + pos);
    host.prepend(svg);
  }

  // sampul & hero: empat sudut
  ["#cover", "#top"].forEach(sel => {
    const h = document.querySelector(sel);
    if (h) ["tl", "tr", "bl", "br"].forEach(p => add(h, p));
  });
  // seksi lain: dua sudut atas, selang-seling
  document.querySelectorAll("main .sec:not(.hero)").forEach((s, i) => {
    add(s, "tl"); add(s, "tr");
    const w = s.querySelector(".wrap");
    if (w) { const d = document.createElement("div"); d.innerHTML = divider; w.prepend(d.firstChild); }
  });
  // footer
  const f = document.querySelector("footer");
  if (f) { add(f, "tl"); add(f, "tr"); }
})();
