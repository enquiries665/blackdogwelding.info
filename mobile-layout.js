/* Mobile-only controls. Existing desktop navigation and product handlers are retained. */
(function(){
const header=document.querySelector('body>header')||document.querySelector('header');
const oldNav=header&&header.querySelector('nav');
if(oldNav){
const vehicles=[['Toyota Hilux','toyota-hilux.html'],['Ford Ranger','ford-ranger.html'],['Toyota Land Cruiser 79 Series','land-cruiser-79-series.html'],['Isuzu D-Max','isuzu-d-max.html'],['Mitsubishi L200','mitsubishi-l200.html'],['Nissan Navara','nissan-navara.html'],['Volkswagen Amarok','volkswagen-amarok.html'],['Dodge Ram 1500','ram-1500.html']];
const shop=[['Trays & Canopies','shop.html'],['Tub Canopies','mailto:enquiries@blackdogwelding.info?subject=Tub%20Canopy%20Enquiry'],['Dog Boxes','dog-boxes.html'],['Storage Boxes','storage-boxes.html']];
const button=document.createElement('button');button.type='button';button.className='bd-mobile-toggle';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','bd-mobile-navigation');button.textContent='☰ Menu';
const nav=document.createElement('nav');nav.id='bd-mobile-navigation';nav.className='bd-mobile-nav';nav.setAttribute('aria-label','Mobile navigation');nav.hidden=true;
const path=location.pathname.replace(/\.html$/,'').replace(/^\/$/,'/index');
function anchor(label,url){const link=document.createElement('a');link.textContent=label;link.href=url;const target=new URL(link.href);if(target.origin===location.origin&&target.pathname.replace(/\.html$/,'')===path&&!target.hash)link.setAttribute('aria-current','page');return link;}
function group(label,items){const d=document.createElement('details'),s=document.createElement('summary'),box=document.createElement('div');s.textContent=label;box.className='bd-submenu';items.forEach(pair=>box.append(anchor(...pair)));d.append(s,box);return d;}
nav.append(anchor('Home','index.html'),group('Shop',shop),group('Shop by Vehicle',vehicles),anchor('Spare Parts','parts.html'),anchor('Gallery','gallery.html'),anchor('3D Viewer','3d-viewer.html'));
if(oldNav.querySelector('a[href="builder.html"]'))nav.append(anchor('Truck Builder','builder.html'));
nav.append(anchor('Services','index.html#services'),anchor('Contact','index.html#contact'));
const social=document.createElement('div');social.className='bd-social-links';social.append(anchor('Instagram','https://www.instagram.com/black_dogwelding/'),anchor('TikTok','https://www.tiktok.com/@blackdogweldingltd'));social.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer';});nav.append(social);
function setOpen(open){nav.hidden=!open;button.setAttribute('aria-expanded',String(open));button.textContent=open?'✕ Close':'☰ Menu';}
button.addEventListener('click',()=>setOpen(nav.hidden));nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){setOpen(false);button.focus();}});document.addEventListener('click',e=>{if(!nav.hidden&&!header.contains(e.target))setOpen(false);});const mq=matchMedia('(max-width:760px)');mq.addEventListener('change',()=>setOpen(false));header.append(button,nav);header.dataset.bdMobileReady='true';
}
const buy=document.querySelector('.buy');
if(buy&&buy.querySelector('#productImage')&&buy.querySelector('.details')){
const wrapper=buy.firstElementChild,details=buy.querySelector('.details'),original=[...wrapper.children];
const primary=buy.querySelector('#productImage'),note=primary.nextElementSibling;
const rest=original.filter(el=>el!==primary&&el!==note);
const mq=matchMedia('(max-width:760px)');
function placeShop(){if(mq.matches){buy.insertBefore(primary,details);if(note)buy.insertBefore(note,details);rest.forEach(el=>buy.append(el));}else{original.forEach(el=>wrapper.append(el));}}
placeShop();mq.addEventListener('change',placeShop);
}
const productPanel=document.querySelector('.product-panel');
const buttons=productPanel?[...productPanel.querySelectorAll('.product-buttons button[data-src]')]:[];
if(buttons.length){
const select=document.createElement('select');select.className='bd-mobile-model-select';select.setAttribute('aria-label','Select 3D product');buttons.forEach(b=>{const opt=document.createElement('option');opt.value=b.dataset.src;opt.textContent=b.textContent.trim();select.append(opt);});const sync=()=>{const active=buttons.find(b=>b.classList.contains('active'));if(active)select.value=active.dataset.src;};sync();select.addEventListener('change',()=>buttons.find(b=>b.dataset.src===select.value)?.click());buttons.forEach(b=>b.addEventListener('click',()=>queueMicrotask(sync)));productPanel.append(select);productPanel.classList.add('bd-model-select-ready');document.querySelector('main')?.classList.add('bd-viewer-main');
}
})();