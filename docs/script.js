const payments = document.querySelector('fieldset')
const money = new Intl.NumberFormat('es-AR')
function project() {
  const salary = 1200000
  const bills = [...payments.querySelectorAll(':checked')]
  const spent = bills.reduce((sum, bill) => sum + Number(bill.value), 0)
  document.querySelector('output').value = '$ ' + money.format(salary - spent)
  document.querySelector('.bar').style.setProperty('--spent', spent / salary * 100 + '%')
}
payments.addEventListener('change', project)
project()

// Keep ordinary image links available when JavaScript is disabled.
const viewer = document.querySelector('dialog')
const photo = viewer.querySelector('img')
const slides = []
let current = 0

function intercept(link, action) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    action()
  })
}

const canvas = viewer.querySelector('.canvas')
const magnify = viewer.querySelector('#magnify')
function setZoom(active) {
  canvas.classList.toggle('magnified', active)
  magnify.setAttribute('aria-pressed', String(active))
  magnify.textContent = active ? 'Zoom −' : 'Zoom +'
  canvas.scrollTo(0, 0)
}
magnify.onclick = photo.onclick = () => setZoom(!canvas.classList.contains('magnified'))

function openSlide(index) {
  setZoom(false)
  current = (index + slides.length) % slides.length
  const {src, title} = slides[current]
  photo.src = src
  photo.alt = title + ' en Casa Ejemplo'
  viewer.querySelector('span').textContent = (current + 1) + ' / ' + slides.length + ' · ' + title
  viewer.querySelector('#original').href = src
  if (!viewer.open) viewer.showModal()
}

for (const tour of document.querySelectorAll('.tour')) {
  const links = tour.querySelectorAll('.choices a')
  const preview = tour.querySelector('img')
  const zoom = tour.querySelectorAll('.zoom')
  let selected
  for (const link of links) {
    const title = link.firstChild.textContent
    const index = slides.push({title, src: link.href}) - 1
    function select() {
      selected = index
      for (const item of links) item.setAttribute('aria-current', String(link === item))
      preview.src = link.href
      preview.alt = title + ' en Casa Ejemplo'
      tour.querySelector('figcaption span').textContent = title
      for (const target of zoom) target.href = link.href
    }
    intercept(link, select)
    if (link === links[0]) select()
  }
  for (const target of zoom) intercept(target, () => openSlide(selected))
}

for (const figure of document.querySelectorAll('.phones figure')) {
  const title = figure.querySelector('span').textContent + ' · Celular'
  const index = slides.push({title, src: figure.querySelector('img').src}) - 1
  for (const link of figure.querySelectorAll('a')) intercept(link, () => openSlide(index))
}

viewer.querySelector('#close').onclick = () => viewer.close()
viewer.querySelector('#next').onclick = () => openSlide(current + 1)
viewer.querySelector('#back').onclick = () => openSlide(current - 1)
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') openSlide(current + 1)
  if (event.key === 'ArrowLeft') openSlide(current - 1)
})
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close()
})
