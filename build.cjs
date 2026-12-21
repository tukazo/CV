const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')
process.chdir(__dirname)
const jar = '.tools/plantuml.jar'
const version = '1.2025.10'
const digest = '4a01ea09b317180fb8e7eef712dfdca725409d2ee1919e4b5adfe9d8362b6fe5'
let ready = false
function render(source) {
  if (!ready) {
    fs.mkdirSync('.tools',{recursive:true})
    if (!fs.existsSync(jar)) {
      execFileSync('curl',['-fsSL','--retry','2','https://repo.maven.apache.org/maven2/net/sourceforge/plantuml/plantuml/'+version+'/plantuml-'+version+'.jar','-o',jar+'.part'])
      fs.renameSync(jar+'.part',jar)
    }
    if (createHash('sha256').update(fs.readFileSync(jar)).digest('hex')!==digest)
      throw Error('Invalid PlantUML download. Remove '+jar+' and retry.')
    ready = true
  }
  const input = /^\s*@start/im.test(source) ? source : '@startuml\n'+source+'\n@enduml'
  const out=execFileSync('java',['-Djava.awt.headless=true','-DPLANTUML_SECURITY_PROFILE=SANDBOX','-jar',jar,'-charset','UTF-8','-Playout=smetana','-tsvg','-pipe'],{input,maxBuffer:32*1024*1024,timeout:60000})
  const svg=out.toString()
  if (!svg.includes('<svg') || svg.split('</svg>').length!==2 || svg.includes('data-diagram-type="ERROR"'))
    throw Error('Expected one valid diagram per file')
  return 'data:image/svg+xml;base64,'+out.toString('base64')
}
const formats={BPMN:/\.(bpmn|bpmn20\.xml|xml)$/i, ERD:/\.(puml|plantuml|iuml|pu|uml)$/i, ADR:/\.pdf$/i}
formats.Sequence=formats.Activity=formats.ERD
function files(){
  const found=[]
  function visit(path,kind,pattern){
    for(const entry of fs.readdirSync(path,{withFileTypes:true})){
      if(entry.name.startsWith('.'))continue
      const file=path+'/'+entry.name
      if(entry.isDirectory())visit(file,kind,pattern)
      else if(entry.isFile()&&pattern.test(file)){
        const name=file.slice(('works/'+kind+'/').length).replace(pattern,'')
        found.push({kind,file,name,mtime:fs.statSync(file).mtimeMs})
      }
    }
  }
  for(const [kind,pattern] of Object.entries(formats))visit('works/'+kind,kind,pattern)
  return found.sort((a,b)=>a.file.localeCompare(b.file,'ru',{numeric:true}))
}
let last, cache=new Map()
function build(){
  const entries=files()
  const key=JSON.stringify(entries)
  if(key===last)return
  const next=new Map()
  const items=entries.map(({kind,file,name,mtime})=>{
    const id=JSON.stringify([file,mtime])
    const item=cache.get(id)||{kind,file,name}
    if(!cache.has(id)&&kind!=='ADR'){
      console.log('Rendering',file)
      const source=fs.readFileSync(file,'utf8')
      item.data=kind==='BPMN'?source:render(source)
    }
    next.set(id,item)
    return item
  })
  const content='window.portfolio = '+JSON.stringify(items)+';\n'
  if(!fs.existsSync('works.js')||fs.readFileSync('works.js','utf8')!==content)fs.writeFileSync('works.js',content)
  if(process.argv.includes('--publish')){
    fs.mkdirSync('_site',{recursive:true})
    for(const path of ['index.html','app.js','style.css','profile.js','works.js','viewer.html','viewer.js','vendor'])
      fs.cpSync(path,'_site/'+path,{recursive:true})
    for(const {file,kind} of items)if(kind==='ADR'){
      fs.mkdirSync(require('node:path').dirname('_site/'+file),{recursive:true})
      fs.copyFileSync(file,'_site/'+file)
    }
  }
  cache=next
  last=key
  console.log('Portfolio:',items.length)
}
if(process.argv.includes('--watch')){
  function check(){try{build()}catch(e){console.error(e.message);last=JSON.stringify(files())}}
  check()
  setInterval(check,1200)
}else build()
