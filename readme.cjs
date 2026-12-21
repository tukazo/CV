const fs=require('node:fs')
const {profile,links,apiUrl,sections}=require('node:vm').runInNewContext(fs.readFileSync(__dirname+'/profile.js','utf8')+';({profile,links,apiUrl,sections})')
const list=lines=>lines.map(v=>'- '+v).join('\n')
const page=p=>[
'# '+p.name+' · '+p.role,
Object.entries(links).map(([k,v])=>'['+k+']('+v+')').join(' · '),
p.city+' · '+p.mode,p.intro,'## '+p.tabs[0],p.about,p.focus,p.details,
'## '+p.tabs[1],
...p.jobs.flatMap(([c,d,r,a,b,desc])=>['### '+c+' · '+r,d,desc,'#### '+p.duties,list(a),'#### '+p.results,list(b)]),
'## '+p.tabs[2],list(p.skills.map(([k,v])=>'**'+k+'** — '+v)),
'## '+p.education,p.school,p.degree,
'## '+p.tabs[3],list(p.categories.map((t,i)=>i===0?t+' — '+p.empty:i===2?'['+t+']('+apiUrl+')':'['+t+'](works/'+sections[i]+'/)'))
].filter(Boolean).join('\n\n')
fs.writeFileSync(__dirname+'/README.md',`[Русский](#ru) · [English](#en)

<a id="ru"></a>

${page(profile.ru)}

## Как добавить работу

- Сохраните экспорт Camunda с графической разметкой BPMN DI в works/BPMN (.bpmn или .xml).
- Положите по одной схеме PlantUML в файл .puml или .plantuml в works/ERD, works/Sequence или works/Activity. Используйте UTF-8 и автономные схемы без внешних include.
- Добавьте PDF в works/ADR. Название ссылки берётся из имени файла. Можно создавать подпапки.

**Локально** запустите \`node build.cjs --watch\` из корня проекта и откройте index.html через IntelliJ IDEA. Оставьте команду запущенной во время редактирования. Вкладка «Работы» на localhost обновляется автоматически. Для разовой сборки выполните \`node build.cjs\` и обновите страницу. При открытии прямо с диска обновите страницу после сборки. Файл works.js создаётся автоматически.

Нужны Node.js 20+ и для PlantUML Java 17+ с curl. При первой сборке UML загрузится PlantUML. Схемы строятся локально. BPMN отображается через bpmn-js 18.6.1 (vendor/LICENSE). Для обновления README после правок profile.js выполните \`node readme.cjs\`.

**GitHub Pages** — один раз выберите Settings → Pages → Source → GitHub Actions. После каждого push в main сайт собирается и публикуется заново. Добавляйте только материалы, которые разрешено публиковать. В том числе проверьте содержимое XML и PDF.

---

<a id="en"></a>

${page(profile.en)}

## Adding work

- Place Camunda files with BPMN DI layout (.bpmn or .xml) in works/BPMN.
- Save one standalone UTF-8 PlantUML diagram per .puml or .plantuml file in works/ERD, works/Sequence or works/Activity. External includes are disabled.
- Place PDFs in works/ADR. File names become link labels. Subfolders are supported.

Run \`node build.cjs --watch\` in the project root and open index.html via IntelliJ IDEA. Keep the command running for live updates on localhost. For a one-time build run \`node build.cjs\` and refresh the page. Refresh manually when opening from disk. The build generates works.js.

Use Node.js 20+. PlantUML requires Java 17+ and curl. The first UML build downloads PlantUML and renders locally. BPMN uses bpmn-js 18.6.1 (vendor/LICENSE). Run \`node readme.cjs\` after editing profile.js.

For GitHub Pages select Settings → Pages → Source → GitHub Actions once. Each push to main rebuilds and publishes the site. Only add files cleared for publication, including all XML and PDF content.
`)
