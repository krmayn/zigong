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
  const url = new URL(location.href)
  url.searchParams.set('view', mode)
  history.replaceState(null, '', url)
  try { localStorage.setItem('zigong-reading', mode) } catch {}
  if (anchor && top < innerHeight) window.scrollBy(0, anchor.getBoundingClientRect().top - top)
}
