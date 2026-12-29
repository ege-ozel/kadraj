'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const art={
 archive:'<path d="M3 3v18M8 3v18M13 3v18M17 4l4 16"/>',
 mark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>',
 seen:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 search:'<circle cx="10.8" cy="10.8" r="7.4"/><path d="m16.1 16.1 5.1 5.1"/>',
 info:'<circle cx="12" cy="12" r="9.25"/><path d="M12 11v5m0-8v.15"/>',
 plus:'<path d="M12 4v16M4 12h16"/>', x:'<path d="m6 6 12 12m0-12L6 18"/>',
 up:'<path d="m6 15 6-6 6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 sort:'<path d="M4 5h16M4 12h12M4 19h7"/>',
 list:'<path d="M7.5 5H21M7.5 12H21M7.5 19H21M3 5h.2M3 12h.2M3 19h.2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 star:'<path d="m12 2 3.04 6.25L22 9.3l-5.03 4.85 1.2 6.9L12 17.8l-6.17 3.25 1.2-6.9L2 9.3l6.96-1.05Z"/>',
 sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M2 12h2m16 0h2M12 2v2m0 16v2"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5M3 3l6 6m6 6 6 6M3 21l6-6m6-6 6-6"/>',
 eyeOff:'<path d="m3 3 18 18M9 5.7a11 11 0 0 1 3-.4c5 0 8.2 4.1 10 6.7a21 21 0 0 1-3 3.8M6.1 6.9A20 20 0 0 0 2 12c2 3 5 6.7 10 6.7 2 0 3.6-.5 5-1.4M10 10a3 3 0 0 0 4 4"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 order:'<path d="M12 3v17m-6-6 6 6 6-6"/>',
 film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18m10-18v18M3 8h4m10 0h4M3 16h4m10 0h4M7 12h10"/>'
}
const icon=(name,cls='')=>`<svg aria-hidden="true" class="svg ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${art[name]}</svg>`
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const format=n=>String(n).replace('.',',')
const clean=str=>str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const editorialKeys=['depth','cinema','script']
const DEFAULT_ORDER='recommendationScore-'
const recommendationLimits={aiScore:8,scale:7,action:6,realism:7}
const recommendationText='AI ≥ 8 · Çap ≥ 7 · Aksiyon ≥ 6 · Gerçekçilik ≥ 7'
const isRecommended=f=>Object.entries(recommendationLimits).every(([k,min])=>f[k]>=min)
const recommendationScore=f=>(f.aiScore+f.scale+f.action+f.realism)/4
const recommendationCompare=(a,b)=>Number(b.recommended)-Number(a.recommended)||b.recommendationScore-a.recommendationScore||b.aiScore-a.aiScore||b.realism-a.realism||b.imdbRating-a.imdbRating||a.id-b.id
const keys=['scale','action','depth','cinema','script','realism','imdbRating','aiScore']
const labels={scale:'Çap',action:'Aksiyon',depth:'Alt metin',cinema:'Sinematografi',script:'Senaryo',realism:'Gerçekçilik',imdbRating:'IMDb',aiScore:'AI puanı',recommendationScore:'Öneri uyumu',directorScore:'Yönetmen puanı',director:'Yönetmen',title:'Film',year:'Yıl'}
const pageNames={all:'Film arşivi',saved:'Listem',seen:'İzlediklerim'}
const get=id=>films[id-1]
const minYear=Math.min(...films.map(f=>f.year)), maxYear=Math.max(...films.map(f=>f.year))
const periods=[...new Set(films.map(f=>Math.floor(f.year/10)*10))].sort((a,b)=>a-b)
const scoreDefinitions={aiScore:'Kadraj AI puanı, alt metin, sinematografi ve senaryonun eşit ağırlıklı ortalamasıdır. Çap, aksiyon, gerçekçilik ve IMDb bu ortalamaya dahil değildir.',scale:'Olayların coğrafi, toplumsal ve kurumsal etki alanı.',action:'Aksiyonun yoğunluğu, çeşitliliği ve sahne ölçeği.',depth:'Politik, kişisel ve felsefi alt metinlerin derinliği.',cinema:'Kadraj, ışık, renk, kamera hareketleri ve görsel anlatımın niteliği.',script:'Dramatik yapı, karakter gelişimi, diyalog, tempo ve anlatımın niteliği.',realism:'Filmin kendi kurduğu dünya içinde olayların neden-sonuç ilişkisi, karakterlerin motivasyonları, kuralların sürekliliği ve sonuçların inandırıcılığı. Gerçek hayatta mümkün olup olmaması puanlanmaz.'}
films.forEach(f=>{Object.assign(f,imdbRatings[f.id]);[f.cinema,f.script,f.realism]=editorialRatings[f.id-1];f.directorScore=directorScores[f.director]?.average??null;f.aiScore=Math.round(editorialKeys.reduce((sum,k)=>sum+f[k],0)/editorialKeys.length*10)/10;f.recommended=isRecommended(f);f.recommendationScore=recommendationScore(f);f.titleSearch=clean([f.title,f.alias].join(' '));f.search=clean([f.title,f.year,f.director,f.alias,f.cast,f.genre,f.theme,f.story,f.note].join(' '))})
const exactTitleIndex=new Map()
for(const f of films){
 for(const t of [f.title,...(f.alias||'').split('|')].map(clean).filter(Boolean)){
  if(!exactTitleIndex.has(t))exactTitleIndex.set(t,new Set())
  exactTitleIndex.get(t).add(f.id)
 }
}
const mobile=matchMedia('(max-width: 720px)')
const storage='kadraj.1'
let personal={}, memoryOnly=false
try{personal=JSON.parse(localStorage.getItem(storage))||{}}catch{memoryOnly=true}
const saved=new Set(personal.saved||[]), seen=new Set(personal.seen||[])
const blank=()=>({big:false,real:false,star:false,unseen:false,genre:'',director:'',period:'',scale:0,action:0,depth:0,cinema:0,script:0,realism:0,imdbRating:0,aiScore:0})
let chipsExpanded=false;
let criteria=blank(), page='all', order=DEFAULT_ORDER, view=personal.view||'', search='', currentMovie=0
const query=$('#query'),modal=$('#modal'), body=$('#modalBody')
const urlFields=['q','page','sort','view',...Object.keys(blank())]
function restoreURL(){
 const p=new URLSearchParams(window.location.search), c=blank()
 for(const k of Object.keys(c)){
  if(typeof c[k]==='boolean')c[k]=p.get(k)==='1'||p.get(k)==='true'
  else if(typeof c[k]==='number'){const n=Number(p.get(k));c[k]=Number.isFinite(n)?Math.max(0,Math.min(10,n)):0}
  else c[k]=p.get(k)||''
 }
 if(c.genre&&!films.some(f=>f.genre===c.genre))c.genre=''
 if(c.director&&!films.some(f=>f.director===c.director))c.director=''
 if(c.period&&!periods.includes(Number(c.period)))c.period=''
 page=Object.hasOwn(pageNames,p.get('page'))?p.get('page'):'all'
 if(page==='seen')c.unseen=false
 criteria=c
 const validSort=[...$('#sorting').options].map(o=>o.value)
 order=validSort.includes(p.get('sort'))?p.get('sort'):DEFAULT_ORDER
 view=['cards','table'].includes(p.get('view'))?p.get('view'):(personal.view||'')
 query.value=p.get('q')||'';search=clean(query.value)
 $('#clearQuery').hidden=!query.value
 if(search&&mobile.matches){$('#searchWrap').classList.add('open');$('#showSearch').setAttribute('aria-expanded','true');$('#showSearch').innerHTML=icon('x')}
}
function syncURL(){
 const url=new URL(window.location.href),p=url.searchParams
 urlFields.forEach(k=>p.delete(k))
 if(query.value.trim())p.set('q',query.value.trim())
 if(page!=='all')p.set('page',page)
 if(order!==DEFAULT_ORDER)p.set('sort',order)
 if(view)p.set('view',view)
 for(const [k,v] of Object.entries(criteria))if(v)p.set(k,typeof v==='boolean'?'1':String(v))
 if(url.href!==window.location.href)history.replaceState(history.state,'',url.href)
}
restoreURL()
window.addEventListener('popstate',()=>{restoreURL();render()})
const persist=()=>{try{localStorage.setItem(storage,JSON.stringify({saved:[...saved],seen:[...seen],view}));memoryOnly=false}catch{memoryOnly=true}}
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const toast=(s)=>{const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2500)}
function matches(f,c=criteria){
 return (page==='all'||(page==='seen'?seen:saved).has(f.id))&&
 (!c.big||f.scale>=9)&&(!c.star||f.recommended)&&(!c.real||f.realism>=7)&&(!c.unseen||!seen.has(f.id))&&
 (!c.genre||f.genre===c.genre)&&(!c.director||f.director===c.director)&&(!c.period||f.year>=Number(c.period)&&f.year<Number(c.period)+10)&&
 keys.every(k=>f[k]>=c[k])&&(!search||(exactTitleIndex.has(search)?f.titleSearch.includes(search):search.split(' ').every(w=>f.search.includes(w))))
}
function sorted(){
 const key=order.slice(0,-1), d=order.endsWith('-')?-1:1
 const rows=films.filter(f=>matches(f))
 if(key==='recommendationScore')return rows.sort(recommendationCompare)
 return rows.sort((a,b)=>d*(key==='title'||key==='director'?a[key].localeCompare(b[key],'tr'):(a[key]??-1)-(b[key]??-1))||a.id-b.id)
}
function action(f,type,full=false,hero=false){
 const mark=type==='saved',on=(mark?saved:seen).has(f.id)
 const text=mark?(on?'Listemde':'Listeme ekle'):(on?'İzlendi':'İzledim')
 const hint=mark?(on?'Listemden çıkar':'Listeme ekle'):(on?'İzlendi işaretini kaldır':'İzledim olarak işaretle')
 return `<button data-toggle="${type}" data-id="${f.id}" title="${hint}" aria-label="${escapeText(f.title+' · '+hint)}" aria-pressed="${on}" class="toggle ${type} ${full?'button outline':'icon'}" data-full="${full?1:0}" data-hero="${hero?1:0}">${icon(mark?(hero&&!on?'plus':'mark'):'seen')}${full?text:''}</button>`
}
const controls=(f,full=false)=>`<div class="actions">${action(f,'saved',full)}${action(f,'seen',full)}</div>`
let featureIds=[]
function updateFeatured(){
 const current=featureIds[index];featureIds=films.filter(f=>!seen.has(f.id)).slice(0,3).map(f=>f.id);
 if(!featureIds.length){$('#feature').innerHTML='<h2>Tüm filmler izlendi</h2><p>Arşive göz atabilirsin.</p>';$('#pages').innerHTML='';$('.switcher').hidden=true;$('.backdrops').innerHTML='';return}
 $('.switcher').hidden=false;$('.backdrops').innerHTML=featureIds.map(id=>!get(id).posterMissing?`<img src="${[1,3,10].includes(id)?id+'.webp':get(id).posterPath||'posters/'+id+'.webp'}" alt="" class="${[1,3,10].includes(id)?'':'posterBackdrop'}">`:'<img class="blankBackdrop" alt="">').join('');
 slide(Math.max(0,featureIds.indexOf(current)))
}
let index=0
function slide(n){
 if(!featureIds.length)return
 index=(n+featureIds.length)%featureIds.length
 const f=get(featureIds[index])
 $$('.backdrops img').forEach((img,k)=>img.classList.toggle('current',k===index))
 $('#feature').innerHTML=`<div class="brow"><span>${icon('star')}ÖNE ÇIKAN</span><b></b>${f.year}<em></em>${f.genre}</div>
 <h2>${f.title}</h2><p>${f.story}</p>
 <div class="call"><button class="button accent" data-details="${f.id}">${icon('info')}Film detayları</button>${action(f,'saved',true,true)}</div>`
 $('#pages').innerHTML=featureIds.map((id,i)=>`<button data-slide="${i}" aria-label="${get(id).title}" aria-pressed="${i===index}"></button>`).join('')
}
$('#previous').onclick=()=>slide(index-1)
$('#next').onclick=()=>slide(index+1)
let touch
$('#hero').addEventListener('touchstart',e=>{touch=e.changedTouches[0]},{passive:true})
$('#hero').addEventListener('touchend',e=>{if(!touch)return;let end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)slide(index-Math.sign(dx));touch=null},{passive:true})
function poster(f,detail=false){
 const visual=f.posterMissing?`<span class="poster placeholder-poster" aria-hidden="true"><small>${f.year}</small><b>${escapeText(f.title)}</b></span>`:`<img ${detail?'':'loading="lazy"'} class="poster" width="88" height="132" src="${f.posterPath||'posters/'+f.id+'.webp'}" alt="${detail?escapeText(f.title+' afişi'):''}">`;
 return `<button type="button" class="poster-button" data-poster="${f.id}" aria-label="${escapeText(f.title)} görselini büyüt">${visual}</button>`
}
const star=f=>f.recommended?`<span class="pick" title="Önerilen · ${recommendationText}" role="img" aria-label="Önerilen">${icon('star')}</span>`:''
const score=(f,k)=>`<button type="button" data-score="${k}" class="score ${k}" aria-label="${labels[k]} ${format(f[k])} / 10"><span>${labels[k]}</span><strong>${format(f[k])}</strong><i><u style="width:${f[k]*10}%"></u></i></button>`
const scores=f=>`<div class="scores">${keys.filter(k=>!['imdbRating','aiScore'].includes(k)).map(k=>score(f,k)).join('')}</div>`
const imdbLink=f=>`<a data-imdb="${f.id}" class="imdb-link" href="${f.imdbUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeText(f.title)} IMDb sayfası">IMDb <strong>${format(f.imdbRating)}</strong></a>`
const aiBadge=f=>`<button type="button" data-score="aiScore" class="ai-badge" title="Kadraj AI · editoryal ortalama" aria-label="Kadraj AI puanı ${format(f.aiScore.toFixed(1))} / 10; hesaplamayı göster">AI <strong>${format(f.aiScore.toFixed(1))}</strong></button>`
const ratingPair=f=>`${imdbLink(f)}${aiBadge(f)}`
const heading=k=>{
 const active=order.startsWith(k),desc=order.endsWith('-')
 return `<th scope="col" class="col-${k}" aria-sort="${active?desc?'descending':'ascending':'none'}"><button data-order="${k}">${labels[k]}${active?icon('order',desc?'':'reverse'):''}</button></th>`
}
function table(rows){
 return `<div class="wide-table" tabindex="0" aria-label="Film karşılaştırma tablosu"><table><caption class="sr">Film değerlendirmeleri ve IMDb puanları</caption><thead><tr><th scope="col" class="num">#</th>${heading('title')}${heading('year')}<th scope="col" class="theme">Konu</th>${keys.map(heading).join('')}<th scope="col" class="end"><span class="sr">Liste ve izleme durumu</span></th></tr></thead>
 <tbody>${rows.map((f,i)=>`<tr data-row="${f.id}"><td class="num">${i+1}</td><td class="film"><div class="film-cell">${poster(f)}<button data-details="${f.id}"><span class="cell"><strong>${f.title} ${star(f)}</strong><small><span class="miniYear">${f.year} · </span>${f.genre} · ${f.director}</small></span></button></div></td>
 <td class="col-year">${f.year}</td><td class="theme">${f.theme}</td>${keys.map(k=>`<td class="col-${k}">${k==='imdbRating'?imdbLink(f):k==='aiScore'?aiBadge(f):score(f,k)}</td>`).join('')}<td class="end">${controls(f)}</td></tr>`).join('')}</tbody></table></div>`
}
function cards(rows){
 return `<div class="cards">${rows.map(f=>`<article data-row="${f.id}"><div class="cardtop">${poster(f)}<div class="cardtxt"><button data-details="${f.id}">${f.title} ${star(f)}</button>
 <div class="meta">${f.year} · ${f.genre}</div><p>${f.director} · ${f.directorScore==null?'—':format(f.directorScore.toFixed(2))}</p><p>${f.theme}</p></div>${controls(f)}</div>${scores(f)}<div class="rating-centered">${ratingPair(f)}</div></article>`).join('')}</div>`
}
function activeFilters(){
 const c=criteria, out=[]
 for(let key of ['director','genre','period','big','real','star','unseen',...keys]){
  if(!c[key]) continue
  let label=keys.includes(key)?labels[key]+' '+format(c[key])+'+':key==='period'?c[key]+'–'+(Number(c[key])+9):({big:'Büyük çaplı',real:'Gerçekçi',star:'Önerilenler',unseen:'İzlemediklerim'})[key]||c[key]
  out.push(`<button data-remove="${key}">${label} ${icon('x')}</button>`)
 }
 if(search)out.push(`<button data-clear-search>Arama: ${escapeText(query.value)} ${icon('x')}</button>`)
 if(order!==DEFAULT_ORDER)out.push(`<button data-clear-sort>Sıralama: ${escapeText($('#sorting').selectedOptions[0]?.textContent||order)} ${icon('x')}</button>`)
 const compact=out.length>3; if(!compact)chipsExpanded=false;
 $('#active').innerHTML=(compact?`<button id="chipToggle" aria-expanded="${chipsExpanded}">Aktif filtreler (${out.length}) ${icon('down')}</button>`:'')+(!compact||chipsExpanded?`<div class="individual-chips">${out.join('')}</div>`:'');
 if(compact)$('#chipToggle').onclick=()=>{chipsExpanded=!chipsExpanded;activeFilters();$('#chipToggle')?.focus({preventScroll:true})}
 $('#clearFilters').hidden=!out.length
 $('#directorRanking').classList.toggle('selected',!!c.director)
 $('#filtercount').hidden=!out.length
 $('#filtercount').textContent=out.length
 $$('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',!!c[b.dataset.filter]);b.disabled=page==='seen'&&b.dataset.filter==='unseen'})
}
function updateCounters(){
 $('#nsave').textContent=saved.size||''
 $('#nseen').textContent=seen.size||''
}
function render(){
 syncURL()
 const style=view||(mobile.matches?'cards':'table')
 const rows=sorted()
 $('#hero').hidden=page!=='all'||!!search
 $('#pageTitle').textContent=pageNames[page]
 $('#total').textContent=rows.length+' film'
 $('#sorting').value=order
 $('#sortLabel').textContent=({ 'year+':'En eski','year-':'En yeni','title+':'A–Z','title-':'Z–A' })[order]||labels[order.slice(0,-1)]
 $('.sort').classList.toggle('asc',order.endsWith('+'))
 $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',style===b.dataset.view))
 $$('[data-page]').forEach(b=>b.setAttribute('aria-pressed',page===b.dataset.page))
 activeFilters();updateCounters()
 const emptyTab=(page==='saved'&&!saved.size)||(page==='seen'&&!seen.size)
 const title=emptyTab?(page==='saved'?'Listen henüz boş':'Henüz film işaretlemedin'):'Eşleşen film bulunamadı'
 const desc=emptyTab?(page==='saved'?'İzlemek istediğin filmleri yer imiyle buraya ekleyebilirsin.':'İzlediğin filmleri onay simgesiyle işaretleyebilirsin.'):'Aramayı veya seçtiğin filtreleri değiştirmeyi dene.'
 $('#results').innerHTML=rows.length?(style==='cards'?cards(rows):table(rows)):`<div class="empty">${icon(emptyTab?(page==='saved'?'mark':'seen'):'search')}<h2>${title}</h2><p>${desc}</p><button class="button outline" id="again">${emptyTab?'Arşive dön':'Aramayı ve filtreleri temizle'}</button></div>`
 if(!rows.length)$('#again').onclick=()=>{if(emptyTab)go('all');else resetFilters()}
}
function setSearchMobile(open){
 $('#searchWrap').classList.toggle('open',open)
 $('#showSearch').setAttribute('aria-expanded',open)
 $('#showSearch').innerHTML=icon(open?'x':'search')
 if(open)query.focus()
}
function clearSearch(){
 query.value='';search='';$('#clearQuery').hidden=true
}
function go(p){
 page=p; if(p==='seen')criteria.unseen=false; setSearchMobile(false)
 render();window.scrollTo(0,0);$('.quick').scrollLeft=0
}
function refresh(){
 render()
 const y=$('#catalogue').getBoundingClientRect().top
 if(y<0)window.scrollBy(0,y)
}
function openPanel(html,kind){
 currentMovie=0
 modal.className=kind
 body.innerHTML=html
 if(!modal.open)modal.showModal();modal.scrollTop=0
 document.body.classList.add('open')
}
modal.onclose=()=>{document.body.classList.remove('open');currentMovie=0}
$('#close').onclick=()=>modal.close()
modal.addEventListener('click',e=>{
 if(e.target===modal){
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
 }
})
function details(id){
 const f=get(id)
 openPanel(`<div class="movieTop">${poster(f,true)}<div><div class="meta">${f.year} · ${f.genre}</div><h2 id="dialogTitle">${f.title} ${star(f)}</h2><p>${f.director} · Yönetmen ${f.directorScore==null?'—':format(f.directorScore.toFixed(2))}</p><small>${f.cast}</small></div></div>
 ${scores(f)} <div class="rating-centered">${ratingPair(f)} <span class="ratings-date">29.12.2026</span></div>
 <h3>${f.theme}</h3><p>${f.story}</p><h3>İzlerken</h3><p>${f.note}</p>
 <div class="links"><span>Senaryo içi gerçekçilik: ${format(f.realism)}/10</span>
 <a href="${escapeText(f.src)}" target="_blank" rel="noreferrer noopener">${f.posterMissing?'Film kaynağı (IMDb)':'Afiş kaynağı'}</a></div>${controls(f,true)}`,'detail')
 currentMovie=id
}
function info(){
 openPanel(`<h2 id="dialogTitle">Arşiv hakkında</h2><p>${minYear}–${maxYear} arasından seçilmiş ${films.length} aksiyon, komplo, suç ve casusluk filmi. Yıl sınırı yoktur. Puanlar 10 üzerinden. Yıldızlı filmler öneri koşullarını karşılar. IMDb puanı kullanıcıların değerlendirmesidir, mavi AI puanı Kadraj’ın kendi ortalamasıdır.</p>
 <h3 class="scale">Çap</h3><p>Ekranda gördüğün olayların ne kadar geniş bir alanı ve kaç kişiyi etkilediği. “Büyük çaplı” filtresinin alt sınırı 9 puan.</p>
 <h3 class="action">Aksiyon</h3><p>Çatışmaların, takiplerin ve operasyonların yoğunluğu ile sahnelerin büyüklüğü.</p>
 <h3 class="depth">Alt metin</h3><p>Politik, kişisel ve felsefi temaların, simgelerin ve görsel anlatımın ağırlığı.</p>
 <h3>Önerilenler ve varsayılan sıralama</h3><p>${recommendationText}. Dört koşulu da sağlayan filmler yıldız alır. Varsayılan Öneri uyumu sıralaması önce bu filmleri, ardından diğerlerini AI puanı, çap, aksiyon ve gerçekçiliğin eşit ağırlıklı ortalamasına göre sıralar. Sıralama eşitliğinde AI, sonra gerçekçilik ve IMDb puanı önceliklidir.</p><h3 class="aiScore">Kadraj AI puanı</h3><p>${scoreDefinitions.aiScore} Renkler kriter gruplarını ayırt etmek içindir; AI puanı formülü değişmez.</p><h3>IMDb</h3><p>IMDb film sayfalarındaki 29.12.2026 tarihli kullanıcı puanları; zamanla değişebilir. Kadraj puanları editoryal değerlendirmedir, IMDb alt puanı değildir.</p><h3>Gerçekçilik (senaryo içi)</h3><p>${scoreDefinitions.realism} 9–10: tutarlı neden-sonuç ve karakter davranışları; 7–8: küçük kolaylıklar; 5–6: belirgin mantık boşlukları; 1–4: kendi kurallarıyla sık çelişen anlatım. Gerçekçi filtresi 7 ve üzerini gösterir.</p>
 <h3>Listeler ve görseller</h3><p>Listem ve İzlediklerim bu tarayıcıda saklanır. Öne çıkan üç kapak film temalarından esinlenerek yapay zekâyla hazırlandı. Afiş kaynaklarına film detaylarından ulaşabilirsin. Henüz afişi eklenmemiş filmlerde geçici başlık görseli kullanılır.</p>`,'about')
}
$('#info').onclick=$('#footInfo').onclick=info
function advanced(){
 const c={...criteria}
 const genre=[...new Set(films.map(f=>f.genre))].sort((a,b)=>a.localeCompare(b,'tr'))
 const choose=(key,desc,choices)=>`<label>${desc}<span class="field"><select name="${key}"><option value="">Tümü</option>${choices.map(([val,name])=>`<option value="${val}" ${String(c[key])===String(val)?'selected':''}>${name}</option>`).join('')}</select>${icon('down')}</span></label>`
 openPanel(`<h2 id="dialogTitle">Filtrele</h2><form id="filterForm">
 <div class="fields">${choose('genre','Tür',genre.map(k=>[k,k]))}${choose('period','Dönem',periods.map(y=>[y,y+'–'+(y+9)]))}${choose('director','Yönetmen',[...new Set(films.map(f=>f.director))].sort((a,b)=>a.localeCompare(b,'tr')).map(d=>[d,escapeText(d)]))}</div>
 <h3>En düşük puan</h3>
 ${keys.map(k=>`<label class="range ${k}">${labels[k]}<output id="out-${k}"></output><input name="${k}" type="range" min="0" max="10" step="0.5" value="${c[k]}"></label>`).join('')}
 <div class="boxes">${Object.entries({big:'Büyük çaplı (9+)',real:'Gerçekçi',star:'Önerilenler',unseen:'İzlemediklerim'}).filter(([k])=>page!=='seen'||k!=='unseen').map(([k,v])=>`<label><input type="checkbox" name="${k}" ${c[k]?'checked':''}>${v}</label>`).join('')}</div>
 <div class="bottom"><button id="resetAll" class="button outline" type="button">Sıfırla</button><button id="apply" class="button accent"></button></div>
 </form>`,'filters')
 const form=$('#filterForm')
 const sync=()=>{
  for(let el of form.elements){
   if(!el.name)continue
   c[el.name]=el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value
   if(el.type==='range')$('#out-'+el.name).textContent=c[el.name]?format(c[el.name])+'+':'Tümü'
  }
  const count=films.filter(f=>matches(f,c)).length
  $('#apply').textContent=count+' film göster'
 }
 form.oninput=sync;form.onchange=sync;sync()
 $('#resetAll').onclick=()=>{for(let el of form.elements){if(!el.name)continue;if(el.type==='checkbox')el.checked=false;else el.value=el.type==='range'?'0':''}sync()}
 form.onsubmit=e=>{e.preventDefault();sync();criteria=c;modal.close();refresh()}
}
$('#filterButton').onclick=advanced
function toggleMovie(id,type){
 const f=get(id),set=type==='saved'?saved:seen,add=!set.has(id)
 if(add)set.add(id);else set.delete(id)
 persist()
 updateCounters()
 const focused=document.activeElement
 const buttons=$$('button[data-toggle="'+type+'"][data-id="'+id+'"]')
 buttons.forEach(b=>{
  const replacement=document.createElement('template');replacement.innerHTML=action(f,type,b.dataset.full==='1',b.dataset.hero==='1')
  const next=replacement.content.firstElementChild
  b.replaceWith(next)
  if(focused===b)next.focus({preventScroll:true})
 })
 if(type==='seen')updateFeatured()
 if(page===type||type==='seen'&&criteria.unseen)render()
 if(!modal.open||memoryOnly)toast(memoryOnly?'Tarayıcı kayda izin vermedi. Değişiklik bu oturumda geçerli.':type==='saved'?(add?'Listeme eklendi':'Listemden çıkarıldı'):(add?'İzlendi olarak işaretlendi':'İzlendi işareti kaldırıldı'))
}
document.addEventListener('click',e=>{
 const imdb=e.target.closest('[data-imdb]');if(imdb){e.preventDefault();confirmIMDb(+imdb.dataset.imdb);return}
 const b=e.target.closest('button')
 if(!b){
  if(e.target.closest('a'))return
  const row=e.target.closest('[data-row]');if(row)details(+row.dataset.row)
  return
 }
 const d=b.dataset
 if(d.page)go(d.page)
 else if(d.view){view=d.view;persist();render()}
 else if(d.slide!==undefined)slide(+d.slide)
 else if(d.details)details(+d.details)
 else if(d.poster)showPoster(+d.poster)
 else if(d.score)showScore(d.score)
 else if(d.clearSearch!==undefined){clearSearch();refresh()}
 else if(d.clearSort!==undefined){order=DEFAULT_ORDER;refresh()}
 else if(d.toggle)toggleMovie(+d.id,d.toggle)
 else if(d.filter){criteria[d.filter]=!criteria[d.filter];refresh()}
 else if(d.remove){criteria[d.remove]=blank()[d.remove];refresh()}
 else if(d.order){
  const k=d.order
  order=k+(order.startsWith(k)?order.endsWith('-')?'+':'-':k==='title'?'+':'-')
  render();$('[data-order="'+k+'"]').focus({preventScroll:true})
 }
})
$('#logo').onclick=e=>{e.preventDefault();resetFilters();updateFeatured();go('all')}
function resetFilters(){criteria=blank();order=DEFAULT_ORDER;chipsExpanded=false;clearSearch();refresh()}
$('#clearFilters').onclick=resetFilters
$('#sorting').onchange=e=>{order=e.target.value;refresh()}
$('#showSearch').onclick=()=>{const open=!$('#searchWrap').classList.contains('open');if(!open){clearSearch();render()}setSearchMobile(open)}
query.oninput=()=>{search=clean(query.value);$('#clearQuery').hidden=!query.value;render();if(window.scrollY>0)window.scrollTo(0,0)}
query.onkeydown=e=>{if(e.key==='Enter')query.blur()}
$('#clearQuery').onclick=()=>{clearSearch();render();query.focus()}
document.addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape'&&(search||document.activeElement===query||$('#searchWrap').classList.contains('open'))){clearSearch();render();query.blur();setSearchMobile(false)}
 if(e.target.matches('input,select'))return
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();window.scrollTo(0,0);setSearchMobile(true)}
})
function showDirectors(){
 const entries=Object.entries(directorScores).sort((a,b)=>(b[1].average??-1)-(a[1].average??-1)||a[0].localeCompare(b[0],'tr'))
 openPanel(`<h2 id="dialogTitle">Yönetmenler</h2><p>IMDb'de puanı doğrulanan araştırılmış uzun metraj kurmaca filmler içinden en yüksek puanlı beşinin ortalaması. Bu, tüm kariyerin eksiksiz IMDb sıralaması değildir. Kısa film, dizi, belgesel ve konser kaydı dahil edilmez. Puanlar 29.12.2026 tarihinde derlendi. Arşiv örneklemi etiketli yeni yönetmenlerde yalnızca arşivde doğrulanan filmler kullanıldı.</p><label class="director-search-label" for="directorQuery">Yönetmen ara</label><input id="directorQuery" class="director-search" type="search" placeholder="Yönetmen adı" autocomplete="off"><div class="director-list">${entries.map(([name,d])=>`<article class="director-entry"><div class="director-heading"><h3>${escapeText(name)}</h3><strong>${d.average==null?'—':format(d.average.toFixed(2))}</strong></div><small>${d.films.length}/5 film · ${d.checked} doğrulanmış aday ${d.archiveOnly?'· Arşiv örneklemi':''}</small><ol>${d.films.map(f=>`<li><a href="${f.source}" target="_blank" rel="noopener noreferrer">${escapeText(f.title)} (${f.year})</a> <b>${format(f.rating)}</b></li>`).join('')}</ol>${d.source?`<a href="${d.source}" target="_blank" rel="noopener noreferrer">IMDb kaynağı</a>`:''}<button class="button outline" data-director="${escapeText(name)}">Arşivdeki filmleri</button></article>`).join('')}</div>`,'directors')
 const input=$('#directorQuery');input.addEventListener('input',()=>{const q=clean(input.value);document.querySelectorAll('.director-entry').forEach(el=>{el.hidden=!clean(el.querySelector('h3').textContent).includes(q)})})
}
$('#directorRanking').onclick=showDirectors
document.addEventListener('click',e=>{const b=e.target.closest('[data-director]');if(!b)return;modal.close();criteria.director=b.dataset.director;refresh()})
$('#back').onclick=$('#floatBack').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
window.addEventListener('scroll',()=>{$('#floatBack').hidden=window.scrollY<450},{passive:true})
mobile.addEventListener('change',()=>render())
updateFeatured();render()

const aux=$('#auxDialog'), auxBody=$('#auxBody');
function openAux(html){auxBody.innerHTML=html;if(!aux.open)aux.showModal();aux.scrollTop=0}
$('#auxClose').onclick=()=>aux.close();
aux.addEventListener('click',e=>{if(e.target===aux){const r=aux.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)aux.close()}});
function showScore(k){if(!scoreDefinitions[k])return;openAux(`<h2 id="auxTitle" class="${k}">${labels[k]}</h2><p>${scoreDefinitions[k]}</p>${k==='realism'?'<p><b>9–10:</b> çok tutarlı · <b>7–8:</b> küçük kolaylıklar · <b>5–6:</b> belirgin mantık boşlukları · <b>1–4:</b> sık çelişkiler.</p>':''}<p class="muted">Kadraj editoryal puanı · 10 üzerinden</p>`)}
function showPoster(id){const f=get(id);openAux(`<h2 id="auxTitle">${escapeText(f.title)}</h2>${f.posterMissing?`<div class="large-placeholder"><span>${f.year}</span><strong>${escapeText(f.title)}</strong></div><p>Geçici başlık görseli.</p>`:`<img class="large-poster" src="${f.posterPath||'posters/'+id+'.webp'}" alt="${escapeText(f.title)} afişi">`}`)}
function confirmIMDb(id){const f=get(id);openAux(`<h2 id="auxTitle">IMDb sayfasına geçilsin mi?</h2><p>${escapeText(f.title)} (${f.year}) · IMDb ${format(f.imdbRating)}</p><div class="aux-actions"><button type="button" class="button outline" id="cancelIMDb">Vazgeç</button><a class="button accent" href="${f.imdbUrl}" target="_blank" rel="noopener noreferrer" id="confirmIMDb">IMDb'yi aç</a></div>`);$('#cancelIMDb').onclick=()=>aux.close();$('#confirmIMDb').onclick=()=>aux.close()}
