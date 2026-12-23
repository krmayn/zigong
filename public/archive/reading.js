// The query string makes a reading view shareable. Remember it across the archive.
function initialReading(fallback) {
  const requested = new URL(location.href).searchParams.get('view')
  try {
    if (['zh','zhfr','zhen','both','en','fr'].includes(requested)) localStorage.setItem('zigong-reading',requested)
    return requested || localStorage.getItem('zigong-reading') || fallback
  }
  catch { return requested || fallback }
}
function switchReading(mode, display) {
  const anchor = [...document.querySelectorAll('section h2, section article, section > .pair, #names article')]
    .find(el => el.getBoundingClientRect().bottom > 115)
  const top = anchor?.getBoundingClientRect().top
  display(mode)
  document.dispatchEvent(new CustomEvent('readingchange', { detail: mode }))
  const url = new URL(location.href)
  url.searchParams.set('view', mode)
  history.replaceState(null, '', url)
  try { localStorage.setItem('zigong-reading', mode) } catch {}
  if (anchor && top < innerHeight) window.scrollBy(0, anchor.getBoundingClientRect().top - top)
}

// Keep the original nodes, links and event handlers intact across language changes.
function frenchEdition(render, modes = ['fr']) {
  let restore = []
  return mode => {
    for (const undo of restore) undo()
    restore = []
    render(mode)
    if (!modes.includes(mode) || typeof editionFR === 'undefined') return
    const {labels, sections, attributes} = editionFR
    const change = (node, property, value) => {
      const before = node[property]
      restore.push(() => { node[property] = before })
      node[property] = value
    }
    document.documentElement.lang = 'fr'
    for (const [selector, values] of Object.entries(sections)) {
      const elements = document.querySelectorAll(selector)
      // A changed chapter must never shift translations onto unrelated paragraphs.
      if (elements.length !== values.length) {
        console.warn('French edition needs an update for', selector)
        continue
      }
      elements.forEach((el, i) => {
        if (values[i] == null) return
        const original = [...el.childNodes]
        restore.push(() => el.replaceChildren(...original))
        el.innerHTML = values[i]
      })
    }
    for (const link of document.links) {
      const url = new URL(link.href)
      if (link.getAttribute('href').startsWith('#') || url.origin !== location.origin ||
          !/\/archive\/(reader|letters|people|wu-dingli|ziliujing)\/$/.test(url.pathname)) continue
      const original = link.getAttribute('href')
      restore.push(() => link.setAttribute('href', original))
      url.searchParams.set('view', mode)
      link.href = url.href
    }
    const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (!node.parentElement || node.parentElement.closest('script,style,[lang^="zh"],.cn,[data-mode],#lang,select[aria-label^="Reading"]')) continue
      const key = node.data.trim()
      if (key && Object.hasOwn(labels,key)) change(node,'data',node.data.replace(key,()=>labels[key]))
    }
    for (const [selector, attrs] of Object.entries(attributes)) {
      document.querySelectorAll(selector).forEach((el,i) => {
        for (const [attr,value] of Object.entries(attrs)) {
          const old = el.getAttribute(attr)
          restore.push(() => old===null ? el.removeAttribute(attr) : el.setAttribute(attr,old))
          el.setAttribute(attr, Array.isArray(value) ? value[i] : value)
        }
      })
    }
  }
}
