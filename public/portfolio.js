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
  function onSwipe(area,move){
    let start=null
    area.addEventListener('touchstart',e=>{
      start=e.touches.length===1?e.touches[0]:null
    },{passive:true})
    area.addEventListener('touchcancel',()=>{start=null})
    area.addEventListener('touchend',e=>{
      if(!start)return
      const dx=e.changedTouches[0].clientX-start.clientX
      const dy=e.changedTouches[0].clientY-start.clientY
      start=null
      if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4){
        if(e.cancelable)e.preventDefault()
        move(dx<0?1:-1)
      }
    },{passive:false})
  }

  // Home page: one project in focus, with its neighbors showing on both sides.
  function startReel(section){
    const track=section.querySelector('.cards')
    const count=track.children.length
    if(count<2)return
    // Repeat the cards until at least two sit out of view. A card changes ends there, so the loop has no visible seam.
    const originals=[...track.children]
    while(track.children.length<5) for(const card of originals) track.append(card.cloneNode(true))
    const cards=[...track.children]
    const total=cards.length
    const dots=[...section.querySelectorAll('[data-to]')]
    const wrap=(n,size)=>((n%size)+size)%size
    const place=(i,at)=>{
      const n=wrap(i-at,total)
      return n>total/2?n-total:n
    }
    let current=0
    function show(step){
      const before=current
      current=wrap(current+step,total)
      cards.forEach((card,i)=>{
        const slot=place(i,current)
        card.style.transition=place(i,before)-step===slot?'':'none'
        card.style.setProperty('--slot',slot)
        card.classList.toggle('active',slot===0)
        card.tabIndex=slot===0?0:-1
        card.setAttribute('aria-hidden',String(slot!==0))
      })
      dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===current%count)))
    }
    function move(step){
      const hadFocus=track.contains(document.activeElement)
      track.setAttribute('aria-live','polite')
      show(step)
      if(hadFocus)cards[current].focus({preventScroll:true})
      schedule()
    }
    show(0)
    section.classList.add('ready')

    const button=section.querySelector('.autoplay')
    const calm=matchMedia('(prefers-reduced-motion: reduce)')
    let playing=!calm.matches,hovered=false,focused=false,visible=false,timer
    function schedule(){
      clearTimeout(timer)
      if(!playing||hovered||focused||!visible||document.hidden)return
      timer=setTimeout(()=>{
        track.setAttribute('aria-live','off')
        show(1)
        schedule()
      },5000)
    }
    function setPlaying(on){
      playing=on
      section.classList.toggle('paused',!on)
      const label=(on?'Pause':'Play')+' slideshow'
      button.setAttribute('aria-label',label)
      button.title=label
      schedule()
    }
    setPlaying(playing)
    button.onclick=()=>setPlaying(!playing)
    calm.addEventListener('change',()=>{if(calm.matches)setPlaying(false)})
    const reel=section.querySelector('.reel')
    reel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
    reel.addEventListener('pointerleave',()=>{hovered=false;schedule()})
    section.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible');schedule()})
    section.addEventListener('focusout',()=>{focused=false;schedule()})
    document.addEventListener('visibilitychange',schedule)
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.4}).observe(reel)

    for(const btn of section.querySelectorAll('[data-step]')) btn.onclick=()=>move(Number(btn.dataset.step))
    dots.forEach((dot,i)=>dot.onclick=()=>{
      const step=wrap(i-current,count)
      move(step>count/2?step-count:step)
    })
    track.addEventListener('click',e=>{
      const i=cards.indexOf(e.target.closest('.tile'))
      if(i<0||i===current)return
      e.preventDefault()
      move(place(i,current))
    })
    section.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    })
    onSwipe(track,move)
  }
  const reelSection=document.querySelector('.work')
  if(reelSection)startReel(reelSection)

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
  onSwipe(stage,step=>show(index+step))
})()
