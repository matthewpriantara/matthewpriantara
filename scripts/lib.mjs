// Shared drawing kit for the profile SVGs. Colours and fonts come from the portfolio
// (portfolio/src/app/globals.css): maroon is the only accent, cream paper, warm near-black.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
export const W = 830 // GitHub's README column

export const THEMES = {
  dark: {
    bg: "#100608", card: "#1c0d10", fg: "#f5efe9", muted: "#b9acaa", faint: "#827373",
    primary: "#cf3f59", line: "rgba(255,255,255,0.13)", soft: "rgba(207,63,89,0.16)",
    paper: "#f3ede4", ink: "#150c0e", inkAccent: "#7b1528", ok: "#3fc483", doodle: "rgba(245,239,233,0.32)",
    shadow: "rgba(0,0,0,0.55)", heat: ["#24121a", "#5a1a2a", "#8a2238", "#b8304b", "#e0526b"],
  },
  light: {
    bg: "#f4f0ea", card: "#ffffff", fg: "#150c0e", muted: "#635a5b", faint: "#948a8a",
    primary: "#7b1528", line: "#e0d9d2", soft: "rgba(123,21,40,0.09)",
    paper: "#fffdf9", ink: "#150c0e", inkAccent: "#7b1528", ok: "#128a52", doodle: "rgba(21,12,14,0.28)",
    shadow: "rgba(40,8,14,0.22)", heat: ["#ebe4dc", "#e2b9c0", "#c9788a", "#a63a4d", "#7b1528"],
  },
}

// ---------- fonts ----------
const FONT_FILES = {
  "geist-400": ["Geist", 400], "geist-700": ["Geist", 700], "geist-900": ["Geist", 900],
  "geistmono-400": ["Geist Mono", 400], "geistmono-600": ["Geist Mono", 600],
  "caveat-600": ["Caveat", 600], "rubikdirt": ["Rubik Dirt", 400],
}
const metrics = JSON.parse(readFileSync(join(ROOT, "scripts/metrics.json"), "utf8"))
const b64 = {}
export function fontCss(keys) {
  return keys.map((k) => {
    b64[k] ??= readFileSync(join(ROOT, `assets/fonts/${k}.woff`)).toString("base64")
    const [family, weight] = FONT_FILES[k]
    return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff;base64,${b64[k]}) format("woff")}`
  }).join("")
}
export const FAMILY = {
  sans: `"Geist",system-ui,sans-serif`, mono: `"Geist Mono",ui-monospace,monospace`,
  hand: `"Caveat",cursive`, dirt: `"Rubik Dirt","Geist",sans-serif`,
}

/** Text width in px using the subset fonts' advance widths (no kerning). */
export function measure(text, font, size, tracking = 0) {
  const m = metrics[font]
  let w = 0
  for (const ch of text) w += (m.w[ch] ?? m.w[" "] ?? m.upm * 0.55)
  return (w / m.upm) * size + tracking * Math.max(0, [...text].length - 1)
}

/** Greedy word wrap to a max width. */
export function wrap(text, font, size, max) {
  const lines = []; let cur = ""
  for (const word of text.split(" ")) {
    const next = cur ? cur + " " + word : word
    if (cur && measure(next, font, size) > max) { lines.push(cur); cur = word } else cur = next
  }
  if (cur) lines.push(cur)
  return lines
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// ---------- shapes ----------
export function star(cx, cy, r, fill, extra = "") {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? r * 0.45 : r
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`)
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke-linejoin="round" ${extra}/>`
}
export function sparkle(cx, cy, r, stroke, extra = "") {
  const k = r * 0.22
  return `<path d="M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r}Z" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round" ${extra}/>`
}
export function spiral(cx, cy, stroke, extra = "") {
  return `<path d="M${cx} ${cy} m-1 1 q-3 -3 1 -5 q6 -2 7 4 q1 8 -8 9 q-10 0 -10 -10 q1 -11 13 -11" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" ${extra}/>`
}
export function bolt(x, y, s, fill, extra = "") {
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M14 0 L2 18 H10 L6 32 L20 12 H12 Z" fill="${fill}" ${extra}/>`
}
export function heart(x, y, s, fill) {
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M10 18 C-6 8 2 -4 10 4 C18 -4 26 8 10 18Z" fill="${fill}"/>`
}
/** Hand-drawn wavy line with a seed so it doesn't look machine-perfect. */
export function wavy(x1, x2, y, stroke, { amp = 1.6, step = 26, width = 1.4, seed = 1 } = {}) {
  let d = `M${x1} ${y}`; let i = 0
  for (let x = x1; x < x2; x += step) {
    const nx = Math.min(x + step, x2)
    const a = amp * (1 + 0.35 * Math.sin(seed * 7.3 + i * 1.7))
    d += ` Q${(x + nx) / 2} ${(y + (i % 2 ? a : -a)).toFixed(2)} ${nx} ${y}`; i++
  }
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/>`
}
export function dots(points, stroke) {
  return points.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="1"/>`).join("")
}
/** Cream paper tag like the hero stickers: bold line + handwritten line, with a small maroon star. */
export function paperTag(t, x, y, rot, title, note, { size = 13 } = {}) {
  const tw = measure(title, "geist-700", size) + 22
  const nw = measure(note, "caveat-600", size + 1)
  const w = Math.ceil(Math.max(tw, nw) + 26), h = Math.round(size * 3.3)
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="3" y="4" width="${w}" height="${h}" rx="2" fill="${t.shadow}"/>
    <rect width="${w}" height="${h}" rx="2" fill="${t.paper}" stroke="rgba(21,12,14,0.18)" stroke-width="0.8"/>
    ${star(13, size * 1.05 + 3, size * 0.38, t.inkAccent)}
    <text x="22" y="${size * 1.05 + 7}" font-family='${FAMILY.sans}' font-weight="700" font-size="${size}" fill="${t.ink}">${esc(title)}</text>
    <text x="12" y="${size * 2.45 + 5}" font-family='${FAMILY.hand}' font-weight="600" font-size="${size + 1}" fill="${t.inkAccent}">${esc(note)}</text>
  </g>`
}

export function svg(t, w, h, body, { fonts = [], css = "", bg = true, radius = 18, title = "" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${title ? ` aria-label="${esc(title)}"` : ""}>
${title ? `<title>${esc(title)}</title>` : ""}
<style>${fontCss(fonts)}${css}</style>
${bg ? `<rect width="${w}" height="${h}" rx="${radius}" fill="${t.bg}"/><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="${radius}" fill="none" stroke="${t.line}"/>` : ""}
${body}
</svg>`
}

export function write(rel, content) {
  const p = join(ROOT, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, content)
  return `${rel} ${(content.length / 1024).toFixed(1)}KB`
}
export const dataUri = (rel, mime) => `data:${mime};base64,${readFileSync(join(ROOT, rel)).toString("base64")}`

/** Animation helpers: everything stops for prefers-reduced-motion. */
export const MOTION = `
@keyframes twinkle{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.08)}}
.tw{transform-box:fill-box;transform-origin:center;animation:twinkle 3.2s ease-in-out infinite}
.tw2{transform-box:fill-box;transform-origin:center;animation:twinkle 4.1s ease-in-out .8s infinite}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`
