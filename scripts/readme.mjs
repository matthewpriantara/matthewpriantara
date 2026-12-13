// Writes README.md from data.mjs so cards, links and alt text stay in sync.
import { writeFileSync } from "node:fs"
import { join } from "node:path"
import { ROOT } from "./lib.mjs"
import { projects, contact } from "./data.mjs"

const pic = (base, alt, attrs = 'width="100%"') => `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/${base}-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/${base}-light.svg">
  <img alt="${alt.replace(/"/g, "&quot;")}" src="assets/${base}-dark.svg" ${attrs}>
</picture>`

const rows = []
for (let i = 0; i < projects.length; i += 2) {
  rows.push("  <tr>\n" + projects.slice(i, i + 2).map((p) =>
    `    <td width="50%"><a href="${p.href}">\n${pic(`cards/${p.slug}`, `${p.name}: ${p.summary}`)}\n</a></td>`).join("\n") + "\n  </tr>")
}
const links = { site: "https://matthewpriantara.web.id", linkedin: "https://www.linkedin.com/in/matthew-priantara-13402237a/", email: "mailto:matthewpriantara99@gmail.com" }

const md = `${pic("hero", "Matthew Priantara, Software Engineering Technology student at Universitas Gadjah Mada. Currently into full-stack code, UI/UX design and AI products. Open to internships, Yogyakarta.")}

I'm Matthew. I study Software Engineering Technology at Universitas Gadjah Mada in Yogyakarta and build web products end to end: the interface, the API, the database, and an AI model when it does real work, like reading a job poster with OCR or spotting missing safety gear on CCTV. I started as a UI/UX designer, so I still find out what people need before I write the first component.

${pic("ch-projects", "Chapter 02, projects: things I've built")}

<table>
${rows.join("\n")}
</table>

<sub>More on <a href="https://matthewpriantara.web.id">matthewpriantara.web.id</a>, including the designs I made in Figma.</sub>

${pic("ch-stack", "Chapter 03, stack: what I build with")}

${pic("stack", "Tech stack grouped by layer")}

${pic("ch-achievements", "Chapter 04, achievements: wins so far")}

${pic("awards", "1st place, Dynamic Web Programming at Informatics Competition 2026. 1st place, National UI/UX Design Competition at Hology 8.0. Finalist, GEMASTIK XIX 2026 Software Development.")}

${pic("ch-journey", "Chapter 05, journey: where I've been")}

${pic("journey", "Roles in organisations and committees from 2024 to 2026")}

${pic("ch-activity", "Chapter 06, activity: on GitHub lately")}

${pic("activity", "GitHub contributions, streaks and languages")}

<sub>Drawn every day from my public GitHub data by <a href="scripts/activity.mjs"><code>scripts/activity.mjs</code></a>. No third-party widgets.</sub>

<br>

${pic("contact", `${contact.line1} ${contact.line2.replace("|", "")}`)}

<p align="center">
${contact.buttons.map(([slug, label]) => `  <a href="${links[slug]}">${pic(`btn-${slug}`, label.replace(" ↗", ""), 'height="42"').replace(/\n/g, "")}</a>`).join("\n")}
</p>
`
writeFileSync(join(ROOT, "README.md"), md)
console.log("README.md written")
