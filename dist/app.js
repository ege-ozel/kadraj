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
 shuffle:'<path d="M3 7h3c4.8 0 7.2 10 12 10h3m-4-4 4 4-4 4M3 17h3c1.6 0 3-1.1 4.4-3m3.2-4C15 8.2 16.4 7 18 7h3m-4-4 4 4-4 4"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5M5.5 8a7.5 7.5 0 0 1 12.4-2.4L20 12M4 12l2.1 6.4A7.5 7.5 0 0 0 18.5 16"/>',
 film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18m10-18v18M3 8h4m10 0h4M3 16h4m10 0h4M7 12h10"/>'
}
const icon=(name,cls='')=>`<svg aria-hidden="true" class="svg ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${art[name]}</svg>`
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const format=n=>String(n).replace('.',',')
const clean=str=>str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const editorialKeys=['depth','cinema','script']
const DEFAULT_ORDER='recommendationScore-'
const actionRecommendationLimits={aiScore:8,scale:7,action:6,realism:7}
const qualityRecommendationLimits={aiScore:8,realism:7}
const deepRecommendationLimits={aiScore:8,depth:9}
const qualityPages=new Set(['scifi','fantasy'])
const recommendationProfile=(f,p)=>{
 if(p==='deep')return deepRecommendationLimits
 if(qualityPages.has(p))return qualityRecommendationLimits
 if(!p||p==='saved'||p==='seen'){
  if(f?.archiveTags?.some(t=>qualityPages.has(t)))return qualityRecommendationLimits
  if(f?.archiveTags?.includes('deep')&&!f.archiveTags.some(t=>t==='all'||t==='war'))return deepRecommendationLimits
 }
 return actionRecommendationLimits
}
const recommendationText=(p,f,short=false)=>Object.entries(recommendationProfile(f,p)).map(([k,min])=>({aiScore:'Kadraj',scale:'Çap',action:'Aksiyon',realism:'Gerçekçilik',depth:'Alt metin'})[k]+(short?' '+min+'+':' ≥ '+min)).join(' · ')
const isRecommended=(f,p)=>Object.entries(recommendationProfile(f,p)).every(([k,min])=>f[k]>=min)
const recommendationScore=(f,p)=>{const ks=Object.keys(recommendationProfile(f,p));return ks.reduce((sum,k)=>sum+f[k],0)/ks.length}
const recommendationCompare=(a,b)=>Number(isRecommended(b,page))-Number(isRecommended(a,page))||recommendationScore(b,page)-recommendationScore(a,page)||b.aiScore-a.aiScore||b.realism-a.realism||b.imdbRating-a.imdbRating||a.id-b.id
const keys=['scale','action','realism','depth','cinema','script','imdbRating','aiScore']
const labels={scale:'Çap',action:'Aksiyon',depth:'Alt metin',cinema:'Sinematografi',script:'Senaryo',realism:'Gerçekçilik',imdbRating:'IMDb',aiScore:'Kadraj puanı',recommendationScore:'Öneri uyumu',directorScore:'Yönetmen puanı',director:'Yönetmen',title:'Film',year:'Yıl'}
const archiveNames={all:'Aksiyon, Suç & Komplo',war:'Savaş',scifi:'Bilim Kurgu',fantasy:'Fantastik',deep:'Derin Sinema'}
const pageNames={all:'Aksiyon, Suç & Komplo',war:'Savaş filmleri',scifi:'Bilim kurgu filmleri',fantasy:'Fantastik filmler',deep:'Derin Sinema',saved:'Listem',seen:'İzlediklerim'}
const isArchivePage=p=>Object.hasOwn(archiveNames,p)
const inArchive=(f,p)=>p==='all'?(f.archiveTags.length===0||f.archiveTags.includes('all')):f.archiveTags.includes(p)
const get=id=>films[id-1]
const minYear=Math.min(...films.map(f=>f.year)), maxYear=Math.max(...films.map(f=>f.year))
const periods=[...new Set(films.map(f=>Math.floor(f.year/10)*10))].sort((a,b)=>a-b)
const scoreDefinitions={aiScore:'Kadraj puanı, alt metin, sinematografi ve senaryonun eşit ağırlıklı ortalamasıdır. Çap, aksiyon, gerçekçilik ve IMDb bu ortalamaya dahil değildir.',scale:'Olayların coğrafi, toplumsal ve kurumsal etki alanı.',action:'Aksiyonun yoğunluğu, çeşitliliği ve sahne ölçeği.',depth:'Politik, kişisel ve felsefi alt metinlerin derinliği.',cinema:'Kadraj, ışık, renk, kamera hareketleri ve görsel anlatımın niteliği.',script:'Dramatik yapı, karakter gelişimi, diyalog, tempo ve anlatımın niteliği.',realism:'Filmin kendi kurduğu dünya içinde olayların neden-sonuç ilişkisi, karakterlerin motivasyonları, kuralların sürekliliği ve sonuçların inandırıcılığı. Gerçek hayatta mümkün olup olmaması puanlanmaz.'}
films.forEach(f=>{f.archiveTags=archiveTagsById[f.id]||[];Object.assign(f,imdbRatings[f.id]);[f.cinema,f.script,f.realism]=editorialRatings[f.id-1];f.directorScore=directorScores[f.director]?.average??null;f.aiScore=Math.round(editorialKeys.reduce((sum,k)=>sum+f[k],0)/editorialKeys.length*10)/10;f.recommended=isRecommended(f);f.recommendationScore=recommendationScore(f);f.titleSearch=clean([f.title,f.alias].join(' '));f.peopleSearch=clean([f.director,f.cast].join(' '));f.search=clean([f.title,f.year,f.director,f.alias,f.cast,f.genre,f.theme,f.story,f.note].join(' '))})
const archiveCounts=Object.fromEntries(Object.keys(archiveNames).map(p=>[p,films.filter(f=>inArchive(f,p)).length]))
const exactTitleIndex=new Map()
for(const f of films){
 for(const t of [f.title,...(f.alias||'').split('|')].map(clean).filter(Boolean)){
  if(!exactTitleIndex.has(t))exactTitleIndex.set(t,new Set())
  exactTitleIndex.get(t).add(f.id)
 }
}
const mobile=matchMedia('(max-width: 720px)')
const storage='kadraj.1'
const PAGE_SIZE=16, SEARCH_DELAY=300, MIN_SEARCH=2
let personal={}, memoryOnly=false, lastStored=''
try{
 lastStored=localStorage.getItem(storage)||''
 const parsed=JSON.parse(lastStored||'{}')
 if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))personal=parsed
}catch{memoryOnly=true}
const validIds=ids=>Array.isArray(ids)?ids.filter(id=>Number.isInteger(id)&&!!get(id)):[]
const saved=new Set(validIds(personal.saved)), seen=new Set(validIds(personal.seen))
const blank=()=>({big:false,real:false,star:false,unseen:false,genre:'',director:'',period:'',scale:0,action:0,depth:0,cinema:0,script:0,realism:0,imdbRating:0,aiScore:0})
const validPage=p=>p==='other'?'all':Object.hasOwn(pageNames,p)&&(!isArchivePage(p)||p==='all'||archiveCounts[p]>0)?p:'all'
let chipsExpanded=false, searchTimer=0, composing=false
let criteria=blank(), page='all', order=DEFAULT_ORDER, view='', appliedQuery='', search='', resultPage=1, currentMovie=0
const query=$('#query'),modal=$('#modal'), body=$('#modalBody')
const urlFields=['q','page','p','sort','view',...Object.keys(blank())]
const validOrders=new Set([...$('#sorting').options].map(o=>o.value))
const genres=new Set(films.map(f=>f.genre)), directors=new Set(films.map(f=>f.director))
const collectionStates=personal.collections&&typeof personal.collections==='object'&&!Array.isArray(personal.collections)?personal.collections:{}
const sortCache=new Map(), resultsCache=new Map()
function cancelSearch(){clearTimeout(searchTimer);searchTimer=0}
function updateSearchHint(){
 $('#clearQuery').hidden=!query.value
 const short=!!query.value.trim()&&clean(query.value).length<MIN_SEARCH
 $('#searchStatus').hidden=!short
 $('#searchStatus').textContent=short?'En az 2 karakter yaz.':''
}
function snapshot(){
 return {q:appliedQuery,sort:order,view,p:resultPage,...criteria}
}
function useState(p,state){
 page=validPage(p)
 const read=k=>state instanceof URLSearchParams?state.get(k):state?.[k]
 const c=blank()
 for(const k of Object.keys(c)){
  const v=read(k)
  if(typeof c[k]==='boolean')c[k]=v===true||v==='1'||v==='true'
  else if(typeof c[k]==='number'){const n=Number(v);c[k]=Number.isFinite(n)?Math.max(0,Math.min(10,n)):0}
  else c[k]=typeof v==='string'?v:''
 }
 if(c.genre&&!genres.has(c.genre))c.genre=''
 if(c.director&&!directors.has(c.director))c.director=''
 if(c.period&&!periods.includes(Number(c.period)))c.period=''
 if(page==='seen')c.unseen=false
 criteria=c
 order=validOrders.has(read('sort'))?read('sort'):DEFAULT_ORDER
 view=['cards','table'].includes(read('view'))?read('view'):['cards','table'].includes(personal.view)?personal.view:''
 const q=typeof read('q')==='string'?read('q').trim().slice(0,160):''
 appliedQuery=clean(q).length>=MIN_SEARCH?q:''
 search=clean(appliedQuery);query.value=appliedQuery
 const n=Number(read('p'));resultPage=Number.isSafeInteger(n)&&n>0?n:1
 chipsExpanded=false;updateSearchHint()
}
function restoreURL(){
 cancelSearch()
 const p=new URLSearchParams(window.location.search)
 const explicit=urlFields.some(k=>p.has(k))
 const selected=explicit?validPage(p.get('page')):validPage(personal.lastPage||'all')
 useState(selected,explicit?p:collectionStates[selected]||{})
}
function syncURL(push=false){
 const url=new URL(window.location.href),p=url.searchParams
 urlFields.forEach(k=>p.delete(k))
 p.set('page',page)
 if(appliedQuery)p.set('q',appliedQuery)
 if(resultPage>1)p.set('p',String(resultPage))
 if(order!==DEFAULT_ORDER)p.set('sort',order)
 if(view)p.set('view',view)
 for(const [k,v] of Object.entries(criteria))if(v)p.set(k,typeof v==='boolean'?'1':String(v))
 if(url.href!==window.location.href)history[push?'pushState':'replaceState'](history.state,'',url.href)
}
function persist(){
 collectionStates[page]=snapshot()
 if(isArchivePage(page))personal.lastArchive=page
 personal={...personal,saved:[...saved],seen:[...seen],view,lastPage:page,collections:collectionStates}
 try{
  const encoded=JSON.stringify(personal)
  if(encoded!==lastStored){localStorage.setItem(storage,encoded);lastStored=encoded}
  memoryOnly=false
 }catch{memoryOnly=true}
}
restoreURL()
window.addEventListener('popstate',()=>{closeGenreMenu();restoreURL();render()})
window.addEventListener('storage',e=>{
 if(e.key!==storage||!e.newValue)return
 try{
  const p=JSON.parse(e.newValue)
  if(!p||typeof p!=='object')return
  lastStored=e.newValue
  saved.clear();validIds(p.saved).forEach(id=>saved.add(id))
  seen.clear();validIds(p.seen).forEach(id=>seen.add(id))
  if(p.collections&&typeof p.collections==='object')for(const k of Object.keys(pageNames))if(k!==page&&p.collections[k])collectionStates[k]=p.collections[k]
  resultsCache.clear();render({persistState:false})
 }catch{}
})
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const genreText=f=>[...f.archiveTags.filter(t=>t!=='all'&&t!=='deep').map(t=>archiveNames[t]),f.genre].filter((v,i,a)=>a.indexOf(v)===i).join(' · ')
const localTitle=f=>f.titleTR&&clean(f.titleTR)!==clean(f.title)?`<span class="local-title" lang="tr">${escapeText(f.titleTR)}</span>`:''
const toast=(s)=>{const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2500)}
const inScope=(f,p=page)=>isArchivePage(p)?inArchive(f,p):(p==='seen'?seen:saved).has(f.id)
function matches(f,c=criteria,words=search.split(' '),scope=page){
 return inScope(f,scope)&&
 (!c.big||f.scale>=9)&&(!c.star||isRecommended(f,scope))&&(!c.real||f.realism>=7)&&(!c.unseen||!seen.has(f.id))&&
 (!c.genre||f.genre===c.genre)&&(!c.director||f.director===c.director)&&(!c.period||f.year>=Number(c.period)&&f.year<Number(c.period)+10)&&
 keys.every(k=>!c[k]||f[k]>=c[k])&&(!search||(exactTitleIndex.has(search)?f.titleSearch.includes(search):words.every(w=>f.search.includes(w))))
}
function orderedArchive(){
 const cacheKey=order===DEFAULT_ORDER?page+'|'+order:order
 if(sortCache.has(cacheKey))return sortCache.get(cacheKey)
 const key=order.slice(0,-1),d=order.endsWith('-')?-1:1,rows=films.slice()
 if(key==='recommendationScore')rows.sort(recommendationCompare)
 else rows.sort((a,b)=>d*(key==='title'||key==='director'?a[key].localeCompare(b[key],'tr'):(a[key]??-1)-(b[key]??-1))||a.id-b.id)
 sortCache.set(cacheKey,rows);return rows
}
function sorted(){
 const signature=JSON.stringify([page,order,search,criteria])
 if(resultsCache.has(signature))return resultsCache.get(signature)
 const words=search.split(' '),rows=orderedArchive().filter(f=>matches(f,criteria,words))
 if(search&&order===DEFAULT_ORDER){
  const exact=exactTitleIndex.get(search)
  const rank=f=>exact?.has(f.id)?0:f.titleSearch.includes(search)?1:words.every(w=>f.titleSearch.includes(w))?2:words.every(w=>f.peopleSearch.includes(w))?3:4
  const ranks=new Map(rows.map(f=>[f.id,rank(f)]))
  rows.sort((a,b)=>ranks.get(a.id)-ranks.get(b.id)||recommendationCompare(a,b))
 }
 if(resultsCache.size>=32)resultsCache.delete(resultsCache.keys().next().value)
 resultsCache.set(signature,rows);return rows
}
function action(f,type,full=false,hero=false){
 const mark=type==='saved',on=(mark?saved:seen).has(f.id)
 const text=mark?(on?'Listemde':'Listeme ekle'):(on?'İzlendi':'İzledim')
 const hint=mark?(on?'Listemden çıkar':'Listeme ekle'):(on?'İzlendi işaretini kaldır':'İzledim olarak işaretle')
 return `<button data-toggle="${type}" data-id="${f.id}" title="${hint}" aria-label="${escapeText(f.title+' · '+hint)}" aria-pressed="${on}" class="toggle ${type} ${full?'button outline':'icon'}" data-full="${full?1:0}" data-hero="${hero?1:0}">${icon(mark?(hero&&!on?'plus':'mark'):'seen')}${full?text:''}</button>`
}
const controls=(f,full=false)=>`<div class="actions">${action(f,'saved',full)}${action(f,'seen',full)}</div>`
let discoveryId=0
const discoveries=personal.discoveries&&typeof personal.discoveries==='object'?personal.discoveries:{}
if(!discoveries.all&&personal.discovery)discoveries.all=personal.discovery
const localDate=()=>new Date().toLocaleDateString('sv-SE')
function discoveryPool(){
 const unseen=films.filter(f=>inArchive(f,page)&&!seen.has(f.id))
 const recommended=unseen.filter(f=>isRecommended(f,page))
 return recommended.length?recommended:unseen
}
function updateDiscovery(force=false){
 const area=$('#discover'),pool=discoveryPool()
 const show=isArchivePage(page)&&!search&&order===DEFAULT_ORDER&&resultPage===1&&!Object.values(criteria).some(Boolean)&&pool.length>0
 area.hidden=!show
 if(!show)return
 const previous=discoveries[page]||{}
 discoveryId=Number(previous.id)||0
 const date=localDate(),current=get(discoveryId)
 if(force||previous.date!==date||!current||!pool.some(f=>f.id===current.id)){
  const history=validIds(previous.recent)
  let choices=pool.filter(f=>f.id!==discoveryId&&!saved.has(f.id)&&!history.includes(f.id))
  if(!choices.length)choices=pool.filter(f=>f.id!==discoveryId&&!history.includes(f.id))
  if(!choices.length)choices=pool.filter(f=>f.id!==discoveryId)
  if(!choices.length)choices=pool
  discoveryId=choices[Math.floor(Math.random()*choices.length)].id
  discoveries[page]={id:discoveryId,date,recent:[...history.filter(id=>id!==discoveryId),discoveryId].slice(-40)}
  personal.discoveries=discoveries
 }
 const f=get(discoveryId)
 $('#discoverFilm').innerHTML=`<button type="button" class="discover-main" data-details="${f.id}" aria-label="${escapeText(f.title)} · Film detayları">${posterImage(f)}<span class="discover-info"><span class="discover-label">${icon('star')} KEŞFET</span><span class="discover-title">${escapeText(f.title)}${localTitle(f)}</span><span class="discover-meta">${f.year} · ${escapeText(f.genre)} · <span class="discover-kadraj" aria-label="Kadraj puanı ${scoreValue(f,'aiScore')}">${kadrajMark()} ${scoreValue(f,'aiScore')}</span></span></span></button>`+action(f,'saved')
 $('#shuffleFilm').disabled=pool.length<2
}
$('#shuffleFilm').onclick=()=>{updateDiscovery(true);persist()}
// Exact IMDb IDs avoid ambiguous titles and remakes. Keep bundled posters first.
const failedLocalPosters=new Set(),failedRemotePosters=new Set()
function remotePosterURL(f){
 return /^tt\d{7,10}$/.test(f.imdbId||'')?'https://images.metahub.space/poster/medium/'+f.imdbId+'/img':''
}
function posterURL(f){
 if(!f.posterMissing&&!failedLocalPosters.has(f.id))return f.posterPath||'posters/'+f.id+'.webp'
 return failedRemotePosters.has(f.id)?'':remotePosterURL(f)
}
function posterPlaceholder(f){return `<span class="poster placeholder-poster" aria-hidden="true"><small>${f.year}</small><b>${escapeText(f.title)}</b></span>`}
function posterImage(f,detail=false,large=false){
 const src=posterURL(f)
 if(!src)return large?`<div><div class="large-placeholder"><span>${f.year}</span><strong>${escapeText(f.title)}</strong></div><p>Afiş şu anda yüklenemedi. <a href="${escapeText(f.imdbUrl)}" target="_blank" rel="noopener noreferrer">IMDb sayfası</a></p></div>`:posterPlaceholder(f)
 const remote=src===remotePosterURL(f)
 return `<img ${!detail&&!large?'loading="lazy" ':''}decoding="async" ${remote?'referrerpolicy="no-referrer" ':''}data-poster-film="${f.id}" data-poster-provider="${remote?'metahub':'local'}" data-poster-large="${large?1:0}" class="${large?'large-poster':'poster'}" ${large?'':'width="88" height="132"'} src="${escapeText(src)}" alt="${detail||large?escapeText(f.title+' afişi'):''}">`
}
function poster(f,detail=false){
 return `<button type="button" class="poster-button" data-poster="${f.id}" aria-label="${escapeText(f.title)} görselini büyüt">${posterImage(f,detail)}</button>`
}
// A failed image retries via the remote provider once; no persistent failure cache.
document.addEventListener('error',e=>{
 const img=e.target
 if(img.tagName!=='IMG'||!img.dataset.posterFilm)return
 const f=get(Number(img.dataset.posterFilm));if(!f)return
 if(img.dataset.posterProvider==='metahub')failedRemotePosters.add(f.id)
 else failedLocalPosters.add(f.id)
 const template=document.createElement('template')
 template.innerHTML=posterImage(f,Boolean(img.alt),img.dataset.posterLarge==='1')
 img.replaceWith(template.content)
},true)
const star=f=>isRecommended(f,page)?`<span class="pick" title="Önerilen · ${recommendationText(page,f)}" role="img" aria-label="Önerilen">${icon('star')}</span>`:''
const kadrajMark=()=>'<svg class="kadraj-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false" fill="currentColor"><path d="M2 9.2Q1 5.7 4 5L10 3.8 7 11 2.6 12ZM13.4 3.2 21 1.7 18 9 10.4 10.4ZM24.4 1.1 28.7.3Q31-.1 31.6 2.4L32.4 6.1 21.5 8.3Z" transform="translate(0 .7)"/><path fill-rule="evenodd" d="M3 14H34V29A5 5 0 0 1 29 34H8A5 5 0 0 1 3 29ZM15 18.7V29.3L24 24Z"/></svg>'
const reasonKeys=keys.slice(0,6)
const reasonFor=(f,k)=>ratingReasons[f.id-1]?.[reasonKeys.indexOf(k)]||''
const provisionalRating=f=>[114,115].includes(f.id)
const scoreValue=(f,k)=>format(k==='aiScore'?f[k].toFixed(1):f[k])
const score=(f,k)=>`<button type="button" data-score="${k}" data-score-film="${f.id}" class="score ${k}" title="${labels[k]} · puan gerekçesi" aria-label="${escapeText(f.title)} · ${labels[k]} ${format(f[k])} / 10; gerekçeyi aç"><span>${labels[k]}</span><strong>${format(f[k])}</strong><i><u style="width:${f[k]*10}%"></u></i></button>`
const scores=f=>`<div class="scores">${keys.filter(k=>!['imdbRating','aiScore'].includes(k)).map(k=>score(f,k)).join('')}</div>`
const imdbLink=f=>`<a data-imdb="${f.id}" class="imdb-link" href="${f.imdbUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeText(f.title)} · IMDb ${format(f.imdbRating)} / 10; IMDb sayfası"><span class="imdb-wordmark" aria-hidden="true">IMDb</span><strong>${format(f.imdbRating)}</strong></a>`
const aiBadge=f=>`<button type="button" data-score="aiScore" data-score-film="${f.id}" class="ai-badge" title="Kadraj puanı · üç kriterin ortalaması" aria-label="${escapeText(f.title)} · Kadraj puanı ${scoreValue(f,'aiScore')} / 10; gerekçeyi ve hesaplamayı göster">${kadrajMark()}<strong>${scoreValue(f,'aiScore')}</strong></button>`
const ratingPair=f=>`${imdbLink(f)}${aiBadge(f)}`
function directorBadge(value,name=''){
 const tier=value==null?'unrated':value<7?'low':value<8?'mid':'high'
 const number=value==null?'—':format(value.toFixed(2)),label=value==null?'Yönetmen puanı yok':'Yönetmen puanı '+number+' / 10'
 const cls='director-rating director-'+tier
 return name?`<button type="button" class="${cls}" data-director-info="${escapeText(name)}" aria-label="${escapeText(name)} · ${label}; hesaplamayı göster" title="${label} · Ayrıntılar">${number}</button>`:`<span class="${cls}" title="${label}">${number}</span>`
}
const heading=k=>{
 const active=order.startsWith(k),desc=order.endsWith('-')
 return `<th scope="col" class="col-${k}" aria-sort="${active?desc?'descending':'ascending':'none'}"><button data-order="${k}">${labels[k]}${active?icon('order',desc?'':'reverse'):''}</button></th>`
}
function table(rows,offset=0){
 return `<div class="wide-table" tabindex="0" aria-label="Film karşılaştırma tablosu"><table><caption class="sr">Film değerlendirmeleri ve IMDb puanları</caption><thead><tr><th scope="col" class="num">#</th>${heading('title')}${heading('year')}<th scope="col" class="theme">Konu</th>${keys.map(heading).join('')}<th scope="col" class="end"><span class="sr">Liste ve izleme durumu</span></th></tr></thead>
 <tbody>${rows.map((f,i)=>`<tr data-row="${f.id}"><td class="num">${offset+i+1}</td><td class="film"><div class="film-cell">${poster(f)}<div class="cell"><button type="button" class="film-title" data-details="${f.id}"><strong>${escapeText(f.title)} ${star(f)}</strong>${localTitle(f)}</button><small><span class="miniYear">${f.year} · </span>${escapeText(isArchivePage(page)?f.genre:genreText(f))} · ${escapeText(f.director)} ${directorBadge(f.directorScore,f.director)}</small></div></div></td>
 <td class="col-year">${f.year}</td><td class="theme">${f.theme}</td>${keys.map(k=>`<td class="col-${k}">${k==='imdbRating'?imdbLink(f):k==='aiScore'?aiBadge(f):score(f,k)}</td>`).join('')}<td class="end">${controls(f)}</td></tr>`).join('')}</tbody></table></div>`
}
function cards(rows){
 return `<div class="cards">${rows.map(f=>`<article data-row="${f.id}"><div class="cardtop">${poster(f)}<div class="cardtxt"><button type="button" class="film-title" data-details="${f.id}">${escapeText(f.title)} ${star(f)}${localTitle(f)}</button>
 <div class="meta">${f.year} · ${escapeText(isArchivePage(page)?f.genre:genreText(f))}</div><p>${f.director} ${directorBadge(f.directorScore,f.director)}</p><p>${f.theme}</p></div>${controls(f)}</div>${scores(f)}<div class="rating-centered">${ratingPair(f)}</div></article>`).join('')}</div>`
}
function activeFilters(){
 const c=criteria, out=[]
 for(let key of ['director','genre','period','big','real','star','unseen',...keys]){
  if(!c[key]) continue
  let label=keys.includes(key)?labels[key]+' '+format(c[key])+'+':key==='period'?c[key]+'–'+(Number(c[key])+9):({big:'Büyük çaplı',real:'Gerçekçi',star:'Önerilenler',unseen:'İzlemediklerim'})[key]||c[key]
  out.push(`<button data-remove="${key}">${label} ${icon('x')}</button>`)
 }
 if(search)out.push(`<button data-clear-search>Arama: ${escapeText(appliedQuery)} ${icon('x')}</button>`)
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
 $('#savedCount').textContent=saved.size||''
}
function paginationMarkup(total){
 const pages=Math.max(1,Math.ceil(total/PAGE_SIZE))
 const first=(resultPage-1)*PAGE_SIZE+1,last=Math.min(resultPage*PAGE_SIZE,total)
 return '<span class="page-range">'+first+'–'+last+' / '+total+'</span><div class="page-controls">'+
  '<button type="button" class="page-arrow" data-paginate="'+(resultPage-1)+'" aria-label="Önceki sayfa" '+(resultPage===1?'disabled':'')+'>'+icon('left')+'</button>'+
  '<label class="page-select"><select data-page-select aria-label="Sayfaya git">'+Array.from({length:pages},(_,i)=>'<option value="'+(i+1)+'" '+(i+1===resultPage?'selected':'')+'>'+(i+1)+' / '+pages+'</option>').join('')+'</select>'+icon('down')+'</label>'+
  '<button type="button" class="page-arrow" data-paginate="'+(resultPage+1)+'" aria-label="Sonraki sayfa" '+(resultPage===pages?'disabled':'')+'>'+icon('right')+'</button></div>'
}
function renderOtherArchives(){
 const target=$('#otherArchives')
 const others=search&&isArchivePage(page)?Object.keys(archiveNames).filter(p=>p!==page&&archiveCounts[p]).map(p=>[p,films.filter(f=>matches(f,blank(),search.split(' '),p)).length]).filter(([,n])=>n>0):[]
 target.hidden=!others.length
 target.innerHTML=others.length?`<span>Diğer arşivlerde:</span>${others.map(([p,n])=>`<button type="button" data-search-page="${p}">${archiveNames[p]} <b>${n}</b> ${icon('right')}</button>`).join('')}`:''
}
function render({push=false,persistState=true,keepTableScroll=false}={}){
 const style=view||(mobile.matches?'cards':'table'),rows=sorted()
 const pages=Math.max(1,Math.ceil(rows.length/PAGE_SIZE))
 resultPage=Math.max(1,Math.min(resultPage,pages))
 const offset=(resultPage-1)*PAGE_SIZE,visible=rows.slice(offset,offset+PAGE_SIZE)
 const left=keepTableScroll?$('.wide-table')?.scrollLeft||0:0
 updateDiscovery()
 syncURL(push)
 $('#pageTitle').textContent=pageNames[page]
 $('#total').textContent=rows.length+' film'
 $('#sorting').value=order
 $('#sortLabel').textContent=({ 'year+':'En eski','year-':'En yeni','title+':'A–Z','title-':'Z–A' })[order]||labels[order.slice(0,-1)]
 $('.sort').classList.toggle('asc',order.endsWith('+'))
 $('#sortButton').setAttribute('data-sort-key',order.slice(0,-1))
 $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',style===b.dataset.view))
 $$('.topinner nav [data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===(isArchivePage(page)?'all':'saved')))
 $('#archiveSections').hidden=!isArchivePage(page)
 if(isArchivePage(page)){
  $('#genreLabel').textContent=archiveNames[page]
  $('#genreCount').textContent=archiveCounts[page]+' film'
 }else closeGenreMenu()
 const help= $('#recommendationHelp'),recText=isArchivePage(page)?recommendationText(page,null,true):'Koleksiyonuna göre değerlendirilir'
 help.innerHTML=icon('info')+'<span><b>Öneri koşulları</b> · '+recText+'</span>'+icon('right')
 const starFilter=$('[data-filter="star"]');starFilter.setAttribute('title',recText)
 $$('[data-archive-page]').forEach(b=>{const key=b.dataset.archivePage;b.hidden=key!=='all'&&!archiveCounts[key];b.setAttribute('aria-pressed',key===page);b.querySelector('small').textContent=archiveCounts[key]})
 $('#listViews').hidden=isArchivePage(page)
 $$('[data-list-page]').forEach(b=>b.setAttribute('aria-pressed',page===b.dataset.listPage))
 activeFilters();updateCounters();renderOtherArchives()
 const emptyTab=(page==='saved'&&!saved.size)||(page==='seen'&&!seen.size)
 const title=emptyTab?(page==='saved'?'Listen henüz boş':'Henüz film işaretlemedin'):'Eşleşen film bulunamadı'
 const desc=emptyTab?(page==='saved'?'İzlemek istediğin filmleri yer imiyle buraya ekleyebilirsin.':'İzlediğin filmleri onay simgesiyle işaretleyebilirsin.'):'Aramayı veya seçtiğin filtreleri değiştirmeyi dene.'
 $('#results').innerHTML=rows.length?(style==='cards'?cards(visible):table(visible,offset)):'<div class="empty">'+icon(emptyTab?(page==='saved'?'mark':'seen'):'search')+'<h2>'+title+'</h2><p>'+desc+'</p><button class="button outline" id="again">'+(emptyTab?'Arşive dön':'Aramayı ve filtreleri temizle')+'</button></div>'
 if(keepTableScroll&&$('.wide-table'))$('.wide-table').scrollLeft=left
 for(const el of [$('#paginationTop'),$('#paginationBottom')]){
  el.hidden=pages<=1
  el.innerHTML=pages>1?paginationMarkup(rows.length):''
 }
 if(!rows.length)$('#again').onclick=()=>{if(emptyTab)go('all');else resetFilters()}
 if(persistState)persist()
}
function changeResultPage(n,trigger){
 const max=Math.max(1,Math.ceil(sorted().length/PAGE_SIZE))
 const next=Math.min(max,Math.max(1,Math.trunc(Number(n))||1))
 if(next===resultPage)return
 const fromBottom=trigger?.closest('#paginationBottom')
 const keyboard=trigger===document.activeElement
 resultPage=next
 render({push:true,keepTableScroll:true})
 if(fromBottom||$('#paginationTop').getBoundingClientRect().top<0)$('#paginationTop').scrollIntoView({block:'start',behavior:'auto'})
 if(keyboard)$('#paginationTop [data-page-select]')?.focus({preventScroll:true})
}
function clearSearch(){
 cancelSearch();query.value='';appliedQuery='';search='';resultPage=1;updateSearchHint()
}
function commitSearch(){
 cancelSearch()
 const raw=query.value.trim().slice(0,160),normalized=clean(raw)
 const next=normalized.length>=MIN_SEARCH?normalized:''
 const nextRaw=next?raw:''
 updateSearchHint()
 if(search===next&&appliedQuery===nextRaw)return
 search=next;appliedQuery=nextRaw;resultPage=1;chipsExpanded=false
 render()
 if($('#catalogue').getBoundingClientRect().top<0)window.scrollTo(0,0)
}
function scheduleSearch(){
 updateSearchHint();cancelSearch()
 if(composing)return
 if(clean(query.value).length<MIN_SEARCH){commitSearch();return}
 searchTimer=setTimeout(commitSearch,SEARCH_DELAY)
}
function setGenreMenu(open,focus=false){
 const trigger=$('#genreToggle'),options=$('#genreOptions')
 options.hidden=!open
 trigger.setAttribute('aria-expanded',String(open))
 if(focus){
  if(open)($('[data-archive-page="'+page+'"]')||$('[data-archive-page="all"]'))?.focus({preventScroll:true})
  else trigger.focus({preventScroll:true})
 }
}
function closeGenreMenu(focus=false){setGenreMenu(false,focus)}
$('#genreToggle').onclick=()=>setGenreMenu($('#genreOptions').hidden)
$('#genreToggle').onkeydown=e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setGenreMenu(true,true)}
}
$('#genreOptions').onkeydown=e=>{
 if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return
 const options=$$('[data-archive-page]').filter(b=>!b.hidden)
 if(!options.length)return
 e.preventDefault()
 const i=options.indexOf(document.activeElement)
 options[e.key==='Home'?0:e.key==='End'?options.length-1:(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length]?.focus({preventScroll:true})
}
function go(p,carrySearch=false){
 closeGenreMenu();cancelSearch();persist()
 const next=validPage(p)
 if(next===page)return
 const previousQuery=appliedQuery
 useState(next,carrySearch?{...blank(),q:previousQuery,view,sort:DEFAULT_ORDER,p:1}:collectionStates[next]||{})
 render({push:true});window.scrollTo(0,0);$('.quick').scrollLeft=0
}
function refresh(){
 resultPage=1;render()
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
modal.onclose=()=>{document.body.classList.remove('open');currentMovie=0;$('#sortButton').setAttribute('aria-expanded','false')}
$('#close').onclick=()=>modal.close()
modal.addEventListener('click',e=>{
 if(e.target===modal){
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
 }
})
function reasonRow(f,k){
 const why=reasonFor(f,k)
 return `<div class="reason-item ${k}"><div class="reason-head"><span>${labels[k]}</span><strong>${scoreValue(f,k)}<small>/10</small></strong></div><p>${escapeText(why)}.</p></div>`
}
function ratingRationales(f){
 return `<section class="rating-reasons" aria-label="Puan gerekçeleri"><h3>Puan gerekçeleri</h3>${provisionalRating(f)?'<p class="rating-notice">Geçici editoryal değerlendirme; doğrulandıkça güncellenebilir.</p>':''}<div class="reason-group"><h4>Film özellikleri <small>Ortalamaya dahil değil</small></h4><div class="reason-grid">${reasonKeys.slice(0,3).map(k=>reasonRow(f,k)).join('')}</div></div><div class="reason-group editorial"><h4>${kadrajMark()} Kadraj puanını oluşturanlar</h4><div class="reason-grid">${editorialKeys.map(k=>reasonRow(f,k)).join('')}</div></div></section>`
}
function details(id){
 const f=get(id)
 openPanel(`<div class="movieTop">${poster(f,true)}<div><div class="meta">${f.year} · ${escapeText(genreText(f))}</div><h2 id="dialogTitle">${escapeText(f.title)} ${star(f)}${localTitle(f)}</h2><p>${f.director} ${directorBadge(f.directorScore,f.director)}</p><small>${f.cast}</small></div></div>
 <div class="rating-centered detail-ratings">${ratingPair(f)} <span class="ratings-date">IMDb · ${escapeText(f.imdbDate||'29.12.2026')}</span></div>
 <h3>${escapeText(f.theme)}</h3><p>${escapeText(f.story)}</p>
 ${ratingRationales(f)}
 <h3>İzlerken</h3><p>${escapeText(ratingWatchNotes[f.id]||f.note)}</p>
 <div class="links">
 <a href="${escapeText(f.src)}" target="_blank" rel="noreferrer noopener">${f.posterMissing?'Film kaynağı (IMDb)':'Afiş kaynağı'}</a>${f.posterMissing&&remotePosterURL(f)?` · <a href="${escapeText(remotePosterURL(f))}" target="_blank" rel="noreferrer noopener">Afiş (MetaHub)</a>`:''}</div>${controls(f,true)}`,'detail')
 currentMovie=id
}
function info(){
 openPanel(`<h2 id="dialogTitle">Arşiv hakkında</h2><p>${minYear}–${maxYear} arasından seçilmiş ${films.length} film. Yıl sınırı yoktur. Puanlar 10 üzerinden. Yıldızlı filmler öneri koşullarını karşılar. IMDb puanı kullanıcıların değerlendirmesidir, turuncu Kadraj puanı Kadraj’ın editoryal ortalamasıdır. Puan gerekçeleri, her filmin mevcut özeti, önceki editoryal notları ve bilinen anlatı özelliklerine dayanan kısa yorumlardır; yeni bir sahne sahne doğrulama değildir.</p>
 <h3>Arşiv türleri</h3><p>Aksiyon, Suç &amp; Komplo ilk seçkimizi korur: casusluk, siyasi gerilim, suç, kuşatma ve operasyon. Savaşın merkezde olduğu filmler Savaş koleksiyonunda kalır. Bilim Kurgu, bilimsel veya teknolojik bir fikre dayanan filmleri; Fantastik, doğaüstü dünyaları içerir. Derin Sinema ise türden bağımsız, fikir yoğunluğu, özgün sinema dili ve güçlü anlatımıyla öne çıkan yapımların editoryal seçkisidir. Bilim kurgu, savaş ve fantastik filmler ilk koleksiyona karışmaz; Derin Sinema diğer türlerle örtüşebilir. Listem ve İzlediklerim tüm türleri birlikte saklar.</p>
 <h3 class="scale">Çap</h3><p>Ekranda gördüğün olayların ne kadar geniş bir alanı ve kaç kişiyi etkilediği. “Büyük çaplı” filtresinin alt sınırı 9 puan.</p>
 <h3 class="action">Aksiyon</h3><p>Çatışmaların, takiplerin ve operasyonların yoğunluğu ile sahnelerin büyüklüğü.</p>
 <h3 class="depth">Alt metin</h3><p>Politik, kişisel ve felsefi temaların, simgelerin ve görsel anlatımın ağırlığı.</p>
 <h3>Önerilenler ve varsayılan sıralama</h3><p>Aksiyon, Suç &amp; Komplo ve Savaş için: ${recommendationText('all')}. Bilim Kurgu ve Fantastik için: ${recommendationText('scifi')}. Derin Sinema için: ${recommendationText('deep')}. Böylece sakin ama nitelikli bilim kurgu filmleri aksiyon eksikliği nedeniyle geriye düşmez. Önerilenler önce gelir; sonra ilgili koşullardaki puanların eşit ağırlıklı ortalaması, ardından Kadraj, gerçekçilik ve IMDb kullanılır.</p><h3 class="aiScore">Kadraj puanı</h3><p>${scoreDefinitions.aiScore} Turuncu alt metin, sinematografi, senaryo ve Kadraj puanı aynı grubu gösterir. Çap, aksiyon ve gerçekçilik ortalamaya girmez.</p><h3>IMDb</h3><p>IMDb film sayfalarında 29.12.2026, 31.12.2026 ve 01.01.2027 tarihlerinde kontrol edilen kullanıcı puanları; zamanla değişebilir. Kadraj puanları editoryal değerlendirmedir, IMDb alt puanı değildir.</p><h3>Gerçekçilik (senaryo içi)</h3><p>${scoreDefinitions.realism} 9–10: tutarlı neden-sonuç ve karakter davranışları; 7–8: bazı sorunların gereğinden kolay çözülmesi; 5–6: olayların nedenleri veya çözümlerinde belirgin tutarsızlıklar; 1–4: kendi kurallarıyla sık çelişen anlatım. Gerçekçi filtresi 7 ve üzerini gösterir.</p>
 <h3>Listeler ve görseller</h3><p>Listem ve İzlediklerim bu tarayıcıda saklanır. Keşfet, izlenmemiş önerilen filmler arasından günün filmini seçer; başka film seçerek seçkiyi dolaşabilirsin. Arşiv ve Listem filtreleri, görünümü ve sayfa konumu bu tarayıcıda ayrı ayrı hatırlanır. Afiş kaynaklarına film detaylarından ulaşabilirsin. Yerel afişler önceliklidir; diğer filmlerin kapakları IMDb kimlikleriyle <a href="https://stremio.github.io/stremio-addon-guide/step3" target="_blank" rel="noopener noreferrer">MetaHub / Stremio</a> görsel servisinden yüklenir. Dış servis yanıt vermezse geçici başlık görseli gösterilir.</p>`,'about')
}
$('#info').onclick=$('#footInfo').onclick=info
function showSort(){
 const option=(value,caption)=>`<button type="button" data-sort-choice="${value}" aria-pressed="${order===value}" class="sort-choice">${caption}</button>`
 const row=(k,first='Yüksek → düşük',second='Düşük → yüksek')=>{
  const text=labels[k]
  const directions=k==='title'||k==='director'?[[k+'+',first],[k+'-',second]]:[[k+'-',first],[k+'+',second]]
  return `<div class="sort-row ${k}"><span class="sort-criterion">${text}</span><div class="sort-directions">${directions.map(([value,caption])=>option(value,caption)).join('')}</div></div>`
 }
 openPanel(`<h2 id="dialogTitle">Sırala</h2><div class="sort-groups">
 <div class="sort-default recommendationScore"><button type="button" class="sort-choice" data-sort-choice="${DEFAULT_ORDER}" aria-pressed="${order===DEFAULT_ORDER}">${icon('star')} Öneri uyumu <small>Varsayılan</small></button></div>
 <section><h3>Kadraj değerlendirmesi</h3>${['aiScore','depth','cinema','script'].map(k=>row(k)).join('')}</section>
 <section><h3>Film özellikleri</h3>${['scale','action','realism'].map(k=>row(k)).join('')}</section>
 <section><h3>IMDb ve yönetmen</h3>${row('imdbRating')}${row('directorScore')}</section>
 <section><h3>Film bilgisi</h3>${row('year','En yeni','En eski')}${row('title','A–Z','Z–A')}${row('director','A–Z','Z–A')}</section></div>
 <button type="button" class="button outline sort-close" data-close-panel>Kapat</button>`,'sort-dialog')
 $('#sortButton').setAttribute('aria-expanded','true')
}
$('#sortButton').onclick=showSort
function showRecommendation(){
 const mixed=!isArchivePage(page),profiles=mixed?['all','scifi']:[page]
 const sections=profiles.map(p=>{const quality=qualityPages.has(p);return `<section>${mixed?`<h3>${quality?'Bilim kurgu, fantastik ve diğer gerilim':'Aksiyon, suç, komplo ve savaş'}</h3>`:''}<p>Yıldız, aşağıdaki koşulların tamamını sağlayan filmlere verilir.</p><div class="recommendation-grid">${Object.entries(recommendationProfile(null,p)).map(([k,v])=>`<div class="${k}"><span>${labels[k]}</span><strong>${v}+</strong></div>`).join('')}</div><p>${quality?'Bu koleksiyonda çap ve aksiyon öneri uyumuna katılmaz.':'Bu koleksiyonda çap ve aksiyon öneri uyumuna katılır.'}</p></section>`}).join('')
 openAux(`<h2 id="auxTitle" class="recommendationScore">Öneri koşulları</h2>${sections}<p>Varsayılan sıralamada önce önerilenler, ardından ilgili ölçütlerin ortalaması gelir. IMDb bu ortalamaya dahil değildir.</p>`)
}
$('#recommendationHelp').onclick=showRecommendation
function advanced(){
 const c={...criteria}
 const available=films.filter(f=>inScope(f))
 const genre=[...new Set(available.map(f=>f.genre))].sort((a,b)=>a.localeCompare(b,'tr'))
 const choose=(key,desc,choices)=>`<label>${desc}<span class="field"><select name="${key}"><option value="">Tümü</option>${choices.map(([val,name])=>`<option value="${val}" ${String(c[key])===String(val)?'selected':''}>${name}</option>`).join('')}</select>${icon('down')}</span></label>`
 openPanel(`<h2 id="dialogTitle">Filtrele</h2><form id="filterForm">
 <div class="fields">${choose('genre','Tür',genre.map(k=>[k,k]))}${choose('period','Dönem',periods.filter(y=>available.some(f=>f.year>=y&&f.year<y+10)).map(y=>[y,y+'–'+(y+9)]))}${choose('director','Yönetmen',[...new Set(available.map(f=>f.director))].sort((a,b)=>a.localeCompare(b,'tr')).map(d=>[d,escapeText(d)]))}</div>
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
 resultsCache.clear();persist()
 updateCounters()
 const focused=document.activeElement
 const buttons=$$('button[data-toggle="'+type+'"][data-id="'+id+'"]')
 buttons.forEach(b=>{
  const replacement=document.createElement('template');replacement.innerHTML=action(f,type,b.dataset.full==='1',b.dataset.hero==='1')
  const next=replacement.content.firstElementChild
  b.replaceWith(next)
  if(focused===b)next.focus({preventScroll:true})
 })
 if(page===type||type==='seen'&&criteria.unseen)render()
 else if(type==='seen'){updateDiscovery();persist()}
 if(!modal.open||memoryOnly)toast(memoryOnly?'Tarayıcı kayda izin vermedi. Değişiklik bu oturumda geçerli.':type==='saved'?(add?'Listeme eklendi':'Listemden çıkarıldı'):(add?'İzlendi olarak işaretlendi':'İzlendi işareti kaldırıldı'))
}
document.addEventListener('click',e=>{
 if(!$('#genreOptions').hidden&&!e.target.closest('.genre-picker'))closeGenreMenu()
 const imdb=e.target.closest('[data-imdb]');if(imdb){e.preventDefault();confirmIMDb(+imdb.dataset.imdb);return}
 const b=e.target.closest('button')
 if(!b){
  if(e.target.closest('a'))return
  const row=e.target.closest('[data-row]');if(row)details(+row.dataset.row)
  else if(e.target.closest('#discover')&&discoveryId)details(discoveryId)
  return
 }
 const d=b.dataset
 if(d.page)go(d.page==='all'?validPage(personal.lastArchive||'all'):d.page)
 else if(d.archivePage){go(d.archivePage);closeGenreMenu(true)}
 else if(d.searchPage)go(d.searchPage,true)
 else if(d.listPage)go(d.listPage)
 else if(d.paginate!==undefined)changeResultPage(d.paginate,b)
 else if(d.view){view=d.view;render()}
 else if(d.details)details(+d.details)
 else if(d.poster)showPoster(+d.poster)
 else if(d.score)showScore(d.score,Number(d.scoreFilm)||currentMovie)
 else if(d.directorInfo)showDirectorScore(d.directorInfo)
 else if(d.sortChoice&&validOrders.has(d.sortChoice)){order=d.sortChoice;modal.close();refresh();$('#sortButton').focus({preventScroll:true})}
 else if(d.closePanel!==undefined)modal.close()
 else if(d.clearSearch!==undefined){clearSearch();refresh()}
 else if(d.clearSort!==undefined){order=DEFAULT_ORDER;refresh()}
 else if(d.toggle)toggleMovie(+d.id,d.toggle)
 else if(d.filter){criteria[d.filter]=!criteria[d.filter];refresh()}
 else if(d.remove){criteria[d.remove]=blank()[d.remove];refresh()}
 else if(d.order){
  const k=d.order
  order=k+(order.startsWith(k)?order.endsWith('-')?'+':'-':k==='title'?'+':'-')
  resultPage=1;render();$('[data-order="'+k+'"]')?.focus({preventScroll:true})
 }
})
$('#logo').onclick=e=>{e.preventDefault();if(page!=='all')go('all');else{resetFilters();window.scrollTo(0,0)}}
function resetFilters(){criteria=blank();order=DEFAULT_ORDER;chipsExpanded=false;clearSearch();refresh()}
$('#clearFilters').onclick=resetFilters
$('#sorting').onchange=e=>{order=e.target.value;refresh()}
query.oninput=scheduleSearch
query.oncompositionstart=()=>{composing=true;cancelSearch()}
query.oncompositionend=()=>{composing=false;scheduleSearch()}
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();commitSearch();query.blur()}}
$('#clearQuery').onclick=()=>{clearSearch();render();query.focus()}
document.addEventListener('change',e=>{if(e.target.matches('[data-page-select]'))changeResultPage(e.target.value,e.target)})
document.addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape'&&!$('#genreOptions').hidden){e.preventDefault();closeGenreMenu(true);return}
 if(e.key==='Escape'&&(query.value||document.activeElement===query)){clearSearch();render();query.blur()}
 if(e.target.matches('input,select'))return
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();window.scrollTo(0,0);query.focus()}
})
function showDirectors(){
 const present=new Set(films.filter(f=>inScope(f)).map(f=>f.director))
 const entries=Object.entries(directorScores).filter(([name])=>present.has(name)).sort((a,b)=>(b[1].average??-1)-(a[1].average??-1)||a[0].localeCompare(b[0],'tr'))
 openPanel(`<h2 id="dialogTitle">Yönetmenler</h2><p>IMDb'de puanı doğrulanan araştırılmış uzun metraj kurmaca filmler içinden en yüksek puanlı beşinin ortalaması. Bu, tüm kariyerin eksiksiz IMDb sıralaması değildir. Kısa film, dizi, belgesel ve konser kaydı dahil edilmez. Puanlar 29.12.2026, 31.12.2026 ve 01.01.2027 tarihlerinde derlendi. Arşiv örneklemi etiketli yeni yönetmenlerde yalnızca arşivde doğrulanan filmler kullanıldı.</p><label class="director-search-label" for="directorQuery">Yönetmen ara</label><input id="directorQuery" class="director-search" type="search" placeholder="Yönetmen adı" autocomplete="off"><div class="director-list">${entries.map(([name,d])=>`<article class="director-entry"><div class="director-heading"><h3>${escapeText(name)}</h3>${directorBadge(d.average,name)}</div><small>${d.films.length}/5 film · ${d.checked} doğrulanmış aday ${d.archiveOnly?'· Arşiv örneklemi':''}</small><ol>${d.films.map(f=>`<li><a href="${f.source}" target="_blank" rel="noopener noreferrer">${escapeText(f.title)} (${f.year})</a> <b>${format(f.rating)}</b></li>`).join('')}</ol>${d.source?`<a href="${d.source}" target="_blank" rel="noopener noreferrer">IMDb kaynağı</a>`:''}<button class="button outline" data-director="${escapeText(name)}">Arşivdeki filmleri</button></article>`).join('')}</div>`,'directors')
 const input=$('#directorQuery');input.addEventListener('input',()=>{const q=clean(input.value);document.querySelectorAll('.director-entry').forEach(el=>{el.hidden=!clean(el.querySelector('h3').textContent).includes(q)})})
}
$('#directorRanking').onclick=showDirectors
document.addEventListener('click',e=>{const b=e.target.closest('[data-director]');if(!b)return;modal.close();criteria.director=b.dataset.director;refresh()})
$('#back').onclick=$('#floatBack').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
window.addEventListener('scroll',()=>{$('#floatBack').hidden=window.scrollY<450},{passive:true})
mobile.addEventListener('change',()=>render())
render()

const releaseVersion=document.querySelector('meta[name="app-version"]').content
async function checkUpdate(){
 const button=$('#updateButton')
 if(button.disabled)return
 button.disabled=true;button.setAttribute('aria-busy','true')
 try{
  const response=await fetch('version.json?check='+Date.now(),{cache:'no-store'})
  if(!response.ok)throw Error('version')
  const latest=await response.json()
  if(typeof latest.version!=='string'||!latest.version)throw Error('version')
  if(latest.version===releaseVersion){toast('Kadraj güncel.');return}
  toast('Yeni sürüm yükleniyor…');persist()
  const url=new URL(window.location.href);url.searchParams.set('v',latest.version)
  window.location.replace(url.href)
 }catch{
  toast('Güncelleme kontrol edilemedi. Sayfayı yeniden yüklemeyi dene.')
 }finally{
  button.disabled=false;button.removeAttribute('aria-busy')
 }
}
$('#updateButton').onclick=checkUpdate
const aux=$('#auxDialog'), auxBody=$('#auxBody');
function openAux(html){auxBody.innerHTML=html;if(!aux.open)aux.showModal();aux.scrollTop=0}
$('#auxClose').onclick=()=>aux.close();
aux.addEventListener('click',e=>{if(e.target===aux){const r=aux.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)aux.close()}});
function showScore(k,id){
 if(!scoreDefinitions[k])return
 const f=get(id)
 const title=f?`<p class="score-film">${escapeText(f.title)} · ${f.year}</p>`:''
 const value=f?`<span class="score-modal-value">${scoreValue(f,k)}<small>/10</small></span>`:''
 const explanation=f?(k==='aiScore'?`<div class="reason-grid aux-reasons">${editorialKeys.map(key=>reasonRow(f,key)).join('')}</div><p class="score-equation">(${editorialKeys.map(key=>scoreValue(f,key)).join(' + ')}) ÷ 3 = <b>${scoreValue(f,k)}</b></p>`:`<div class="single-reason ${k}"><p>${escapeText(reasonFor(f,k))}.</p></div>`):''
 openAux(`<h2 id="auxTitle" class="${k}">${k==='aiScore'?kadrajMark():''}${labels[k]}</h2>${title}${value}${explanation}${f&&provisionalRating(f)?'<p class="rating-notice">Geçici editoryal değerlendirme.</p>':''}<p class="score-definition">${scoreDefinitions[k]}</p>${k==='realism'?'<p class="muted">9–10: çok tutarlı · 7–8: bazı sorunların gereğinden kolay çözülmesi · 5–6: olayların nedenleri veya çözümlerinde belirgin tutarsızlıklar · 1–4: sık çelişkiler.</p>':''}${k!=='aiScore'?'<p class="muted">'+(editorialKeys.includes(k)?'Kadraj ortalamasına dahil.':'Kadraj ortalamasına dahil değil.')+'</p>':''}`)
}
function showDirectorScore(name){
 const d=directorScores[name]
 const list=d?.films||[]
 openAux(`<h2 id="auxTitle" class="directorScore">Yönetmen puanı</h2><div class="director-score-summary"><strong>${escapeText(name)}</strong>${directorBadge(d?.average??null)}</div><p>IMDb puanı doğrulanan uzun metraj kurmaca filmler arasındaki en yüksek puanlı beş filmin ortalamasıdır. Beşten azı doğrulandıysa mevcut filmler kullanılır.</p>${list.length?`<p class="muted">${list.length}/5 film · ${d.checked} doğrulanmış aday${d.archiveOnly?' · Arşiv örneklemi':''}</p><ol class="director-score-films">${list.map(f=>`<li><a href="${escapeText(f.source)}" target="_blank" rel="noopener noreferrer">${escapeText(f.title)} (${f.year})</a><strong>${format(f.rating)}</strong></li>`).join('')}</ol>`:'<p>Henüz doğrulanmış yönetmen puanı bulunmuyor.</p>'}<p class="muted">Yönetmenin tüm kariyerini eksiksiz temsil etmez; Kadraj puanına dahil değildir.</p>`)
}
function showPoster(id){const f=get(id);openAux(`<h2 id="auxTitle">${escapeText(f.title)}</h2>${posterImage(f,true,true)}`)}
function confirmIMDb(id){const f=get(id);openAux(`<h2 id="auxTitle">IMDb sayfasına geçilsin mi?</h2><p>${escapeText(f.title)} (${f.year}) · IMDb ${format(f.imdbRating)}</p><div class="aux-actions"><button type="button" class="button outline" id="cancelIMDb">Vazgeç</button><a class="button accent" href="${f.imdbUrl}" target="_blank" rel="noopener noreferrer" id="confirmIMDb">IMDb'yi aç</a></div>`);$('#cancelIMDb').onclick=()=>aux.close();$('#confirmIMDb').onclick=()=>aux.close()}

