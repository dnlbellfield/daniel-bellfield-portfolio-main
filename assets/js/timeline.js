(() => {
  const about = document.querySelector('#about')
  const stages = [...about.querySelectorAll('.timeline li')]
  const links = [...about.querySelectorAll('.scale a')]
  const controls = about.querySelector('.controls')
  const [prev, next] = controls.querySelectorAll('button')
  const mode = 'linear'
  const linear = !['scroll','deck','essay','bench'].includes(mode)
  const deck = mode === 'deck'
  if (!linear) {
    about.classList.remove('linear')
    about.querySelector('.section-kicker').remove()
    if (mode === 'scroll' || deck) about.querySelector('h2').textContent = 'About me'
  } else {
    // Keep one chronological reading order, including on small screens.
    stages.forEach((stage, i) => {
      const stamp = stage.firstElementChild
      const [part, year] = stamp.textContent.split(' ')
      const anchor = document.createElement('a')
      anchor.href = links[i].hash
      anchor.className = 'date-link'
      anchor.innerHTML = year ? part + ' <strong>' + year + '</strong>' : '<strong>Today</strong>'
      stamp.replaceChildren(anchor)
    })
  }
  const readout = about.querySelector('.readout')
  let active = -1
  function select(index) {
    if (index === active || !stages[index]) return
    active = index
    const [season, year] = stages[index].firstElementChild.textContent.trim().split(' ')
    if (linear) stages.forEach((stage,i) => {
      const date = stage.querySelector(".date-link")
      if (i === index) date.setAttribute("aria-current","step")
      else date.removeAttribute("aria-current")
    })
    readout.firstElementChild.textContent = year ? season : 'Present'
    readout.lastElementChild.textContent = year || 'Now'
    about.style.setProperty('--position', index / (stages.length - 1))
    stages.forEach((item, i) => {
      item.classList.toggle('current', i === index)
      item.hidden = deck && i !== index
      if (i === index) links[i].setAttribute('aria-current', 'step')
      else links[i].removeAttribute('aria-current')
    })
    prev.disabled = !index
    next.disabled = index === stages.length - 1
    controls.querySelector('span').textContent = '0' + (index + 1) + ' / 05'
  }
  if (deck) {
    about.classList.add('deck')
    controls.hidden = false
    about.querySelector('.timeline').setAttribute('aria-live','polite')
    const sync = () => select(Math.max(0, links.findIndex(link => link.hash === location.hash)))
    sync()
    window.addEventListener('hashchange', sync)
    function open(i) {
      if (!links[i]) return
      select(i)
      history.replaceState(null, '', links[i].hash)
      stages[i].scrollIntoView({behavior:"instant", block:"start"})
    }
    links.forEach((link,i) => link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      open(i)
    })
    prev.onclick = () => open(active - 1)
    next.onclick = () => open(active + 1)
    about.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        open(active + (e.key === 'ArrowRight' ? 1 : -1))
        links[active].focus({preventScroll:true})
      }
    })
  } else {
    function update() {
      const tops = stages.map(item => item.getBoundingClientRect().top)
      const line = linear ? Math.max(120, innerHeight * .36) : Math.max(innerWidth <= 800 ? 222 : 165, innerHeight * .37)
      const i = Math.max(0, tops.findLastIndex(top => top <= line))
      select(i)
      if (linear) {
        const distance = Math.max(0, Math.min(tops.at(-1) - tops[0], line - tops[0]))
        about.style.setProperty('--travel', distance + 'px')
        return
      }
      const fraction = i === tops.length - 1 ? 0 : Math.max(0,(line-tops[i])/(tops[i]-tops[i+1]))
      about.style.setProperty('--position', (i + fraction) / (tops.length - 1))
    }
    update()
    addEventListener('scroll',update,{passive:true})
    addEventListener('resize',update)
    addEventListener('load',update)
  }
})()
