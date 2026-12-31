(() => {
  const root=document.documentElement
  const toggle=document.querySelector('.theme')
  function reflectTheme(){
    toggle.setAttribute('aria-label','Switch to '+(root.dataset.theme==='light'?'dark':'light')+' mode')
    if(location.protocol!=='file:')return
    // Local files can have separate storage. Carry the theme through local links.
    for(const link of document.querySelectorAll('a[href]')){
      if(link.protocol!=='file:' || link.getAttribute('href').startsWith('#')) continue
      const url=new URL(link.href)
      url.searchParams.set('theme',root.dataset.theme)
      link.href=url.href
    }
  }
  toggle.onclick=()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
    try{localStorage.setItem('qp-theme',root.dataset.theme)}catch{}
    reflectTheme()
  }
  reflectTheme()
  document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=e=>{
    e.preventDefault()
    const dlg=document.getElementById('media-'+btn.dataset.open)
    dlg.showModal()
    dlg.querySelector('video')?.play().catch(()=>{})
  })
  document.querySelectorAll('dialog').forEach(dlg=>{
    dlg.querySelector('[data-close]').onclick=()=>dlg.close()
    dlg.onclose=()=>dlg.querySelector('video')?.pause()
    dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
  })
  const carousel=document.querySelector('.showcase')
  if(!carousel)return
  const stage=carousel.querySelector('.stage')
  const slides=[...stage.children]
  const dots=[...carousel.querySelectorAll('[data-to]')]
  const number=document.querySelector('#number')
  let index=0
  function show(n,update=true){
    if(!slides.length)return
    index=(n+slides.length)%slides.length
    slides.forEach((slide,i)=>{
      slide.hidden=i!==index
      dots[i]?.setAttribute('aria-pressed',String(i===index))
    })
    if(number)number.textContent=String(index+1).padStart(2,'0')
    if(update) history.replaceState(null,'','#'+slides[index].dataset.project)
  }
  function restore(){
    show(Math.max(0,slides.findIndex(s=>s.dataset.project===location.hash.slice(1))),false)
  }
  restore()
  carousel.classList.add('ready')
  window.addEventListener('hashchange',restore)
  for(const btn of carousel.querySelectorAll('[data-step]')) btn.onclick=()=>show(index+Number(btn.dataset.step))
  dots.forEach((dot,i)=>dot.onclick=()=>show(i))
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||document.querySelector('dialog[open]'))return
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
    e.preventDefault()
    if(stage.contains(document.activeElement))carousel.focus({preventScroll:true})
    show(index+(e.key==='ArrowRight'?1:-1))
  })
  let start=null
  stage.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null
  },{passive:true})
  stage.addEventListener('touchcancel',()=>{start=null})
  stage.addEventListener('touchend',e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4){
      if(e.cancelable)e.preventDefault()
      show(index+(dx<0?1:-1))
    }
  },{passive:false})
})()
