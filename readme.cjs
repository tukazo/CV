const fs = require('node:fs')
const {profile,links}=require('node:vm').runInNewContext(fs.readFileSync(__dirname+'/profile.js','utf8')+';({profile,links})')
const list = lines => lines.map(v=>'- '+v).join('\n')
const page = p => [
'# '+p.name+' · '+p.role,
Object.entries(links).map(([k,v])=>'['+k+']('+v+')').join(' · '),
p.city+' · '+p.mode,p.intro,p.about,p.focus,p.details,
'### '+p.caption,list(p.metrics.map(([v,k])=>'**'+v+'** — '+k)),
'## '+p.tabs[1],
...p.jobs.flatMap(([c,d,r,a])=>['### '+c+' · '+r,d,list(a)]),
'## '+p.tabs[2],list(p.skills.map(([k,v])=>'**'+k+'** — '+v)),
'## '+p.education,p.school,p.degree,
'## '+p.tabs[3],list(p.categories.map(t=>t+' — '+p.empty)),
'## PlantUML',p.notice
].filter(Boolean).join('\n\n')
fs.writeFileSync(__dirname+'/README.md',`[Русский](#ru) · [English](#en)

<a id="ru"></a>

${page(profile.ru)}

## Запуск сайта

Откройте \`index.html\` в браузере. Для GitHub Pages выберите корень ветки main в Settings → Pages. Сборка не требуется. На вкладке PlantUML вставьте исходный текст и нажмите «Построить схему». Нужен интернет. Длинные схемы могут превысить ограничение длины URL. После правок в \`profile.js\` обновите README командой \`node readme.cjs\`.

---

<a id="en"></a>

${page(profile.en)}

## Running the site

Open \`index.html\` in a browser. For GitHub Pages, select the root of the main branch under Settings → Pages. No build is required. Paste source into the PlantUML tab and click Render diagram. Rendering requires internet access. Long diagrams may exceed URL length limits. Run \`node readme.cjs\` after editing \`profile.js\` to refresh this README.
`)
