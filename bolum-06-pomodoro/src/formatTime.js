export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const twoDigits = (n) => String(n).padStart(2, '0')

  return `${twoDigits(minutes)}:${twoDigits(seconds)}`
}
