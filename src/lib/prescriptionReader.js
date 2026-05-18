export const MEDICINE_CATALOG = [
  { key: 'metformin', name: 'Metformin 500mg', detail: '1 tablet - Morning and night - After food', icon: 'sun', time: '8:30 AM', refillDay: 5, monthlyQuantity: 60, aliases: ['metformin', 'metfomin'] },
  { key: 'telmisartan', name: 'Telmisartan 40mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '9:00 AM', refillDay: 5, monthlyQuantity: 30, aliases: ['telmisartan', 'telma'] },
  { key: 'atorvastatin', name: 'Atorvastatin 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:00 PM', refillDay: 5, monthlyQuantity: 30, aliases: ['atorvastatin', 'atorva'] },
  { key: 'aspirin', name: 'Aspirin 75mg', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:00 PM', refillDay: 7, monthlyQuantity: 30, aliases: ['aspirin', 'ecosprin'] },
  { key: 'bisoprolol', name: 'Bisoprolol 2.5mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '8:00 AM', refillDay: 7, monthlyQuantity: 30, aliases: ['bisoprolol'] },
  { key: 'rosuvastatin', name: 'Rosuvastatin 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:00 PM', refillDay: 7, monthlyQuantity: 30, aliases: ['rosuvastatin', 'rosuva'] },
  { key: 'thyroxine', name: 'Thyroxine 50mcg', detail: '1 tablet - Early morning - Empty stomach', icon: 'sun', time: '6:30 AM', refillDay: 10, monthlyQuantity: 30, aliases: ['thyroxine', 'thyronorm', 'levothyroxine'] },
  { key: 'vitamin-d3', name: 'Vitamin D3 60000 IU', detail: '1 capsule - Sunday morning - After breakfast', icon: 'sun', time: '9:00 AM', refillDay: 12, monthlyQuantity: 4, aliases: ['vitamin d3', 'vit d3', 'cholecalciferol'] },
  { key: 'calcium-carbonate', name: 'Calcium Carbonate 500mg', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:30 PM', refillDay: 10, monthlyQuantity: 30, aliases: ['calcium carbonate', 'calcium'] },
  { key: 'montelukast', name: 'Montelukast 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:30 PM', refillDay: 8, monthlyQuantity: 30, aliases: ['montelukast', 'montair'] },
  { key: 'levocetirizine', name: 'Levocetirizine 5mg', detail: '1 tablet - Night - Before sleep', icon: 'moon', time: '10:00 PM', refillDay: 8, monthlyQuantity: 30, aliases: ['levocetirizine', 'levocetrizine'] },
  { key: 'budecort', name: 'Budecort Inhaler 200mcg', detail: '2 puffs - Morning and evening', icon: 'sun', time: '7:30 AM', refillDay: 15, monthlyQuantity: 1, aliases: ['budecort', 'budesonide'] },
  { key: 'pantoprazole', name: 'Pantoprazole 40mg', detail: '1 tablet - Morning - Empty stomach', icon: 'sun', time: '7:00 AM', refillDay: 15, monthlyQuantity: 30, aliases: ['pantoprazole', 'pan 40'] },
  { key: 'domperidone', name: 'Domperidone 10mg', detail: '1 tablet - Morning - Before breakfast', icon: 'sun', time: '7:30 AM', refillDay: 15, monthlyQuantity: 30, aliases: ['domperidone'] },
  { key: 'paracetamol', name: 'Paracetamol 500mg', detail: '1 tablet - Only if fever or pain', icon: 'sun', time: '2:00 PM', refillDay: 20, monthlyQuantity: 10, aliases: ['paracetamol', 'acetaminophen', 'dolo'] },
  { key: 'amlodipine', name: 'Amlodipine 5mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '8:00 AM', refillDay: 5, monthlyQuantity: 30, aliases: ['amlodipine'] },
  { key: 'glimepiride', name: 'Glimepiride 1mg', detail: '1 tablet - Evening - Before dinner', icon: 'moon', time: '6:30 PM', refillDay: 5, monthlyQuantity: 30, aliases: ['glimepiride'] },
];

function normalizeText(text = '') {
  return text
    .toLowerCase()
    .replace(/[^\w\s.+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractStrength(text, medicine) {
  const normalizedName = medicine.name.toLowerCase().split(' ')[0];
  const pattern = new RegExp(`${normalizedName}[^\\n\\r]{0,40}?((?:\\d+(?:\\.\\d+)?)\\s*(?:mg|mcg|iu))`, 'i');
  return text.match(pattern)?.[1]?.replace(/\s+/g, '') || medicine.name.split(' ').slice(1).join(' ');
}

function mergeStrength(medicine, rawText) {
  const baseName = medicine.name.split(' ')[0];
  const strength = extractStrength(rawText, medicine);

  return {
    ...medicine,
    id: `ocr-${medicine.key}`,
    name: strength ? `${baseName} ${strength}` : medicine.name,
  };
}

export function extractMedicinesFromText(text = '') {
  const normalized = normalizeText(text);

  return MEDICINE_CATALOG
    .filter((medicine) => medicine.aliases.some((alias) => normalized.includes(normalizeText(alias))))
    .map((medicine) => mergeStrength(medicine, text));
}
