const params=new URLSearchParams(location.search)
const en=params.get('lang')==='en'
document.documentElement.lang=en?'en':'ru'
const item=window.portfolio.find(i=>i.file===params.get('file'))
const box=document.querySelector('main')
const select=document.querySelector('select')
const fit=document.querySelector('#fit')
fit.textContent=en?'Fit':'Вписать'
function controls(reset,zoom){
 fit.onclick=reset
 document.querySelector('#minus').onclick=()=>zoom(0.8)
 document.querySelector('#plus').onclick=()=>zoom(1.25)
 window.onresize=reset
}
async function show(){
 if(!item?.data)throw Error('Missing file')
 document.title=document.querySelector('b').textContent=item.name
 if(item.kind==='BPMN'){
   const viewer=new BpmnJS({container:box})
   await viewer.importXML(item.data)
   const canvas=viewer.get('canvas')
   const reset=()=>canvas.zoom('fit-viewport','auto')
   controls(reset,ratio=>canvas.zoom(Math.min(8,Math.max(0.02,canvas.zoom()*ratio)),'auto'))
   const diagrams=viewer.getDefinitions().diagrams
   if(diagrams.length>1){
     select.hidden=false
     diagrams.forEach(d=>select.add(new Option(d.name||d.id,d.id)))
     select.onchange=async()=>{await viewer.open(select.value);reset()}
   }
   reset()
 }else{
   const img=new Image()
   img.alt=item.name
   img.src=item.data
   box.append(img)
   await img.decode()
   const reset=()=>img.style.width=Math.min(box.clientWidth,box.clientHeight*img.naturalWidth/img.naturalHeight,img.naturalWidth)+'px'
   controls(reset,ratio=>img.style.width=Math.max(50,Math.min(60000,img.width*ratio))+'px')
   reset()
 }
}
show().catch(e=>{
 console.error(e)
 box.textContent=en?'Could not open diagram. Check the source and rebuild the portfolio.':'Не удалось открыть схему. Проверьте исходный файл и обновите каталог работ.'
})
