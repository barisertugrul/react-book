import { currencies } from './currencies.js'

function readRate(xml, { code, name }) {
  const node = xml.querySelector(`Currency[CurrencyCode="${code}"]`)
  const read = (tag) => Number(node.querySelector(tag).textContent)
  const unit = read('Unit')
  return {
    code,
    name,
    buying: read('ForexBuying') / unit,
    selling: read('ForexSelling') / unit,
  }
}

export async function getRates(signal) {
  const response = await fetch('/kurlar/today.xml', { signal })
  if (!response.ok) {
    throw new Error(`Sunucu ${response.status} kodunu gönderdi.`)
  }
  const text = await response.text()
  const xml = new DOMParser().parseFromString(text, 'text/xml')
  const root = xml.documentElement
  if (root.nodeName !== 'Tarih_Date') {
    throw new Error('Sunucudan beklenen kur verisi gelmedi.')
  }
  return {
    date: root.getAttribute('Tarih'),
    rates: currencies.map((currency) => readRate(xml, currency)),
  }
}

export function getErrorMessage(error) {
  if (error instanceof TypeError) {
    return 'Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.'
  }
  return error.message
}
