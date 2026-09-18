(function () {
  const data=window.MediaSiteData;
  if(!data)return;
  const isPhoto=document.body.dataset.page==='gallery';
  const entries=isPhoto?data.albums:data.videos;
  const content=document.getElementById('media-content');
  const filters=document.getElementById('media-filters');
  let visiblePhotos=[];
  let photoIndex=0;
  const dialog=document.getElementById('photo-dialog');
  filters.innerHTML=`<button type="button" data-filter="all" aria-pressed="true">全部${isPhoto?'相片':'影片'}</button>${entries.map(e=>`<button type="button" data-filter="${e.id}" aria-pressed="false">${e.title}</button>`).join('')}`;
  function render(filter='all') {
    content.querySelectorAll('video').forEach(v=>v.pause());
    const filtered=entries.filter(e=>filter==='all'||e.id===filter);
    if(isPhoto){
      visiblePhotos=[];
      content.innerHTML=filtered.map(album=>`<section class="album-section"><div class="album-heading"><h2>${album.title}</h2><span>${album.images.length} 張相片</span></div><div class="photo-grid">${album.images.map((src,i)=>{const index=visiblePhotos.length;visiblePhotos.push({src,title:album.title,number:i+1});return `<button class="photo-card" type="button" data-photo="${index}" aria-label="放大${album.title}相片 ${i+1}"><img src="${src}" alt="${album.title}相片 ${i+1}" loading="lazy"><span>${String(i+1).padStart(2,'0')} <b aria-hidden="true">↗</b></span></button>`;}).join('')}</div></section>`).join('');
      content.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{photoIndex=Number(b.dataset.photo);showPhoto();dialog.showModal();}));
    }else{
      content.innerHTML=filtered.map(v=>`<article class="video-card"><video controls playsinline preload="none" ${v.poster?`poster="${v.poster}"`:''} aria-label="${v.title}影片"><source src="${v.src}" type="video/mp4"></video><div><h2>${v.title}</h2>${v.stopId?`<a href="./detail.html?stop=${v.stopId}">閱讀點位故事 ↗</a>`:'<span>延伸文化資源</span>'}</div></article>`).join('');
      content.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>content.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();})));
    }
  }
  filters.addEventListener('click',e=>{const button=e.target.closest('[data-filter]');if(!button)return;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render(button.dataset.filter);});
  function showPhoto(){const photo=visiblePhotos[photoIndex];const image=document.getElementById('large-photo');image.src=photo.src;image.alt=`${photo.title}相片 ${photo.number}`;document.getElementById('photo-caption').textContent=`${photo.title} · ${String(photo.number).padStart(2,'0')}　／　${photoIndex+1} / ${visiblePhotos.length}`;}
  function next(offset){photoIndex=(photoIndex+offset+visiblePhotos.length)%visiblePhotos.length;showPhoto();}
  if(dialog){
    dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
    dialog.querySelector('.photo-prev').addEventListener('click',()=>next(-1));
    dialog.querySelector('.photo-next').addEventListener('click',()=>next(1));
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next(1);}if(e.key==='ArrowLeft'){e.preventDefault();next(-1);}});
  }
  render();
})();
