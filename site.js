(function () {
  const pages = [['home','index.html','首頁'],['route','route.html','研學路線'],['gallery','gallery.html','相片廊'],['videos','videos.html','影片廊'],['games','games.html','互動遊戲'],['links','links.html','實用連結']];
  const active = document.body.dataset.page;
  const header = document.getElementById('site-header');
  if (header) header.innerHTML = `<header class="site-header"><div class="site-header-inner"><a class="site-brand" href="./index.html"><span class="brand-seal" aria-hidden="true">澳</span><span>澳門愛國愛澳<small>文化資源研學路線</small></span></a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="開啟導覽選單">☰</button><nav id="main-nav" class="site-nav" aria-label="主選單">${pages.map(([key,file,title])=>`<a href="./${file}" ${key===active?'aria-current="page"':''}>${title}</a>`).join('')}</nav></div></header>`;
  const toggle=document.querySelector('.nav-toggle');
  toggle?.addEventListener('click',()=>{const opened=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(opened));toggle.setAttribute('aria-label',opened?'關閉導覽選單':'開啟導覽選單');document.getElementById('main-nav').classList.toggle('is-open',opened);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','開啟導覽選單');document.getElementById('main-nav').classList.remove('is-open');}});
  const footer=document.getElementById('site-footer');
  if(footer) footer.innerHTML='<footer class="site-footer"><span>澳門愛國愛澳及革命抗戰文化資源研學路線</span><span>城市足跡 · 家國記憶</span></footer>';
  const homeStops=document.getElementById('home-stops');
  if(homeStops&&window.RouteSiteData) homeStops.innerHTML=window.RouteSiteData.stops.map(s=>`<a href="./detail.html?stop=${encodeURIComponent(s.id)}"><span>${String(s.order).padStart(2,'0')}</span><h3>${s.title}</h3><b aria-hidden="true">↗</b></a>`).join('');
  const frame=document.getElementById('game-frame');
  window.addEventListener('message',event=>{if(frame&&event.source===frame.contentWindow&&event.origin===location.origin&&event.data?.type==='xian-frame-height'&&Number.isFinite(event.data.height)) frame.style.height=`${Math.min(12000,Math.max(500,event.data.height))}px`;});
})();
