const $ = s => document.querySelector(s)
const pages = ['about','experience','skills','portfolio']
let lang = 'ru'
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
 const works=p.categories.map((title,j)=>{
   const content=workLinks(p,sections[j])
   return content ? `<section class="row"><b>${title}</b><div class="works">${content}</div></section>` : ''
 }).join('')
 const visiblePages=works ? pages : pages.filter(page=>page!=='portfolio')
 const i=Math.max(0,visiblePages.indexOf(location.hash.slice(1)))
 document.documentElement.lang=lang
 document.title=p.name+' · '+p.tabs[i]
 $('.brand b').textContent=p.name
 document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang))
 $('nav').setAttribute('aria-label',p.nav)
 $('nav').innerHTML=p.tabs.slice(0,visiblePages.length).map((t,j)=>`<a href="#${pages[j]}" ${i===j?'aria-current="page"':''}>${t}</a>`).join('')
 const body=[
 `<section class="hero"><div><small>FinTech &nbsp; / &nbsp; B2B Payments</small><h1>${p.name}</h1><h2>${p.role}</h2><p>${p.intro}</p><div class="meta">◎ &nbsp;${p.city} &nbsp; · &nbsp; ${p.mode}</div></div></section>
 <section class="row"><h2>${p.tabs[0]}</h2><div><p>${p.about}</p><p>${p.focus}</p><p>${p.details}</p></div></section>
 <section class="row"><h2>${p.education}</h2><div><b>${p.school}</b><p>${p.degree}</p></div></section>`,
 p.jobs.map(([company,date,role,items,results,description])=>`<article class="row"><div><h2>${company}</h2><div class="meta">${date}</div></div><div><h2>${role}</h2><p>${description||''}</p><h3>${p.duties}</h3>${bullets(items)}<h3>${p.results}</h3>${bullets(results)}</div></article>`).join(''),
 p.skills.map(([k,v])=>`<section class="row"><b>${k}</b><div>${v}</div></section>`).join(''),
 works
 ]
 $('main').innerHTML=(i?`<h1>${p.tabs[i]}</h1>`:'')+body[i]

}
function bullets(items){
 return '<ul>'+items.map(t=>`<li>${t}</li>`).join('')+'</ul>'
}
function workLinks(p,kind){
 if(kind==='OpenAPI')return apiUrl ? external(p.api,apiUrl) : ''
 return window.portfolio.filter(item=>item.kind===kind).map(({file,name})=>{
   const url=kind==='ADR'?file.split('/').map(encodeURIComponent).join('/'):
     'viewer.html?lang='+lang+'&file='+encodeURIComponent(file)
   const label=document.createElement('span')
   label.textContent=name
   return external(label.innerHTML,url)
 }).join('')
}
window.onhashchange=()=>{draw();window.scrollTo(0,0)}
draw()
if(['127.0.0.1','localhost'].includes(location.hostname)){
 let previous=JSON.stringify(window.portfolio)
 setInterval(()=>{
   if(document.hidden)return
   const script=document.createElement('script')
   script.src='works.js?v='+Date.now()
   script.onload=()=>{
     script.remove()
     const current=JSON.stringify(window.portfolio)
     if(previous!==current){previous=current;draw()}
   }
   script.onerror=()=>script.remove()
   document.head.append(script)
 },3000)
}
