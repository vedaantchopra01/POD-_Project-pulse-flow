import { MEDICINE_CATALOG } from './prescriptionReader';

export const DEFAULT_MEDICINES = [
  { id: 'morning-bp', name: 'Amlodipine 5mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '8:00 AM', refillDay: 5, monthlyQuantity: 30 },
  { id: 'morning-sugar', name: 'Metformin 500mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '8:30 AM', refillDay: 5, monthlyQuantity: 60 },
  { id: 'morning-vitamin', name: 'Vitamin D', detail: '1 capsule - Morning - With water', icon: 'sun', time: '9:00 AM', refillDay: 12, monthlyQuantity: 10 },
  { id: 'noon-heart', name: 'Aspirin 75mg', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:00 PM', refillDay: 5, monthlyQuantity: 30 },
  { id: 'noon-calcium', name: 'Calcium Tablet', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:30 PM', refillDay: 10, monthlyQuantity: 30 },
  { id: 'evening-bp', name: 'Telmisartan 40mg', detail: '1 tablet - Evening - Before dinner', icon: 'moon', time: '6:00 PM', refillDay: 5, monthlyQuantity: 30 },
  { id: 'evening-sugar', name: 'Glimepiride 1mg', detail: '1 tablet - Evening - Before dinner', icon: 'moon', time: '6:30 PM', refillDay: 5, monthlyQuantity: 30 },
  { id: 'night-cholesterol', name: 'Atorvastatin 10mg', detail: '1 tablet - Night - After food', icon: 'moon', time: '9:00 PM', refillDay: 5, monthlyQuantity: 30 },
  { id: 'night-stomach', name: 'Pantoprazole 40mg', detail: '1 tablet - Night - Before sleep', icon: 'moon', time: '9:30 PM', refillDay: 15, monthlyQuantity: 30 },
  { id: 'night-sleep', name: 'Melatonin 3mg', detail: '1 tablet - Night - Before sleep', icon: 'moon', time: '10:00 PM', refillDay: 20, monthlyQuantity: 30 },
];

export const SAMPLE_PRESCRIPTIONS = [
  {
    id: 'diabetes-bp',
    title: 'Diabetes + BP',
    doctor: 'Dr. Meera Sharma',
    medicines: [
      { id: 'sample1-metformin', name: 'Metformin 500mg', detail: '1 tablet - Morning and night - After food', icon: 'sun', time: '8:30 AM', refillDay: 5, monthlyQuantity: 60 },
      { id: 'sample1-telmisartan', name: 'Telmisartan 40mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '9:00 AM', refillDay: 5, monthlyQuantity: 30 },
      { id: 'sample1-atorvastatin', name: 'Atorvastatin 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:00 PM', refillDay: 5, monthlyQuantity: 30 },
    ],
  },
  {
    id: 'heart-care',
    title: 'Heart Care',
    doctor: 'Dr. Arjun Rao',
    medicines: [
      { id: 'sample2-aspirin', name: 'Aspirin 75mg', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:00 PM', refillDay: 7, monthlyQuantity: 30 },
      { id: 'sample2-bisoprolol', name: 'Bisoprolol 2.5mg', detail: '1 tablet - Morning - After breakfast', icon: 'sun', time: '8:00 AM', refillDay: 7, monthlyQuantity: 30 },
      { id: 'sample2-rosuvastatin', name: 'Rosuvastatin 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:00 PM', refillDay: 7, monthlyQuantity: 30 },
    ],
  },
  {
    id: 'thyroid-vitamin',
    title: 'Thyroid + Vitamins',
    doctor: 'Dr. Nisha Kapoor',
    medicines: [
      { id: 'sample3-thyroxine', name: 'Thyroxine 50mcg', detail: '1 tablet - Early morning - Empty stomach', icon: 'sun', time: '6:30 AM', refillDay: 10, monthlyQuantity: 30 },
      { id: 'sample3-vitd', name: 'Vitamin D3 60000 IU', detail: '1 capsule - Sunday morning - After breakfast', icon: 'sun', time: '9:00 AM', refillDay: 12, monthlyQuantity: 4 },
      { id: 'sample3-calcium', name: 'Calcium Carbonate 500mg', detail: '1 tablet - Afternoon - After lunch', icon: 'sun', time: '1:30 PM', refillDay: 10, monthlyQuantity: 30 },
    ],
  },
  {
    id: 'respiratory-care',
    title: 'Respiratory Care',
    doctor: 'Dr. Farhan Ali',
    medicines: [
      { id: 'sample4-montelukast', name: 'Montelukast 10mg', detail: '1 tablet - Night - After dinner', icon: 'moon', time: '9:30 PM', refillDay: 8, monthlyQuantity: 30 },
      { id: 'sample4-levocetirizine', name: 'Levocetirizine 5mg', detail: '1 tablet - Night - Before sleep', icon: 'moon', time: '10:00 PM', refillDay: 8, monthlyQuantity: 30 },
      { id: 'sample4-inhaler', name: 'Budecort Inhaler 200mcg', detail: '2 puffs - Morning and evening', icon: 'sun', time: '7:30 AM', refillDay: 15, monthlyQuantity: 1 },
    ],
  },
  {
    id: 'stomach-pain',
    title: 'Stomach + Pain',
    doctor: 'Dr. Kavita Menon',
    medicines: [
      { id: 'sample5-pantoprazole', name: 'Pantoprazole 40mg', detail: '1 tablet - Morning - Empty stomach', icon: 'sun', time: '7:00 AM', refillDay: 15, monthlyQuantity: 30 },
      { id: 'sample5-domperidone', name: 'Domperidone 10mg', detail: '1 tablet - Morning - Before breakfast', icon: 'sun', time: '7:30 AM', refillDay: 15, monthlyQuantity: 30 },
      { id: 'sample5-paracetamol', name: 'Paracetamol 500mg', detail: '1 tablet - Only if fever or pain', icon: 'sun', time: '2:00 PM', refillDay: 20, monthlyQuantity: 10 },
    ],
  },
];

export { MEDICINE_CATALOG };

export function medicineKey(medicine, index) {
  return medicine.id || `${medicine.name}-${medicine.detail}-${index}`;
}

export function getNextRefillDate(refillDay = 5, fromDate = new Date()) {
  const year = fromDate.getFullYear();
  const month = fromDate.getMonth();
  const safeDay = Math.min(Math.max(Number(refillDay) || 5, 1), 28);
  let refillDate = new Date(year, month, safeDay);

  if (refillDate < new Date(year, month, fromDate.getDate())) {
    refillDate = new Date(year, month + 1, safeDay);
  }

  return refillDate;
}

export function formatRefillDate(refillDay, fromDate = new Date()) {
  return getNextRefillDate(refillDay, fromDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getRefillGroups(medicines, fromDate = new Date()) {
  const groups = medicines.reduce((currentGroups, medicine) => {
    const label = formatRefillDate(medicine.refillDay, fromDate);
    const refillDate = getNextRefillDate(medicine.refillDay, fromDate);
    const existing = currentGroups.find((group) => group.date === label);

    if (existing) {
      existing.medicines.push(medicine);
      return currentGroups;
    }

    return [...currentGroups, { date: label, sortTime: refillDate.getTime(), medicines: [medicine] }];
  }, []);

  return groups
    .sort((a, b) => a.sortTime - b.sortTime)
    .map(({ sortTime, ...group }) => group);
}
