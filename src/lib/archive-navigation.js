function archiveNavigation(sites) {
  const host = document.querySelector('zigong-navigation')
  const shadow = host.attachShadow({mode:'open'})
  const page = host.dataset.page
  const query = new URLSearchParams(location.search)
  const read = key => { try { return sessionStorage.getItem(key) } catch { return null } }
  const remember = key => { try { sessionStorage.setItem('archive-site', key) } catch {} }
  const language = view => ({zh:'zh',fr:'fr',zhfr:'fr',en:'en',zhen:'en',both:'en'})[view]
  let locale = query.get('site') || language(query.get('view')) || read('archive-site') || 'en'
  if (!Object.hasOwn(sites, locale)) locale = 'en'
  remember(locale)

  const words = {
    zh:'史料目录|阅览室|老照片|地图|参考资料|浏览档案|史料选读|安贝尔书信与里昂考察团|吴鼎立《自流井风物名实说》|傅崇榘《自流井》|自贡影像|四川影像|张家花园|今昔地图|张家沱盐码头|人物索引|地名沿革|检索史料|地方志|战时报道|自贡历史档案|查阅地方志、游记、盐业记录、历史照片与地图。',
    en:'Sources|Reading room|Photographs|Maps|Reference|Browse archive|Selected passages|Imbert’s letters and the Lyon expedition|Wu Dingli’s account|Fu Chongju’s Ziliujing|Zigong gallery|Sichuan in photographs|Zhang Family Garden|Then and now|Zhangjiatuo salt landing|People in the archives|Place names|Search the catalogue|County gazetteers|Wartime reporting|Zigong historical archive|Explore local histories, travel accounts, salt records, photographs and maps.',
    ja:'史料|閲覧室|写真|地図|参考資料|資料を探す|史料選集|アンベールの書簡とリヨン調査団|呉鼎立の記録|傅崇榘『自流井』|自貢の写真|四川の写真|張家花園|今昔地図|張家沱の塩積み場|人物索引|地名の変遷|目録を検索|地方志|戦時報道|自貢の歴史資料|地方志、紀行文、製塩の記録、写真、地図を閲覧できます。',
    ko:'사료|열람실|사진|지도|참고 자료|자료 둘러보기|사료 선집|앵베르의 편지와 리옹 조사단|우딩리의 기록|푸충쥐의 자류징|쯔궁 사진|쓰촨 사진|장씨 정원|옛날과 오늘|장자퉈 소금 부두|인물 색인|지명의 변천|목록 검색|지방지|전시 보도|쯔궁 역사 자료|지방지, 여행기, 소금 산업 기록, 사진과 지도를 살펴보세요.',
    es:'Fuentes|Sala de lectura|Fotografías|Mapas|Referencias|Explorar el archivo|Pasajes escogidos|Cartas de Imbert y misión de Lyon|Relato de Wu Dingli|Ziliujing de Fu Chongju|Galería de Zigong|Sichuan en fotografías|Jardín de la familia Zhang|Antes y ahora|Muelle salinero de Zhangjiatuo|Índice de personas|Nombres de lugares|Buscar en el catálogo|Crónicas locales|Prensa de guerra|Archivo histórico de Zigong|Consulta crónicas locales, relatos de viajes, documentos sobre la sal, fotografías y mapas.',
    fr:'Sources|Salle de lecture|Photographies|Cartes|Références|Parcourir les archives|Recueil de textes|Lettres d’Imbert et mission lyonnaise|Récit de Wu Dingli|Ziliujing de Fu Chongju|Galerie de Zigong|Le Sichuan en images|Jardin de la famille Zhang|Hier et aujourd’hui|Quai du sel de Zhangjiatuo|Répertoire des personnes|Noms de lieux|Rechercher dans le catalogue|Annales locales|Presse de guerre|Archives historiques de Zigong|Consultez les annales locales, les récits de voyage, les documents sur le sel, les photographies et les cartes.'
  }
  const groups = ['sources','reading','photographs','maps','reference']
  const pages = ['reader','letters','wu-dingli','ziliujing','gallery','sichuan','zhangjia','map','zhangjiatuo','people','names']
  const members = [[17,18,19],[6,7,8,9],[23,10,11,12,22],[13,14],[15,16]]
  const paths = ['#catalogue','#gaz1','#q0_10']
  const render = () => {
    const site = sites[locale], text = words[locale].split('|')
    text[22] = {zh:'桐梓坳福音堂',en:'Tongzi’ao Gospel Church',fr:'Temple de Tongzi’ao',es:'Iglesia de Tongzi’ao',ja:'桐梓坳福音堂',ko:'퉁쯔아오 교회'}[locale]
    text[23] = {zh:'历史建筑',en:'Historic buildings',fr:'Bâtiments historiques',es:'Edificios históricos',ja:'歴史的建造物',ko:'역사적 건축물'}[locale]
    const archive = '/archive/?site='+locale
    const view = {zh:'zh',fr:'fr',en:'zhen'}[locale]
    const destination = id => {
      if (id===23) return '/archive/buildings/?site='+locale
      if (id===22) return '/archive/tongziao/?site='+locale
      if (id>=17) return (page ? archive : '')+paths[id-17]
      const slug = pages[id-6]
      const route = slug==='names'?'reader':slug
      const mode = view && [6,7,8,9,15,16].includes(id) ? '&view='+view : ''
      return '/archive/'+route+'/?site='+locale+mode+(slug==='names'?'#names':'')
    }
    const item = page==='reader' && location.hash==='#names' ? 'names' : page
    const current = item==='buildings'?23:item==='tongziao'?22:pages.indexOf(item)+6
    const group = members.findIndex(ids=>ids.includes(current))
    const listing = members.map((ids,i)=>'<div id="archive-'+groups[i]+'"><strong>'+text[i]+'</strong>'+ids.map(id=>'<a href="'+destination(id)+'"'+(page && current===id?' aria-current="page"':'')+'>'+text[id]+'</a>').join('')+'</div>').join('')
    host.lang = locale
    if (page === 'ziliujing' || page === 'wu-dingli') {
      host.style.width = 'min(92vw, 1120px)'
      host.style.marginInline = 'calc((100% - min(92vw, 1120px)) / 2)'
    }
    shadow.innerHTML = `
      <style>
      :host{display:block;position:relative;z-index:1100;margin:0 0 22px;font:14px/1.5 system-ui,sans-serif;color:#29302d}
      *{box-sizing:border-box}a{color:inherit;text-decoration:none}a:hover,a:focus-visible{color:#933b27;text-decoration:underline;text-underline-offset:4px}
      .line,.trail,.crumbs,.links{display:flex;align-items:center;gap:14px}.line{min-height:60px;border-bottom:1px solid #bcb3a2}
      .logo{font:700 23px Georgia,serif;white-space:nowrap}.logo span,[aria-current=page],strong{color:#963820}
      .links{margin-left:auto;font-size:13px;font-weight:500}.links a{padding:18px 0;white-space:nowrap}.links [aria-current]{box-shadow:inset 0 -2px #963820}
      select,button,summary{font:inherit;color:#175951;cursor:pointer}button,select{background:transparent;border:1px solid #bcb3a2;padding:7px;border-radius:3px}button{display:none}
      .trail{justify-content:space-between;padding-top:14px;flex-wrap:wrap;gap:9px}.crumbs{gap:6px 10px;flex-wrap:wrap}.crumbs a,summary{color:#175951;text-decoration:underline;text-underline-offset:3px}.crumbs span{color:#9b8773}
      .panel{position:absolute;left:0;right:0;background:#fffdf5;box-shadow:0 12px 30px #231b141c;border:1px solid #c9c0b4;padding:18px;margin-top:10px;max-height:65vh;overflow:auto}
      .directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:18px}.directory a{display:block;color:#175951;padding:5px 0}
      @container (max-width:820px){button{display:block;margin-left:auto}.links{display:none}.links.open{display:grid;position:absolute;top:60px;left:0;right:0;background:#fffdf5;padding:12px 20px;z-index:2;gap:0;box-shadow:0 12px 30px #231b1424}.links a{padding:9px 0}}
      @container (max-width:380px){.logo{font-size:19px}.line{gap:6px}select,button{font-size:13px;padding:6px}}
      @media print{:host{display:none}}
      </style>
      <div style="container-type:inline-size">
      <div class="line"><a class="logo" href="${site.home}">${site.name}<span>.fyi</span></a>
      <button aria-expanded="false" aria-controls="main">${site.menu}</button>
      <nav id="main" class="links" aria-label="${site.menu}">${site.links.map(l=>'<a href="'+l.href+'"'+(l.key==='archive'?' aria-current="page"':'')+'>'+l.label+'</a>').join('')}</nav>
      <select aria-label="${site.langLabel}">${Object.entries(sites).map(([code,o])=>'<option value="'+code+'"'+(code===locale?' selected':'')+'>'+o.language+'</option>').join('')}</select></div>
      <div class="trail"><nav class="crumbs" aria-label="${site.archive}"><a href="${site.home}">${site.name}.fyi</a><span>›</span>
      ${page ? '<a href="'+archive+'">'+site.archive+'</a><span>›</span><a href="'+archive+'#archive-'+groups[group]+'">'+text[group]+'</a><span>›</span><b aria-current="page">'+text[current]+'</b>' : '<b aria-current="page">'+site.archive+'</b>'}</nav>
      ${page?'<details><summary>'+text[5]+'</summary><div class="panel directory">'+listing+'</div></details>':''}</div></div>`
    const menu = shadow.querySelector('button'), links = shadow.querySelector('.links')
    const toggle = open => {
      links.classList.toggle('open',open)
      menu.setAttribute('aria-expanded',String(open))
      if(open) shadow.querySelector('details')?.removeAttribute('open')
    }
    menu.onclick = () => toggle(!links.classList.contains('open'))
    shadow.onkeydown = e => {
      if(e.key==='Escape'){
        if(links.classList.contains('open')){toggle(false);menu.focus()}
        const details=shadow.querySelector('details[open]')
        if(details){details.open=false;details.querySelector('summary').focus()}
      }
    }
    shadow.querySelector('select').onchange = e => {
      const key=e.target.value, url=new URL(location.href)
      url.searchParams.set('site',key)
      const mode={zh:'zh',fr:'fr',en:'zhen'}[key]
      if(mode && [6,7,8,9,15,16].includes(current))url.searchParams.set('view',mode)
      else url.searchParams.delete('view')
      location.assign(url.href)
    }
    if (!page) {
      const directory=document.getElementById('archive-links')
      directory.lang=locale
      directory.innerHTML=listing
      document.querySelector('h1').textContent=text[20]
      document.querySelector('.intro p').textContent=text[21]
      document.querySelector('#catalogue').textContent=text[17]
    }
  }
  render()
  document.documentElement.classList.add('archive-ready')
  addEventListener('hashchange',()=>{if(page==='reader')render()})
  document.addEventListener('readingchange',e=>{
    const next=language(e.detail)
    if(next && locale!==next && ['zh','fr','en'].includes(locale)){
      locale=next
      remember(locale)
      render()
    }
  })
}
