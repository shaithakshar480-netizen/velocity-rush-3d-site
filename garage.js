const el=id=>document.getElementById(id)
const cars=[
['Ryvunex','Sports Starter',210,270,0,'Red'],
['Thazovik','Premium Sports',245,305,25000,'Turquoise'],
['Teryvoss','Super Sports',280,340,60000,'Orange'],
['Ovranyx','Elite Grand Tourer',315,375,120000,'Silver'],
['Zyrevok','Luxury Hyper GT',345,405,200000,'Green']]
const routes=[
['Rain City','rain','Follow the red tail lights through steady rain and wet reflections.'],
['Neon Downtown','neon','Thread between traffic under a canopy of pink and blue signs.'],
['Metro Night Expressway','metro','Watch for gaps along the long, amber-lit expressway.'],
['Aurora 2050','future','Take the winding road beneath a glowing futuristic skyline.'],
['Sakura City','sakura','Race beneath cherry blossoms on a Japanese city highway.']]
let selected=0
function select(i){
 selected=(i+cars.length)%cars.length
 const [name,tier,speed,boost,price,color]=cars[selected]
 el('car').src='img/car'+selected+'.webp'
 el('car').alt=color+' '+name
 el('name').textContent=name
 el('tier').textContent=tier
 el('count').textContent='0'+(selected+1)+' / 05'
 el('speed').firstChild.data=speed+' '
 el('boost').firstChild.data=boost+' '
 el('price').textContent=price?price.toLocaleString('en-US')+' coins':'Free'
 document.querySelectorAll('.pick').forEach((b,j)=>b.setAttribute('aria-pressed',j===selected))
}
function show(i){
 const [name,key,desc]=routes[i]
 el('scene').src='img/'+key+(key==='sakura'?'.svg':'.webp')
 el('scene').alt=name+' route preview'
 el('caption').textContent=key==='sakura'?'Route illustration':'Map preview'
 el('place').textContent=name
 el('desc').textContent=desc
 document.querySelectorAll('.map').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
cars.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.className='pick'
 b.innerHTML='<img src="img/car'+i+'.webp" alt=""><span>'+name+'</span>'
 b.onclick=()=>select(i)
 el('fleet').append(b)
})
routes.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.className='map'
 b.innerHTML='<small>0'+(i+1)+'</small>'+name
 b.onclick=()=>show(i)
 el('list').append(b)
})
el('prev').onclick=()=>select(selected-1)
el('next').onclick=()=>select(selected+1)
let start
el('car').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
el('car').addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-start
 if(Math.abs(dx)>55)select(selected-Math.sign(dx))
})
select(0)
show(0)
