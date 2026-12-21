// Vücut kitle indeksi = kilo / (boy x boy), boy metre cinsinden.
// Sonuç bir ondalık basamağa yuvarlanır.
export function calculateBmi(heightCm, weightKg) {
  const heightM = heightCm / 100
  const bmi = weightKg / (heightM * heightM)
  return Math.round(bmi * 10) / 10
}

// Dünya Sağlık Örgütü'nün yetişkinler için kullandığı aralıklar
export function getCategory(bmi) {
  if (bmi < 18.5) return 'Zayıf'
  if (bmi < 25) return 'Normal'
  if (bmi < 30) return 'Fazla kilolu'
  return 'Obez'
}
