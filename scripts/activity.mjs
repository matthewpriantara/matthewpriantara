// Draws assets/activity-{dark,light}.svg from public GitHub data. Runs daily in
// .github/workflows/activity.yml; locally: GITHUB_TOKEN=$(gh auth token) node scripts/activity.mjs
import { THEMES, W, FAMILY, measure, esc, star, sparkle, svg, write } from "./lib.mjs"

const LOGIN = "matthewpriantara"
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
const token = process.env.GITHUB_TOKEN
if (!token) throw new Error("GITHUB_TOKEN is required")

const query = `query($login:String!){user(login:$login){
  contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
  repositories(ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC,first:100){totalCount
    nodes{languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-activity" },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
})
const json = await res.json()
if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json))
const user = json.data.user
const cal = user.contributionsCollection.contributionCalendar
const days = cal.weeks.flatMap((w) => w.contributionDays)

// streaks (today may still be empty, so it doesn't break the current streak)
let longest = 0, run = 0
for (const d of days) { run = d.contributionCount ? run + 1 : 0; longest = Math.max(longest, run) }
let current = 0
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].contributionCount) current++
  else if (i === days.length - 1) continue
  else break
}

// languages by bytes; notebooks are left out because their JSON outputs swamp the count
const bytes = {}
for (const r of user.repositories.nodes) for (const e of r.languages.edges) {
  if (e.node.name === "Jupyter Notebook") continue
  bytes[e.node.name] = (bytes[e.node.name] ?? 0) + e.size
}
const total = Object.values(bytes).reduce((a, b) => a + b, 0)
let langs = Object.entries(bytes).sort((a, b) => b[1] - a[1])
const top = langs.slice(0, 6).map(([n, b]) => [n, b / total])
const rest = 1 - top.reduce((a, [, p]) => a + p, 0)
if (rest > 0.005) top.push(["Other", rest])

const nonzero = days.map((d) => d.contributionCount).filter(Boolean).sort((a, b) => a - b)
const q = (p) => nonzero[Math.min(nonzero.length - 1, Math.floor(p * nonzero.length))] ?? 1
const cuts = [q(0.25), q(0.5), q(0.75)]
const level = (c) => (c === 0 ? 0 : c <= cuts[0] ? 1 : c <= cuts[1] ? 2 : c <= cuts[2] ? 3 : 4)

function draw(t) {
  const H = 300, pad = 28
  const totalStr = cal.totalContributions.toLocaleString("en-US")
  const nW = measure(totalStr, "geist-900", 56, -2)
  const step = (W - pad * 2 - 30) / cal.weeks.length, cell = step - 3, gx = pad + 30, gy = 126
  // The ink run: a maroon star travels a hand-drawn wave across the year, leaving a pen line.
  // Each column pops as the star reaches it (delays come from the path's arc length, so the
  // pop lands exactly under the star); empty days the line crosses take a brief ink stain.
  const T = 11, TRAVEL = 7.5, kt = (TRAVEL / T).toFixed(4)
  const x0 = gx - 12, x1 = gx + cal.weeks.length * step + 4, mid = gy + 3 * step + cell / 2, amp = 2.4 * step
  const pts = [], arc = [0]
  for (let x = x0; x <= x1; x += 2) pts.push([x, mid + amp * Math.sin((x - x0) / (step * 8.5) * 2 * Math.PI) * (0.75 + 0.25 * Math.sin((x - x0) / 97))])
  for (let i = 1; i < pts.length; i++) arc.push(arc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const L = arc[arc.length - 1]
  const at = (x) => { const i = Math.max(0, Math.min(pts.length - 1, Math.round((x - x0) / 2))); return [arc[i] / L, pts[i][1]] }
  const route = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L")
  let grid = "", months = "", lastMonth = -1
  cal.weeks.forEach((w, wi) => {
    const cx = gx + wi * step + cell / 2
    const [frac, pathY] = at(cx)
    const delay = (frac * TRAVEL).toFixed(2)
    w.contributionDays.forEach((d) => {
      const dow = new Date(d.date + "T00:00:00Z").getUTCDay()
      const lv = level(d.contributionCount), cy = gy + dow * step
      const touched = lv === 0 && Math.abs(cy + cell / 2 - pathY) < step * 0.75
      const cls = lv ? "c" : touched ? "e" : ""
      grid += `<rect${cls ? ` class="${cls}" style="animation-delay:${delay}s"` : ""} x="${(gx + wi * step).toFixed(1)}" y="${cy.toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="2.4" fill="${t.heat[lv]}"><title>${d.date}: ${d.contributionCount}</title></rect>`
    })
    const m = new Date(w.contributionDays[0].date + "T00:00:00Z").getUTCMonth()
    if (m !== lastMonth && wi < cal.weeks.length - 2) {
      if (lastMonth !== -1 || w.contributionDays[0].date.slice(8) <= "07")
        months += `<text x="${(gx + wi * step).toFixed(1)}" y="${gy - 8}" font-family='${FAMILY.mono}' font-size="9" letter-spacing="1" fill="${t.faint}">${MONTHS[m]}</text>`
      lastMonth = m
    }
  })
  const dayLabels = [[1, "MON"], [3, "WED"], [5, "FRI"]].map(([d, l]) => `<text x="${pad}" y="${(gy + d * step + cell - 1).toFixed(1)}" font-family='${FAMILY.mono}' font-size="8.5" letter-spacing="1" fill="${t.faint}">${l}</text>`).join("")
  const shades = [t.primary, ...t.heat.slice(1).reverse(), t.muted, t.faint]
  let bx = pad, bar = "", legend = "", lx = pad
  const barW = W - pad * 2, by = gy + 7 * step + 26
  top.forEach(([n, p], i) => {
    const w = Math.max(2, p * barW)
    bar += `<rect x="${bx.toFixed(1)}" y="${by}" width="${w.toFixed(1)}" height="9" fill="${shades[i % shades.length]}"/>`
    bx += w
    const label = `${n} ${(p * 100).toFixed(p < 0.1 ? 1 : 0)}%`
    legend += `<rect x="${lx}" y="${by + 22}" width="8" height="8" rx="2" fill="${shades[i % shades.length]}"/><text x="${lx + 13}" y="${by + 30}" font-family='${FAMILY.mono}' font-size="10" fill="${t.muted}">${esc(label)}</text>`
    lx += measure(label, "geistmono-400", 10) + 30
  })
  const stat = (x, v, l) => `<text x="${x}" y="64" text-anchor="end" font-family='${FAMILY.sans}' font-weight="900" font-size="24" fill="${t.fg}">${v}</text><text x="${x}" y="82" text-anchor="end" font-family='${FAMILY.mono}' font-size="9.5" letter-spacing="1.4" fill="${t.muted}">${l}</text>`
  const body = `
  <text x="${pad - 2}" y="78" font-family='${FAMILY.sans}' font-weight="900" font-size="56" letter-spacing="-2" fill="${t.fg}">${totalStr}</text>
  <text x="${pad + nW + 12}" y="62" font-family='${FAMILY.hand}' font-weight="600" font-size="22" fill="${t.primary}">contributions</text>
  <text x="${pad + nW + 12}" y="82" font-family='${FAMILY.hand}' font-weight="600" font-size="20" fill="${t.muted}">in the last year</text>
  ${stat(W - pad, `${current}d`, "CURRENT STREAK")}
  ${stat(W - pad - 140, `${longest}d`, "LONGEST STREAK")}
  ${stat(W - pad - 280, user.repositories.totalCount, "PUBLIC REPOS")}
  ${months}${dayLabels}${grid}
  <g class="mover">
    <path d="${route}" fill="none" stroke="${t.primary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${L.toFixed(1)} ${L.toFixed(1)}" stroke-dashoffset="${L.toFixed(1)}" opacity="0.9">
      <animate attributeName="stroke-dashoffset" values="${L.toFixed(1)};0;0" keyTimes="0;${kt};1" dur="${T}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0.9;0;0" keyTimes="0;0.78;0.93;1" dur="${T}s" repeatCount="indefinite"/>
    </path>
    <g>
      <animateMotion path="${route}" keyPoints="0;1;1" keyTimes="0;${kt};1" calcMode="linear" dur="${T}s" repeatCount="indefinite"/>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite"/>
        ${star(0, 0, 8.5, t.primary, `stroke="${t.bg}" stroke-width="1.8"`)}
      </g>
      <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;${kt};${(TRAVEL / T + 0.04).toFixed(4)};1" dur="${T}s" repeatCount="indefinite"/>
    </g>
  </g>
  <clipPath id="bar"><rect x="${pad}" y="${by}" width="${barW}" height="9" rx="4.5"/></clipPath>
  <g clip-path="url(#bar)">${bar}</g>
  ${legend}
  <g>${sparkle(W - 18, 18, 6, t.doodle)}</g>`
  const css = `
.c{transform-box:fill-box;transform-origin:center;animation:pop ${T}s linear infinite}
.e{animation:ink ${T}s linear infinite}
@keyframes pop{0%{transform:scale(1)}1.6%{transform:scale(1.5)}6%,100%{transform:scale(1)}}
@keyframes ink{0%{fill:${t.heat[2]}}14%{fill:${t.heat[1]}}30%,100%{fill:${t.heat[0]}}}
@media (prefers-reduced-motion:reduce){.c,.e{animation:none}.mover{display:none}}`
  return svg(t, W, H, body, {
    fonts: ["geist-900", "geistmono-400", "caveat-600"], css,
    title: `${totalStr} GitHub contributions in the last year, ${current}-day current streak, ${longest}-day longest streak, ${user.repositories.totalCount} public repositories. Languages: ${top.map(([n, p]) => `${n} ${(p * 100).toFixed(0)}%`).join(", ")}.`,
  })
}

for (const [mode, t] of Object.entries(THEMES)) console.log(write(`assets/activity-${mode}.svg`, draw(t)))
