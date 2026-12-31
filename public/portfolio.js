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
  function startParallax(scene){
    const motion=matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
    const subject=scene.querySelector('.subject')
    const backdrop=scene.querySelector('.backdrop')
    const x={value:0,target:0,speed:0},y={value:0,target:0,speed:0}
    let frame=0,last=0,leaveTimer

    // Critically damped motion keeps velocity continuous when the pointer reverses.
    function advance(axis,dt){
      const rate=19
      const error=axis.value-axis.target
      const slope=axis.speed+rate*error
      const decay=Math.exp(-rate*dt)
      axis.value=axis.target+(error+slope*dt)*decay
      axis.speed=(axis.speed-rate*slope*dt)*decay
      if(Math.abs(axis.value-axis.target)<.0005&&Math.abs(axis.speed)<.01){
        axis.value=axis.target
        axis.speed=0
      }
    }
    function draw(now){
      const dt=Math.min(50,Math.max(0,now-last))/1000
      last=now
      advance(x,dt)
      advance(y,dt)
      subject.style.transform=`translate3d(${-1.13*x.value}%,${-1.01*y.value}%,0)`
      backdrop.style.transform=`translate3d(${-1.91*x.value}%,${-1.73*y.value}%,0)`
      const moving=x.value!==x.target||y.value!==y.target||x.speed!==0||y.speed!==0
      frame=moving?requestAnimationFrame(draw):0
    }
    function aim(left,top){
      x.target=left
      y.target=top
      if(frame)return
      last=performance.now()
      frame=requestAnimationFrame(draw)
    }
    function followMouse(event){
      if(event.pointerType!=='mouse'||!motion.matches)return
      clearTimeout(leaveTimer)
      const box=scene.getBoundingClientRect()
      aim((event.clientX-box.left)/box.width*2-1,(event.clientY-box.top)/box.height*2-1)
    }
    function reset(){
      clearTimeout(leaveTimer)
      cancelAnimationFrame(frame)
      frame=0
      for(const axis of [x,y])axis.target=axis.value=axis.speed=0
      subject.style.removeProperty('transform')
      backdrop.style.removeProperty('transform')
    }
    scene.addEventListener('pointerenter',followMouse)
    scene.addEventListener('pointermove',followMouse)
    scene.addEventListener('pointerleave',event=>{
      // Ignore brief crossings of the jagged edge.
      if(event.pointerType==='mouse'&&motion.matches)leaveTimer=setTimeout(()=>aim(0,0),65)
    })
    scene.addEventListener('pointercancel',reset)
    motion.addEventListener('change',()=>{if(!motion.matches)reset()})
    window.addEventListener('blur',reset)
  }
  const scene=document.querySelector('.opening .scene')
  if(scene)startParallax(scene)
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

  // Home page: one card in focus, with its neighbors showing on both sides.
  function startReel(section){
    const track=section.querySelector('.cards')
    const count=track?.children.length||0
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

    // Touch screens have no hover to hold a card in place, so they only move by swipe or tap.
    const canHover=matchMedia('(hover: hover)')
    const calm=matchMedia('(prefers-reduced-motion: reduce)')
    let hovered=false,focused=false,visible=false,timer
    function schedule(){
      clearTimeout(timer)
      if(!canHover.matches||calm.matches||hovered||focused||!visible||document.hidden)return
      timer=setTimeout(()=>{
        track.setAttribute('aria-live','off')
        show(1)
        schedule()
      },5000)
    }
    calm.addEventListener('change',schedule)
    canHover.addEventListener('change',schedule)
    // Hovering or keyboard focus holds the current card. Clicks still work as usual.
    section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
    section.addEventListener('pointerleave',()=>{hovered=false;schedule()})
    section.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible');schedule()})
    section.addEventListener('focusout',()=>{focused=false;schedule()})
    document.addEventListener('visibilitychange',schedule)
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.4}).observe(section.querySelector('.reel'))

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
  document.querySelectorAll('.work').forEach(startReel)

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
