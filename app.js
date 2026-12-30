
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const site='https://www.pcstudio.in/', cat=s=>site+'product-category/'+s+'/', brand=b=>cat('brand/brand-'+b)
const paths={
 search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2',
 cart:'M1 3h3l3 13h12l3-10H5 M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M19 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 heart:'M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',
 pc:'M6 2h12v20H6zM9 6h6M9 9h6M12 17h.1',
 down:'M6 9l6 6 6-6',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M3 12h18m-7-7 7 7-7 7',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',close:'M5 5l14 14M5 19 19 5',menu:'M3 5h18M3 12h18M3 19h18',
 truck:'M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
 box:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 5l10 5',
 support:'M3 16v-5a9 9 0 0 1 18 0v6q0 5-9 5M3 12h4v6H4l-1-2M21 12h-4v6h3'
}
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[n]}"/></svg>`
﻿
﻿
const slides=[
 ['Custom PCs','Build your','dream PC.','Choose your components and let our team assemble your custom gaming PC.','Start building',site+'pc-build/','hero','Pre-built PCs','#prebuilt'],
 ['Graphics cards','Level up','your graphics.','Compare graphics cards for high frame rates, video editing and 3D rendering.','Explore GPUs','#graphics','hero1','Shop MSI','#msi'],
 ['Monitors','Expand','your view.','Find a display that fits your desk, from fast gaming panels to curved ultrawides.','Shop monitors','#monitors','hero2','Accessories',cat('accessories')]
]
let slide=0
function showSlide(n){
 slide=(n+slides.length)%slides.length
 const [label,a,b,desc,action,url,pic,alt,alturl]=slides[slide]
 $('#hero').style.setProperty('--art',`url("assets/${pic}.webp")`)
 $('#hero').dataset.index=slide
 $('#copy').innerHTML=`<small>${label}</small><h1>${a}<br><em>${b}</em></h1><p>${desc}</p><div class="actions"><a class="cta" href="${url}">${action}${icon('arrow')}</a><a class="secondary" href="${alturl}">${alt}${icon('right')}</a></div>`
 $('#dots').innerHTML=slides.map((s,i)=>`<button aria-label="${s[0]}" data-goto="${i}" aria-current="${slide===i}"><img src="assets/key${[4,1,5][i]}.webp" alt=""><span>${s[0]}</span></button>`).join('')
}
showSlide(0)


let touchX
$('#hero').ontouchstart=e=>touchX=e.touches[0].clientX
$('#hero').ontouchend=e=>{const dx=touchX-e.changedTouches[0].clientX;if(Math.abs(dx)>60)showSlide(slide+Math.sign(dx))}


const names=`Gigabyte X870M AORUS Elite WiFi7 DDR5 Motherboard
AMD Ryzen 5 5500F Desktop Processor
Corsair RM750x 750W Modular Power Supply
ASUS ROG Harpe II Extreme Wireless Gaming Mouse
Razer Huntsman V3 Pro TKL 8K White Keyboard
ASUS ROG Falchion Ace 75 HE RGB Keyboard
ASUS ROG Falcata HFX V2 Gaming Keyboard
ASUS ROG Azoth Extreme Edition 20 Keyboard
Intel Core i9-14900KS 14th Gen Processor
MSI MAG A750GL 750W 80 Plus Gold Power Supply
AMD Ryzen 7 7800X3D Gaming Processor
AMD Ryzen 5 7600X Desktop Processor
Noctua NF-A14x25r G2 PWM 140mm Fan
Lian Li HydroShift II LCD 360TL Liquid Cooler
NZXT Kraken Elite 420 RGB Liquid Cooler
MSI GeForce RTX 5060 Shadow 2X OC 8GB
MSI PRO B840-P WiFi AM5 ATX Motherboard
ASUS ROG Astral RTX 5090 OC 32GB GDDR7
Corsair SCUF Nomad Mobile Controller Black
Corsair SCUF Nomad Mobile Controller White
AMD Ryzen 7 9800X3D 8-Core AM5 Processor
AMD Ryzen 9 9950X AM5 Desktop Processor
AMD Ryzen 9 9900X Desktop Processor
AMD Ryzen 7 9700X Desktop Processor
MSI XpertStation WS300 AI Workstation
ASUS NUC 14 Pro Core i3 Barebone Mini PC
ASUS NUC 14 Essential N150 Mini PC
MSI EdgeXpert GB10 AI Supercomputer
Galax GeForce RTX 5070 Ti 1-Click OC 16GB
ASUS Prime Radeon RX 9070 GRE EVO OC 12GB
PowerColor Hellhound Radeon RX 9070 XT OC 16GB
ASRock Intel Arc Pro B60 Creator 24GB
DeepCool CC350 4F Micro ATX ARGB Cabinet
DeepCool CG380U 3F Curved Glass Cabinet
Fractal Design Meshify 3 XL Black Cabinet
NZXT H6 RGB Dual Chamber Cabinet
Dell Alienware AW2726DL 27″ 280Hz Monitor
LG UltraGear 27″ QHD OLED 480Hz Monitor
MSI MAG 321UP 32″ QD-OLED 240Hz Monitor
Dell Alienware 34″ Curved QD-OLED Monitor
Patriot Viper Venom 32GB DDR5 6000MHz RAM
T-Force Xtreem ARGB 16GB DDR4 3200 RAM
Klevv CRAS V RGB 32GB DDR5 6000MHz RAM
Patriot Viper Venom DDR5 16GB 6000MT/s RAM




MSI RTX 5090 Lightning Z 32GB GDDR7
MSI RTX 5060 Ti Shadow 2X OC Plus 8GB
MSI RTX 5050 Shadow 2X OC 8GB
MSI RTX 5060 Ti Shadow 2X OC Plus 16GB`.split('\n')
const ids=names.flatMap((v,i)=>v?[i]:[])
const price=i=>catalog[i].price.at(-1), money=n=>'₹'+n.toLocaleString('en-IN'),percent=i=>Math.round(100*(1-price(i)/catalog[i].price[0]))
const read=(s,f)=>JSON.parse(localStorage.getItem('v3-studio-'+s)||'null')||f
let saved=read('saved',[]),cart=read('cart',{})
function card(i){
 return `<article><button class="save" aria-label="Save ${names[i]}" data-save="${i}">${icon('heart')}</button><a href="${catalog[i].url}"><span class="discount">${percent(i)}% OFF</span><img src="assets/${i}.webp" loading="lazy" alt=""><h3>${names[i]}</h3></a><div class="cost"><div>${money(price(i))}<del>${money(catalog[i].price[0])}</del></div><button data-add="${i}" aria-label="Add ${names[i]} to cart">${icon('cart')}</button></div></article>`
}
const cats=[['Processors','processor',10],['Graphics cards','graphics-card',28],['Motherboards','motherboard',0],['RAM','ram',42],['Cabinets','cabinets',35],['CPU Coolers','cpu-cooler',14],['Power Supplies','power-supply',2],['Monitors','monitor',39],['Keyboards','keyboard',5],['Mice','mouse',3],['Controllers','game-pad',18],['Cooling Fans','cabinet-fan',12]]
const groups={}
function row(title,id,list,link){
 groups[title]=list
 return `<section id="${id}"><div class="heading"><h2>${title}</h2>${link?`<a href="${link}">View All ${icon('arrow')}</a>`:`<button data-panel="${title}">View All ${icon('arrow')}</button>`}<div class="arrows"><button aria-label="Previous ${title}" data-step="-1">${icon('left')}</button><button aria-label="Next ${title}" data-step="1">${icon('right')}</button></div></div><div class="rail">${list.map(card).join('')}</div></section>`
}
function banner(i,label,title,url){
 return `<a class="promo tile${i}" style="--photo:url(assets/banner${i}.webp)" href="${url}"><div><small>${label}</small><strong>${title}</strong><b>Shop Now ${icon('arrow')}</b></div></a>`
}
const brands=['amd','asus','msi','intel','corsair','deepcool','zotac','razer']
$('#shop').innerHTML=
 row('Best sellers','best',[15,10,35,0,14,20,9,5,38,40])+
 `<section class="pair">${banner(0,'DeepCool','Liquid cooling',brand('deepcool'))}${banner(1,'Corsair','Gaming headsets',brand('corsair'))}</section>
`+
 row('MSI spotlight','msi',[49,16,38,9,50,48,51],brand('msi'))+
 row('Graphics Cards','graphics',[28,30,17,29,31,15,49],cat('graphics-card'))+
 `<div class="split">${row('Cabinets','cases',[32,35,33,34],cat('cabinets'))}${row('Monitors','monitors',[36,37,38,39],cat('monitor'))}</div>
 <section class="trio">${banner(6,'NVMe SSDs','Storage',cat('storage'))}${banner(7,'Desktop audio','Speakers',cat('speakers'))}${banner(8,'Precision','Gaming mice',cat('mouse'))}</section>
 <div class="split">${row('RAM','ram',[42,40,41,43],cat('ram'))}${row('Processors','cpu',[8,20,11,22,23],cat('processor'))}</div>
 <section class="wide">${banner(3,'AMD Ryzen','Desktop processors',brand('amd'))}</section>
 <section class="pair">${banner(4,'PC Studio','Custom PCs',site+'pc-build/').replace('Shop Now','Start Building')}${banner(5,'Complete your setup','PC Peripherals',cat('accessories')).replace('href=', 'data-panel="Peripherals" href=')}</section>`+
 row('Ready-built systems','prebuilt',[26,27,24,25],site+'pre-built-pc/')+
 `<section id="brands"><h2>Featured brands</h2><div class="brands">${brands.map(b=>`<a href="${brand(b)}"><img loading="lazy" src="assets/${b}.png" alt="${b}"></a>`).join('')}</div></section>`


﻿
const shortcuts=[cats[0],cats[1],cats[2],['Memory','ram'],cats[4],cats[7],['Cooling','cpu-cooler'],cats[6],cats[8],['Headsets','headset'],cats[9],['Storage','storage']]
$('#categories').innerHTML=`<div class="heading"><h2>Shop by category</h2><button data-panel="All Categories">All categories ${icon('arrow')}</button><div class="arrows"><button data-step="-1" aria-label="Previous categories">${icon('left')}</button><button data-step="1" aria-label="More categories">${icon('right')}</button></div></div><div class="rail">${shortcuts.map(([n,u],i)=>`<a href="${cat(u)}"><img src="assets/key${i}.webp" alt="">${n}</a>`).join('')}</div>`
$('#msi').insertAdjacentHTML('afterbegin',`<a class="feature" href="${brand('msi')}"><small>Brand spotlight</small><strong>MSI</strong><span>Explore the range ${icon('arrow')}</span></a>`)
const graphics=[28,30,17,29,31,15,49,50,51]
const picker=document.createElement('div')
picker.className='picker'
picker.innerHTML=['All GPUs','GeForce','Radeon','Intel Arc'].map((t,i)=>`<button aria-pressed="${!i}">${t}</button>`).join('')
$('#graphics h2').after(picker)
picker.onclick=e=>{
 let btn=e.target.closest('button')
 if(!btn)return
 let list=graphics.filter(i=>btn.textContent==='All GPUs'||names[i].includes(btn.textContent)||btn.textContent==='GeForce'&&names[i].includes('RTX'))
 $$('.picker button').forEach(x=>x.setAttribute('aria-pressed',x===btn))
 const rail=$('#graphics .rail')
 rail.innerHTML=list.map(card).join('')
 rail.scrollLeft=0
 $('#graphics .arrows').hidden=list.length<2
 update()
}
$('#graphics .rail').innerHTML=graphics.map(card).join('')
$('#shop .pair').after($('#categories'))
for(const [key,txt] of Object.entries({best:'Shop favourites',cases:'Cases',monitors:'Displays',ram:'Memory',cpu:'CPUs',prebuilt:'Pre-built & mini PCs'})){
 $('#'+key+' h2').insertAdjacentHTML('afterbegin',`<small>${txt}</small>`)
}


$('#lower').innerHTML=`<section><h2>Why choose PC Studio?</h2><div class="benefits">${[['truck','Free shipping','Except monitors, cabinets and UPS','shipping-policy'],['support','Build advice','Talk to our Bengaluru team','contact'],['shield','Secure checkout','Encrypted payments','shop'],['box','10,000+ orders','Delivered across India','about-us']].map(([i,t,s,u],index)=>`<a href="${site+u}/"><img alt="" src="assets/key${12+index}.webp"><div><strong>${t}</strong><br>${s}</div></a>`).join('')}</div></section>
<section><h2>Customer reviews</h2><div class="trio">${[['Ashwin','Building my pc from Ankit Infotech has been a smooth ride'],['Lucid Vibes','Overall great purchase & experience'],['Shakil Rahil','Fast shipping and they respond to you well and fast and packaging is well done.']].map(([n,t])=>`<blockquote><span>★★★★★</span><p>“${t}”</p><strong>${n}</strong></blockquote>`).join('')}</div></section>`
﻿
const reviews=$$('#lower blockquote')
let review=0
const displayReview=n=>{
 review=(n+reviews.length)%reviews.length
 reviews.forEach((el,i)=>el.hidden=i!==review)
 $('#reviewNumber').textContent=`0${review+1} / 03`
}
$('#lower section:last-child').insertAdjacentHTML('beforeend',`<div class="arrows"><button aria-label="Previous review" id="prevReview">${icon('left')}</button><span id="reviewNumber"></span><button aria-label="Next review" id="nextReview">${icon('right')}</button></div>`)
$('#prevReview').onclick=()=>displayReview(review-1)
$('#nextReview').onclick=()=>displayReview(review+1)
displayReview(0)


for(const [i,id] of ['best','graphics','cases','monitors','ram','cpu','prebuilt','brands'].entries()){
 const node=$('#'+id)
 node.querySelector('h2').insertAdjacentHTML('beforebegin','<img class="gem" alt="" src="assets/group'+i+'.webp">')
}
$('#foot').innerHTML=`<div><img src="assets/logo.png" width="175" alt="PC Studio"><p>Ankit Infotech · Bengaluru</p><a href="tel:+919353413148">+91 93534 13148</a></div>`+
 Object.entries({Shop:{Shop:'shop','PC Builder':'pc-build','Pre-Built PCs':'pre-built-pc','My Account':'my-account'},Company:{'About Us':'about-us','Contact Us':'contact','Store Location':'store-location',B2B:'b2b'},Information:{FAQs:'faq','Shipping Policy':'shipping-policy','Refund Policy':'refund-policy','Privacy Policy':'privacy-statement','Terms & Conditions':'terms-conditions'}}).map(([t,o])=>`<div><strong>${t}</strong>${Object.entries(o).map(([n,u])=>`<a href="${site+u}/">${n}</a>`).join('')}</div>`).join('')+`<p>© 2026 PC Studio | Ankit Infotech</p>`
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const modal=$('dialog'),query=$('#query'),suggest=$('#suggest')
const count=()=>Object.values(cart).reduce((x,y)=>x+y,0)
function update(){
 localStorage.setItem('v3-studio-cart',JSON.stringify(cart))
 localStorage.setItem('v3-studio-saved',JSON.stringify(saved))
 $$('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(+b.dataset.save)))
 $('.tools [data-panel="Cart"]').dataset.count=count()
 $('.tools [data-panel="Wishlist"]').dataset.count=saved.length||''
}
update()
const line=(i,qty)=>`<div class="item"><a href="${catalog[i].url}"><img src="assets/${i}.webp" alt=""><div>${names[i]}<br><b>${money(price(i))}</b></div></a>${qty?`<div class="qty"><button data-minus="${i}" aria-label="Remove one">−</button>${qty}<button data-add="${i}" aria-label="Add one">+</button></div>`:`<button data-add="${i}" aria-label="Add to cart">${icon('cart')}</button>`}</div>`
const menuEntry=(n,url)=>`<a class="entry" href="${url}">${n}${icon('right')}</a>`
const searchIds=()=>ids.filter(i=>query.value.trim().toLowerCase().split(/\s+/).every(q=>(names[i]+catalog[i].url).toLowerCase().includes(q)))
const searchLink=()=>menuEntry('Search the full store',site+'?s='+encodeURIComponent(query.value)+'&post_type=product')
let current=''
function panel(title){
 current=title
 let html=''
 if(title==='Cart'){
  let items=Object.keys(cart)
  html=items.length?items.map(i=>line(i,cart[i])).join('')+`<h3>Subtotal · ${money(items.reduce((s,i)=>s+price(i)*cart[i],0))}</h3><p>This cart is saved on this device. Open each product at PC Studio to confirm availability and add it to your store order.</p>`+items.map(i=>menuEntry('View '+names[i],catalog[i].url)).join(''):'<p>Your cart is empty.</p>'
 }else if(title==='Menu'){
  html=['All Categories','PC Components','Peripherals','Hot Deals'].map(t=>`<button class="entry" data-panel="${t}">${t}${icon('right')}</button>`).join('')+[['Best sellers','#best'],['Graphics cards','#graphics'],['Processors','#cpu'],['Monitors','#monitors'],['PC Builder',site+'pc-build/'],['Pre-Built PCs','#prebuilt'],['Brands','#brands'],['Laptops',cat('gaming-laptops')],['My Account',site+'my-account/']].map(a=>menuEntry(...a)).join('')
 }else if(['PC Components','Peripherals','All Categories'].includes(title)){
  let list=[...cats,['Storage','storage'],['Headsets','headset'],['Gaming Chairs','gaming-chairs'],['Accessories','accessories']]
  html=list.filter((_,i)=>title==='All Categories'||(title==='PC Components')===(i<7||i===11||i===12)).map(([n,u])=>menuEntry(n,cat(u))).join('')
 }else{
  const list=title==='Wishlist'?saved:title==='Search results'?searchIds():groups[title]||[...ids].sort((a,b)=>percent(b)-percent(a)).slice(0,12)
  html=list.length?`<div class="results">${list.map(card).join('')}</div>`:`<p>${title==='Wishlist'?'Tap the heart on a product to save it here.':'No matches in this selection.'}</p>`
  if(title==='Search results')html=searchLink()+html
 }
 $('#panelTitle').textContent=title
 $('#inside').innerHTML=html
 if(!modal.open)modal.showModal()
 update()
}
query.oninput=()=>suggest.innerHTML=query.value.trim()?searchIds().slice(0,4).map(i=>line(i)).join('')+searchLink():''
$('form').onsubmit=e=>{e.preventDefault();suggest.innerHTML='';panel('Search results')}
document.onkeydown=e=>{if(e.key==='Escape')suggest.innerHTML=''}
let timer
document.addEventListener('click',e=>{
 if(!e.target.closest('form'))suggest.innerHTML=''
 if(e.target===modal||e.target.closest('#close'))return modal.close()
 let b=e.target.closest('button,a')
 if(!b)return
 let d=b.dataset
 if(d.panel){e.preventDefault();panel(d.panel);$('#inside').scrollTop=0}
 else if(b.tagName==='A'&&modal.open)modal.close()
 if(d.slide)showSlide(slide+Number(d.slide))
 if(d.goto)showSlide(+d.goto)
 if(d.step){
  let rail=b.closest('section').querySelector('.rail'),end=rail.scrollWidth-rail.clientWidth
  let delta=(rail.children[1]?.offsetLeft-rail.children[0].offsetLeft)||rail.clientWidth
  rail.scrollTo({left:d.step>0&&rail.scrollLeft>=end-2?0:d.step<0&&rail.scrollLeft<2?end:rail.scrollLeft+d.step*delta,behavior:'smooth'})
 }
 if(d.save){
  let i=+d.save
  saved=saved.includes(i)?saved.filter(j=>j!==i):[...saved,i]
  if(modal.open&&current==='Wishlist')panel(current)
  update()
 }
 if(d.add||d.minus){
  let i=d.add||d.minus
  cart[i]=(cart[i]||0)+(d.add?1:-1)
  if(!cart[i])delete cart[i]
  update()
  if(modal.open&&current==='Cart')panel(current)
  else{
   let toast=$('#toast')
   toast.innerHTML=`Added to cart <button data-panel="Cart">View Cart →</button>`
   ;(modal.open?modal:document.body).append(toast)
   toast.classList.add('visible')
   clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2600)
  }
 }
})


