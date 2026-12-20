const $ = s => document.querySelector(s)
const pages = ['about','experience','skills','portfolio','plantuml']
let lang = 'ru', source = '', result = '', statusKey = 'hint'
try { if(localStorage.lang==='en') lang='en' } catch {}
const external = (name,url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} <span aria-hidden="true">↗</span></a>`
$('#links').innerHTML=Object.entries(links).map(pair=>external(...pair)).join('')
document.querySelectorAll('.langs button').forEach(button=>button.onclick=()=>{
  lang=button.lang
  try {localStorage.lang=lang} catch {}
  draw()
})
function draw(){
 const p=profile[lang]
 const i=Math.max(0,pages.indexOf(location.hash.slice(1)))
 document.documentElement.lang=lang
 document.title=p.name+' · '+p.tabs[i]
 $('.brand b').textContent=p.name
 document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang))
 $('nav').setAttribute('aria-label',p.nav)
 $('nav').innerHTML=p.tabs.map((t,j)=>`<a href="#${pages[j]}" ${i===j?'aria-current="page"':''}>${t}</a>`).join('')
 const body=[
 `<section class="hero"><div><small>FinTech &nbsp; / &nbsp; B2B Payments</small><h1>${p.name}</h1><h2>${p.role}</h2><p>${p.intro}</p><div class="meta">◎ &nbsp;${p.city} &nbsp; · &nbsp; ${p.mode}</div></div><img src="layers.svg" alt=""></section>
 <section class="stats"><small>${p.caption}</small><div>${p.metrics.map(([v,k])=>`<div><strong>${v}</strong>${k}</div>`).join('')}</div></section>
 <section class="row"><h2>${p.tabs[0]}</h2><div><p>${p.about}</p><p>${p.focus}</p><p>${p.details}</p></div></section>
 <section class="row"><h2>${p.education}</h2><div><b>${p.school}</b><p>${p.degree}</p></div></section>`,
 p.jobs.map(([company,date,role,items])=>`<article class="row"><div><h2>${company}</h2><div class="meta">${date}</div></div><div><h2>${role}</h2><ul>${items.map(t=>`<li>${t}</li>`).join('')}</ul></div></article>`).join(''),
 p.skills.map(([k,v])=>`<section class="row"><b>${k}</b><div>${v}</div></section>`).join(''),
 p.categories.map(t=>`<section class="row"><b>${t}</b><div class="meta">${p.empty}</div></section>`).join(''),
 `<div class="editor"><div><label for="code">${p.source}</label><textarea spellcheck="false" id="code" placeholder="@startuml&#10;&#10;@enduml"></textarea><button id="run">${p.render}</button> <button id="clear">${p.clear}</button><p class="meta">${p.notice}</p></div><div><b>${p.preview}</b><div id="output" aria-live="polite"></div></div></div>`
 ]
 $('main').innerHTML=(i?`<h1>${p.tabs[i]}</h1>`:'')+body[i]
 if(i===4) editor()
}
function preview(){
 const box=$('#output')
 if(!box)return
 const p=profile[lang]
 box.textContent=p[statusKey]
 if(!result)return
 const url=result
 const img=new Image()
 img.alt=p.preview
 img.referrerPolicy='no-referrer'
 img.onload=()=>{if(url===result){box.innerHTML=external(profile[lang].link,url);box.prepend(img)}}
 img.onerror=()=>{if(url===result){result='';statusKey='error';preview()}}
 img.src=url
}
function editor(){
 const code=$('#code')
 code.value=source
 code.oninput=()=>{
   source=code.value
   result=''
   statusKey='hint'
   $('#run').disabled=!source.trim()
   preview()
 }
 $('#run').disabled=!source.trim()
 $('#clear').onclick=()=>{code.value='';code.oninput();code.focus()}
 $('#run').onclick=()=>{
   let text=source.trim()
   if(!text.startsWith('@start'))text='@startuml\n'+text+'\n@enduml'
   const hex=Array.from(new TextEncoder().encode(text),n=>n.toString(16).padStart(2,'0')).join('')
   result='https://www.plantuml.com/plantuml/svg/~h'+hex
   statusKey='wait'
   preview()
 }
 preview()
}
window.onhashchange=()=>{draw();window.scrollTo(0,0)}
draw()
