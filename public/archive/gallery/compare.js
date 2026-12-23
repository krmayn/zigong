const get = id => document.getElementById(id)
const all = [...document.querySelectorAll('figure')]
const form = document.forms[0]
const [q, collection, level] = form.elements
const dialog = document.querySelector('dialog')
const [prev, next, closeBtn] = dialog.querySelectorAll('button')
const modes = [...get('switch').querySelectorAll('button')]
const available = new Set(window.reconstructedViews || [])
get('editions').hidden = !available.size
const photos = new Map(all.map(f => {
  const img = f.querySelector('img')
  const id = Number(f.id.slice(5))
  return [f, {img, thumb:img.src, full:img.dataset.full || img.src, title:img.alt,
    ai:available.has(id) ? 'ai/view-' + id : null}]
}))
let visible = [], idx = 0, edition = false, mode = 0

function filter() {
  const terms = q.value.toLowerCase().trim().split(/\s+/)
  visible = all.filter(f => {
    const text = (f.textContent+' '+f.dataset.credit).toLowerCase()
    f.hidden = Boolean((edition && !photos.get(f).ai) ||
      (level.value && f.dataset.level !== level.value) ||
      (collection.value && collection.value !== f.dataset.group) ||
      terms.some(x => !text.includes(x)))
    return !f.hidden
  })
  get('empty').hidden = visible.length > 0
  form.querySelector('output').textContent = visible.length+' of '+
    (edition ? all.filter(f => photos.get(f).ai).length : all.length)+' views'
}
function setEdition(ai) {
  edition = ai
  mode = ai ? 1 : 0
  get('archive').ariaPressed = String(!ai)
  get('recon').ariaPressed = String(ai)
  for (const [f,p] of photos) {
    const useAI = ai && p.ai
    f.toggleAttribute('data-ai',Boolean(useAI))
    p.img.src = useAI ? p.ai+'-sm.webp' : p.thumb
    p.img.alt = (useAI ? 'AI reconstruction · ' : '') + p.title
    f.querySelector('button').ariaLabel = 'Enlarge '+p.img.alt
  }
  filter()
}
function changeEdition(ai) {
  const url = new URL(location.href)
  if (ai) url.searchParams.set('edition','ai')
  else url.searchParams.delete('edition')
  url.hash = 'editions'
  window.history.replaceState(null,'',url)
  setEdition(ai)
}
get('archive').onclick = () => changeEdition(false)
get('recon').onclick = () => changeEdition(true)

function render() {
  const p = photos.get(visible[idx])
  const selected = p.ai ? mode : 0
  get('switch').hidden = !p.ai
  get('warning').hidden = selected === 0
  get("uncertain").hidden = selected === 0 || visible[idx].dataset.group !== "Fu Chongju"
  modes.forEach((b,i) => b.ariaPressed = String(i === selected))
  const single = get('single'), pair = get('compare')
  pair.hidden = selected !== 2
  single.hidden = selected === 2
  const images = selected === 2 ? [...pair.querySelectorAll('img')] : [single]
  images.forEach((img,i) => {
    const ai = selected === 1 || i === 1
    img.alt = (ai ? 'AI reconstruction · ' : 'Original · ') + p.title
    img.src = ai ? p.ai+'.webp' : p.full
  })
  get('aiLink').hidden = !p.ai
  if (p.ai) get('aiLink').href = p.ai+'.webp'
}
modes.forEach((b,i) => b.onclick = () => { mode = i; render() })
function view(n) {
  idx = (n+visible.length)%visible.length
  const f = visible[idx], p = photos.get(f)
  render()
  dialog.querySelector('strong').textContent = p.title+' · '+f.querySelector('small').textContent
  get('history').innerHTML = f.querySelector('.history')?.innerHTML || ''
  get('credit').textContent = f.dataset.credit
  get('original').href = p.full
  get('source').href = f.dataset.source || f.querySelector('figcaption a').href
  dialog.querySelector('output').textContent = (idx+1)+' / '+visible.length
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
all.forEach(f => f.querySelector('button').onclick = () => {
  mode = edition ? 1 : 0
  view(visible.indexOf(f))
})
prev.ariaLabel = 'Previous image'
next.ariaLabel = 'Next image'
prev.onclick = () => view(idx-1)
next.onclick = () => view(idx+1)
closeBtn.onclick = () => dialog.close()
dialog.onkeydown = e => {
  if (e.key === 'ArrowLeft') prev.click()
  if (e.key === 'ArrowRight') next.click()
}
function reveal() {
  if (!/^#view-\d+$/.test(location.hash)) return
  const target = get(location.hash.slice(1))
  if (target?.hidden) {
    if (!photos.get(target).ai) setEdition(false)
    form.reset()
    filter()
    target.scrollIntoView()
  }
}
window.addEventListener('hashchange',reveal)
form.oninput = filter
form.onreset = () => queueMicrotask(filter)
setEdition(new URLSearchParams(location.search).get('edition') === 'ai')
reveal()
