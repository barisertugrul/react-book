const BASE_URL =
  'https://barisertugrul.github.io/react-book/api/yaratiklar'

export async function getJson(path, signal) {
  const response = await fetch(`${BASE_URL}/${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Sunucu ${response.status} kodunu gönderdi.`)
  }
  return response.json()
}

export function getImageUrl(image) {
  return `${BASE_URL}/${image}`
}

export function getErrorMessage(error) {
  if (error instanceof TypeError) {
    return 'Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.'
  }
  return error.message
}
