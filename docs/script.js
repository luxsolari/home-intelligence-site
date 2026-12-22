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

const choices = document.querySelectorAll('#choices a')
function selectScreen(link) {
  for (const item of choices) item.setAttribute('aria-current', String(link === item))
  const screen = document.querySelector('figure img')
  screen.src = link.href
  screen.alt = link.firstChild.textContent + ' de Casa Ejemplo'
  for (const target of document.querySelectorAll('figure a')) target.href = link.href
}
for (const link of choices) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    selectScreen(link)
  })
}
selectScreen(choices[0])
