// Builds every static SVG in assets/ in a dark and a light version.
// Run: node scripts/build.mjs   (the daily activity card lives in scripts/activity.mjs)
import {
  THEMES, W, FAMILY, MOTION, measure, wrap, esc, star, sparkle, spiral, bolt, heart, wavy, dots,
  paperTag, svg, write, dataUri,
} from "./lib.mjs"
import { projects, stack, awards, journey, contact } from "./data.mjs"

const out = []
const mono = (t, x, y, text, { size = 10.5, fill = t.muted, ls = 1.8, weight = 400, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" font-family='${FAMILY.mono}' font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" fill="${fill}" text-anchor="${anchor}">${esc(text)}</text>`

// ---------------------------------------------------------------- hero
function hero(t) {
  const H = 430, L = 36, colW = 430
  const dirtSize = Math.min(86, colW / (measure("MATTHEW", "rubikdirt", 1)))
  const priSize = Math.min(70, (colW - 6) / measure("PRIANTARA", "geist-900", 1, 0))
  const portrait = dataUri("assets/img/portrait.webp", "image/webp")
  const cx = 660, cy = 228, r = 116, iw = 240, ih = Math.round(iw * 1100 / 1007)
  const intro = wrap("Software Engineering Technology student at Universitas Gadjah Mada. I build full-stack web products, design them first, and build AI into them: vision, OCR and LLM features.", "geistmono-400", 12.5, colW)
  const words = ["full-stack code.", "UI/UX design.", "AI products."]
  const into = "currently into "
  const intoW = measure(into, "caveat-600", 27)
  const tagsSpec = [
    [500, 104, -4, "1st · Hology 8.0", "national ui/ux"],
    [null, 206, 3, "1st · ICOM 2026", "web programming"],
    [488, 300, -3, "GEMASTIK 2026", "finalist"],
    [null, 352, 2.5, "GDGoC UGM", "hipster"],
  ]
  const tags = tagsSpec.map(([x, y, rot, a, b]) => {
    const w = Math.max(measure(a, "geist-700", 13) + 22, measure(b, "caveat-600", 14)) + 26
    return paperTag(t, x ?? Math.round(W - 20 - w), y, rot, a, b)
  }).join("")
  const css = `${MOTION}
.w{opacity:0;animation:rot 9s infinite}.w1{opacity:1;animation-delay:0s}.w2{animation-delay:3s}.w3{animation-delay:6s}
@keyframes rot{0%{opacity:0;transform:translateY(10px)}4%,30%{opacity:1;transform:none}34%,100%{opacity:0;transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){.w1{opacity:1}}`
  const body = `
  <g fill="none">
    <g class="tw">${star(52, 40, 7, "none", `stroke="${t.doodle}" stroke-width="1.2"`)}</g>
    <g class="tw2">${sparkle(476, 34, 7, t.doodle)}</g>
    ${spiral(802, 404, t.doodle)}
  </g>
  ${star(L + 6, 70, 6, t.primary)}
  ${mono(t, L + 20, 74, "CHAPTER .01 --- INTRO", { size: 11, ls: 2.4, fill: t.muted })}
  <text x="${L - 2}" y="${100 + dirtSize * 0.72}" font-family='${FAMILY.dirt}' font-size="${dirtSize}" fill="${t.fg}">MATTHEW</text>
  <text x="${L}" y="${110 + dirtSize * 0.72 + priSize * 0.76}" font-family='${FAMILY.sans}' font-weight="900" font-size="${priSize}" fill="none" stroke="${t.fg}" stroke-width="1.7" stroke-linejoin="round">PRIANTARA</text>
  ${wavy(L, L + colW + 10, 229, t.muted, { amp: 1.4, seed: 3 })}
  ${dots([[L + 70, 239, 2.2], [L + 82, 242, 1.4], [L + 290, 240, 2.6]], t.muted)}
  ${intro.map((ln, i) => `<text x="${L}" y="${266 + i * 20}" font-family='${FAMILY.mono}' font-size="12.5" fill="${t.fg}" fill-opacity="0.86">${esc(ln)}</text>`).join("")}
  <text x="${L}" y="${268 + intro.length * 20 + 26}" font-family='${FAMILY.hand}' font-weight="600" font-size="27" fill="${t.fg}">${into}</text>
  ${words.map((w, i) => `<text class="w w${i + 1}" x="${L + intoW}" y="${268 + intro.length * 20 + 26}" font-family='${FAMILY.hand}' font-weight="600" font-size="27" fill="${t.primary}">${esc(w)}</text>`).join("")}
  <circle cx="${L + 4}" cy="${H - 34}" r="3.5" fill="${t.ok}"><animate attributeName="opacity" values="1;.35;1" dur="2s" repeatCount="indefinite"/></circle>
  ${mono(t, L + 16, H - 30, "OPEN TO INTERNSHIPS", { size: 10.5, ls: 2, fill: t.fg })}
  ${mono(t, L + 178, H - 30, "·  YOGYAKARTA, ID  ·  2026", { size: 10.5, ls: 2, fill: t.muted })}

  <defs><clipPath id="pc"><circle cx="${cx}" cy="${cy}" r="${r}"/><rect x="${cx - r}" y="40" width="${2 * r}" height="${cy - 40}"/></clipPath></defs>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.primary}" fill-opacity="${t === THEMES.dark ? 0.92 : 0.88}"/>
  <ellipse cx="${cx + 2}" cy="${cy + 4}" rx="${r + 16}" ry="${r + 11}" transform="rotate(-10 ${cx} ${cy})" fill="none" stroke="${t.muted}" stroke-opacity="0.75" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="560 70 140 900"/>
  <image href="${portrait}" x="${cx - iw / 2}" y="${cy + r - ih + 2}" width="${iw}" height="${ih}" clip-path="url(#pc)"/>
  ${heart(cx - r - 24, cy - 4, 1.05, t.fg)}
  <text x="586" y="64" transform="rotate(-6 586 64)" font-family='${FAMILY.hand}' font-weight="600" font-size="21" fill="${t.fg}">that's me!</text>
  <path d="M664 46 q8 10 -2 26 m-6 -7 l6 8 l7 -6" fill="none" stroke="${t.primary}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  ${bolt(770, 52, 1.05, t.primary)}
  ${tags}`
  return svg(t, W, H, body, {
    fonts: ["rubikdirt", "geist-700", "geist-900", "geistmono-400", "caveat-600"], css,
    title: "Matthew Priantara. Software Engineering Technology student at Universitas Gadjah Mada who builds full-stack web products with AI in them.",
  })
}

// ---------------------------------------------------------------- chapter headers
function chapter(t, n, label, title, note) {
  const H = 96
  const tw = measure(title, "geist-900", 32)
  const body = `
  ${star(10, 22, 6, t.primary)}
  ${mono(t, 24, 26, `CHAPTER .${String(n).padStart(2, "0")} --- ${label.toUpperCase()}`, { size: 11, ls: 2.4 })}
  <text x="2" y="68" font-family='${FAMILY.sans}' font-weight="900" font-size="32" letter-spacing="-1" fill="${t.fg}">${esc(title)}</text>
  ${note ? `<text x="${tw + 22}" y="62" transform="rotate(-4 ${tw + 22} 62)" font-family='${FAMILY.hand}' font-weight="600" font-size="22" fill="${t.primary}">${esc(note)}</text>` : ""}
  ${wavy(2, W - 2, 86, t.faint, { amp: 1.1, step: 30, width: 1.1, seed: n })}`
  return svg(t, W, H, body, { fonts: ["geist-900", "geistmono-400", "caveat-600"], bg: false, title: `${title}${note ? `: ${note}` : ""}` })
}

// ---------------------------------------------------------------- MacBook mockup
// A 16:10 screenshot set exactly inside the display, so the screen has no gaps and the
// whole laptop, base included, fits the preview area.
function macbook(screen, w, h) {
  const sh = 168, sw = sh * 1.6, bez = 6, top = 7
  const lw = sw + bez * 2, lh = sh + bez + top
  const x0 = (w - lw) / 2, y0 = 14
  const by = y0 + lh, bw = lw * 1.13, bx = (w - bw) / 2, bh = 8
  const pill = (x, y, rot, label, bg, fg, dot) => {
    const pw = measure(label, "geistmono-600", 8.5, 1.2) + 24
    return `<g transform="rotate(${rot} ${x + pw / 2} ${y + 9})"><rect x="${x}" y="${y}" width="${pw}" height="18" rx="9" fill="${bg}" stroke="${fg}" stroke-opacity="0.25"/><circle cx="${x + 9}" cy="${y + 9}" r="2.6" fill="${dot}"/><text x="${x + 15}" y="${y + 12.2}" font-family='${FAMILY.mono}' font-weight="600" font-size="8.5" letter-spacing="1.2" fill="${fg}">${label}</text></g>`
  }
  return `
  <defs>
    <radialGradient id="g1" cx="0.15" cy="0.1" r="0.7"><stop offset="0" stop-color="#e3eedf"/><stop offset="1" stop-color="#e3eedf" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0.85" cy="0.95" r="0.6"><stop offset="0" stop-color="#f6dcd4"/><stop offset="1" stop-color="#f6dcd4" stop-opacity="0"/></radialGradient>
    <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4e4e8"/><stop offset="0.55" stop-color="#c9c9cf"/><stop offset="1" stop-color="#9c9ca3"/></linearGradient>
    <filter id="blur" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
    <clipPath id="scr"><rect x="${x0 + bez}" y="${y0 + top}" width="${sw}" height="${sh}" rx="1.5"/></clipPath>
  </defs>
  <rect width="${w}" height="${h}" fill="#f5f1ea"/>
  <rect width="${w}" height="${h}" fill="url(#g1)"/><rect width="${w}" height="${h}" fill="url(#g2)"/>
  <ellipse cx="${w / 2}" cy="${by + bh + 3}" rx="${bw / 2 - 6}" ry="5" fill="#3a2a26" opacity="0.28" filter="url(#blur)"/>
  <rect x="${x0}" y="${y0}" width="${lw}" height="${lh + 2}" rx="9" fill="#1b1b1d"/>
  <rect x="${x0 + 0.6}" y="${y0 + 0.6}" width="${lw - 1.2}" height="${lh + 0.8}" rx="8.5" fill="none" stroke="#4a4a4f" stroke-width="0.8"/>
  <circle cx="${w / 2}" cy="${y0 + top / 2}" r="1.1" fill="#3c3c40"/>
  <image href="${screen}" x="${x0 + bez}" y="${y0 + top}" width="${sw}" height="${sh}" preserveAspectRatio="xMidYMid slice" clip-path="url(#scr)"/>
  <path d="M${bx} ${by} H${bx + bw} V${by + bh - 3} Q${bx + bw} ${by + bh} ${bx + bw - 10} ${by + bh} H${bx + 10} Q${bx} ${by + bh} ${bx} ${by + bh - 3} Z" fill="url(#base)"/>
  <rect x="${bx}" y="${by}" width="${bw}" height="1.2" fill="#f4f4f6"/>
  <path d="M${w / 2 - 26} ${by} H${w / 2 + 26} V${by + 2} Q${w / 2 + 26} ${by + 3.4} ${w / 2 + 23} ${by + 3.4} H${w / 2 - 23} Q${w / 2 - 26} ${by + 3.4} ${w / 2 - 26} ${by + 2} Z" fill="#a4a4ab"/>
  ${pill(16, 52, -6, "AMAN", "#e8f2ea", "#2f6f45", "#3f9a5e")}
  ${pill(10, 150, 4, "WASPADA", "#f8eed6", "#7d5a00", "#c99a1e")}
  ${pill(w - 86, 98, 5, "BAHAYA", "#fbe4e7", "#9e2f42", "#d2506a")}`
}

// ---------------------------------------------------------------- project card
function card(t, p) {
  const CW = 405, IH = 226, pad = 18
  const sum = wrap(p.summary, "geistmono-400", 10.8, CW - pad * 2)
  const yName = IH + 30
  const nameW = measure(p.name, "geist-700", 18)
  const ySum = yName + 22
  const yStack = ySum + sum.length * 16 + 10
  const H = yStack + 30
  const preview = p.screen
    ? macbook(dataUri(`assets/img/${p.screen}`, "image/jpeg"), CW, IH)
    : `<image href="${dataUri(`assets/img/${p.image}`, "image/jpeg")}" width="${CW}" height="${IH}" preserveAspectRatio="xMidYMid slice"/>`
  const body = `
  <defs><clipPath id="c"><path d="M0 16 Q0 0 16 0 H${CW - 16} Q${CW} 0 ${CW} 16 V${IH} H0Z"/></clipPath></defs>
  <rect width="${CW}" height="${H}" rx="16" fill="${t.card}"/>
  <g clip-path="url(#c)">${preview}</g>
  <line x1="0" y1="${IH}" x2="${CW}" y2="${IH}" stroke="${t.line}"/>
  <rect x="0.5" y="0.5" width="${CW - 1}" height="${H - 1}" rx="16" fill="none" stroke="${t.line}"/>
  <text x="${pad}" y="${yName}" font-family='${FAMILY.sans}' font-weight="700" font-size="18" fill="${t.fg}">${esc(p.name)}</text>
  <text x="${pad + nameW + 10}" y="${yName}" font-family='${FAMILY.hand}' font-weight="600" font-size="18" fill="${t.primary}">${esc(p.note)}</text>
  ${sum.map((l, i) => `<text x="${pad}" y="${ySum + i * 16}" font-family='${FAMILY.mono}' font-size="10.8" fill="${t.fg}" fill-opacity="0.8">${esc(l)}</text>`).join("")}
  ${mono(t, pad, yStack, p.stack.join(" · "), { size: 9.6, ls: 0.4, fill: t.faint })}
  <circle cx="${pad + 3}" cy="${yStack + 15}" r="3" fill="${t.ok}"/>
  ${mono(t, pad + 12, yStack + 19, p.url, { size: 10, ls: 0.6, fill: t.fg, weight: 600 })}
  ${p.part ? mono(t, CW - pad, yStack + 19, p.part, { size: 9.6, ls: 0.6, fill: t.muted, anchor: "end" }) : ""}`
  return svg(t, CW, H, body, { fonts: ["geist-700", "geistmono-400", "geistmono-600", "caveat-600"], bg: false, title: `${p.name}: ${p.summary}` })
}

// ---------------------------------------------------------------- stack stickers
function stackSheet(t) {
  const pad = 28, labelW = 128, pillH = 27, gapX = 8, gapY = 10, size = 12.5
  let y = 30, body = ""
  stack.forEach(([label, items], gi) => {
    let x = pad + labelW
    body += mono(t, pad, y + 18, label.toUpperCase(), { size: 10, ls: 2, fill: t.muted })
    items.forEach((it, i) => {
      const w = Math.ceil(measure(it, "geist-400", size) + 24)
      if (x + w > W - pad) { x = pad + labelW; y += pillH + gapY }
      const rot = ((gi * 7 + i * 3) % 5 - 2) * 0.55
      body += `<g transform="rotate(${rot.toFixed(2)} ${x + w / 2} ${y + pillH / 2})"><rect x="${x}" y="${y}" width="${w}" height="${pillH}" rx="${pillH / 2}" fill="${t.card}" stroke="${t.line}"/><text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-family='${FAMILY.sans}' font-size="${size}" fill="${t.fg}">${esc(it)}</text></g>`
      x += w + gapX
    })
    y += pillH + gapY + 6
    if (gi < stack.length - 1) body += `<line x1="${pad}" y1="${y - 8}" x2="${W - pad}" y2="${y - 8}" stroke="${t.line}" stroke-dasharray="2 5"/>`
  })
  const H = y + 16
  body = `<g class="tw">${sparkle(W - 22, 20, 6, t.doodle)}</g>` + body
  return svg(t, W, H, body, { fonts: ["geist-400", "geistmono-400"], css: MOTION, title: "Tech stack: " + stack.map(([l, i]) => `${l}: ${i.join(", ")}`).join(". ") })
}

// ---------------------------------------------------------------- award tags
function awardBoard(t) {
  const H = 262, cw = 246, ch = 196, gap = (W - 56 - cw * 3) / 2
  const rots = [-2.2, 1.6, -1.1]
  const tags = awards.map((a, i) => {
    const x = 28 + i * (cw + gap), y = 34
    const title = wrap(a.title, "geist-700", 14.5, cw - 40)
    const meta = wrap(a.meta, "geistmono-400", 9.8, cw - 40)
    return `<g transform="rotate(${rots[i]} ${x + cw / 2} ${y + ch / 2})">
      <rect x="${x + 4}" y="${y + 6}" width="${cw}" height="${ch}" rx="3" fill="${t.shadow}"/>
      <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="3" fill="${t.paper}" stroke="rgba(21,12,14,0.16)"/>
      <rect x="${x + cw / 2 - 34}" y="${y - 10}" width="68" height="20" fill="${t.primary}" fill-opacity="0.55" transform="rotate(-3 ${x + cw / 2} ${y})"/>
      ${star(x + 26, y + 40, 9, t.inkAccent)}
      <text x="${x + 42}" y="${y + 50}" font-family='${FAMILY.sans}' font-weight="900" font-size="30" letter-spacing="-1" fill="${t.inkAccent}">${esc(a.rank)}</text>
      ${title.map((l, j) => `<text x="${x + 20}" y="${y + 80 + j * 18}" font-family='${FAMILY.sans}' font-weight="700" font-size="14.5" fill="${t.ink}">${esc(l)}</text>`).join("")}
      ${meta.map((l, j) => `<text x="${x + 20}" y="${y + 86 + title.length * 18 + j * 14}" font-family='${FAMILY.mono}' font-size="9.8" fill="${t.ink}" fill-opacity="0.66">${esc(l)}</text>`).join("")}
      <text x="${x + 20}" y="${y + ch - 16}" font-family='${FAMILY.hand}' font-weight="600" font-size="19" fill="${t.inkAccent}">${esc(a.note)}</text>
    </g>`
  }).join("")
  const body = `<g class="tw">${star(16, 16, 5, "none", `stroke="${t.doodle}" stroke-width="1.1"`)}</g><g class="tw2">${sparkle(W - 18, H - 18, 6, t.doodle)}</g>${tags}`
  return svg(t, W, H, body, { fonts: ["geist-700", "geist-900", "geistmono-400", "caveat-600"], css: MOTION, title: "Achievements: " + awards.map((a) => `${a.rank} ${a.title}`).join("; ") })
}

// ---------------------------------------------------------------- journey
function journeyMap(t) {
  const pad = 28, colW = (W - pad * 2) / 3, lineY = 70
  let maxY = 0, body = wavy(pad, W - pad, lineY, t.muted, { amp: 2, step: 34, width: 1.6, seed: 5 })
  journey.forEach((col, i) => {
    const x = pad + i * colW
    body += `<circle cx="${x + 8}" cy="${lineY}" r="6" fill="${t.bg}" stroke="${t.primary}" stroke-width="2"/>`
    body += `<text x="${x}" y="48" font-family='${FAMILY.sans}' font-weight="900" font-size="34" letter-spacing="-1.2" fill="${t.fg}">${col.year}</text>`
    const yw = measure(col.year, "geist-900", 34, -1.2)
    body += `<text x="${x + yw + 10}" y="44" transform="rotate(-5 ${x + yw + 10} 44)" font-family='${FAMILY.hand}' font-weight="600" font-size="19" fill="${t.primary}">${esc(col.note)}</text>`
    let y = lineY + 34
    col.items.forEach((it) => {
      const role = wrap(it.role, "geist-700", 12.5, colW - 30)
      const org = wrap(it.org, "geistmono-400", 9.8, colW - 30)
      body += role.map((l, j) => `<text x="${x}" y="${y + j * 16}" font-family='${FAMILY.sans}' font-weight="700" font-size="12.5" fill="${t.fg}">${esc(l)}</text>`).join("")
      y += role.length * 16
      body += org.map((l, j) => `<text x="${x}" y="${y + j * 13}" font-family='${FAMILY.mono}' font-size="9.8" fill="${t.muted}">${esc(l)}</text>`).join("")
      y += org.length * 13
      if (it.now) { body += `<circle cx="${x + 3}" cy="${y + 1}" r="3" fill="${t.ok}"/>` + mono(t, x + 11, y + 5, "NOW", { size: 9, ls: 1.6, fill: t.ok, weight: 600 }); y += 14 }
      y += 16
    })
    maxY = Math.max(maxY, y)
  })
  const H = maxY + 8
  return svg(t, W, H, body, { fonts: ["geist-700", "geist-900", "geistmono-400", "geistmono-600", "caveat-600"], title: "Journey: " + journey.map((c) => `${c.year}: ${c.items.map((i) => `${i.role}, ${i.org}`).join("; ")}`).join(". ") })
}

// ---------------------------------------------------------------- contact + buttons
function contactCard(t) {
  const H = 196
  const body = `
  ${star(36, 42, 6, t.primary)}
  ${mono(t, 50, 46, "CHAPTER .07 --- CONTACT", { size: 11, ls: 2.4 })}
  <text x="34" y="96" font-family='${FAMILY.hand}' font-weight="600" font-size="38" fill="${t.fg}">${esc(contact.line1)}</text>
  <text x="34" y="134" font-family='${FAMILY.hand}' font-weight="600" font-size="38" fill="${t.fg}">${esc(contact.line2.split("|")[0])}<tspan fill="${t.primary}">${esc(contact.line2.split("|")[1])}</tspan></text>
  ${mono(t, 36, 168, contact.meta, { size: 10.5, ls: 1.6, fill: t.muted })}
  <path d="M520 160 C 600 60, 650 190, 712 112 S 780 62, 800 90" fill="none" stroke="${t.primary}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="680" cy="138" r="17" fill="none" stroke="${t.primary}" stroke-width="2"/>
  <g class="tw">${star(520, 160, 8, "none", `stroke="${t.fg}" stroke-width="1.3"`)}</g>
  <g class="tw2">${sparkle(735, 58, 8, t.fg)}</g>
  ${star(790, 150, 5, t.fg)}`
  return svg(t, W, H, body, { fonts: ["geistmono-400", "caveat-600"], css: MOTION, title: `${contact.line1} ${contact.line2.replace("|", "")}` })
}
function button(t, label) {
  const w = Math.ceil(measure(label, "geistmono-600", 12, 1.6) + 40), H = 42
  const body = `<rect x="1" y="1" width="${w - 2}" height="${H - 2}" rx="${H / 2}" fill="${t.card}" stroke="${t.line}" stroke-width="1.2"/>
  ${mono(t, w / 2, 26, label, { size: 12, ls: 1.6, fill: t.fg, weight: 600, anchor: "middle" })}`
  return svg(t, w, H, body, { fonts: ["geistmono-600"], bg: false, title: label })
}

// ---------------------------------------------------------------- write
const chapters = [
  [2, "projects", "Things I've built", "tap a card"],
  [3, "stack", "What I build with", "the tools behind those"],
  [4, "achievements", "Wins so far", "all team efforts"],
  [5, "journey", "Where I've been", "green = still there"],
  [6, "activity", "On GitHub lately", "redrawn every day"],
]
for (const [mode, t] of Object.entries(THEMES)) {
  out.push(write(`assets/hero-${mode}.svg`, hero(t)))
  for (const [n, label, title, note] of chapters) out.push(write(`assets/ch-${label}-${mode}.svg`, chapter(t, n, label, title, note)))
  for (const p of projects) out.push(write(`assets/cards/${p.slug}-${mode}.svg`, card(t, p)))
  out.push(write(`assets/stack-${mode}.svg`, stackSheet(t)))
  out.push(write(`assets/awards-${mode}.svg`, awardBoard(t)))
  out.push(write(`assets/journey-${mode}.svg`, journeyMap(t)))
  out.push(write(`assets/contact-${mode}.svg`, contactCard(t)))
  for (const [slug, label] of contact.buttons) out.push(write(`assets/btn-${slug}-${mode}.svg`, button(t, label)))
}
console.log(out.join("\n"))
