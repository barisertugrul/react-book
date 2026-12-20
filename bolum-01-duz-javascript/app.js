const countText = document.querySelector('#count')
const message = document.querySelector('#message')
const likeButton = document.querySelector('#like')
const resetButton = document.querySelector('#reset')

let count = 0

likeButton.addEventListener('click', () => {
  count = count + 1
  countText.textContent = count
  message.textContent = 'Teşekkürler!'
  resetButton.disabled = false
})

resetButton.addEventListener('click', () => {
  count = 0
  countText.textContent = count
  message.textContent = 'Henüz beğeni yok'
  resetButton.disabled = true
})
