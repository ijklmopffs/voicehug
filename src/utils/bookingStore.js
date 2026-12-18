const STORAGE_KEY = 'voicehug_bookings_v2';

const SEED_BOOKINGS = [
  {
    refCode: 'VH-202601',
    status: 'crafting',
    occasionId: 'birthday',
    occasionLabel: 'Birthday Surprise',
    callTypeId: 'special',
    callTypeName: 'Special Call',
    price: 18000,
    country: 'Nigeria',
    callRecording: true,
    recipientName: 'Tolu Adebayo',
    recipientPhone: '+234 809 555 0412',
    relationship: 'Sister',
    message:
      'Happy 28th Birthday, Tolu! So proud of your new studio launch. Can’t wait to celebrate properly next month!',
    specialInstruction: 'Pronounced Toe-loo Ah-deh-bah-yo. Please sing a short birthday chorus.',
    date: '2026-12-20',
    timeSlot: '10:30 AM',
    senderName: 'Maya Brooks',
    senderPhone: '+44 7700 900123',
    senderEmail: 'maya@example.com',
    createdAt: '2026-12-10T14:20:00Z',
  },
  {
    refCode: 'VH-202602',
    status: 'completed',
    occasionId: 'appreciation',
    occasionLabel: 'Thank You & Appreciation',
    callTypeId: 'regular',
    callTypeName: 'Regular Call',
    price: 8000,
    country: 'Nigeria',
    callRecording: false,
    recipientName: 'Mrs. Grace Okafor',
    recipientPhone: '+234 803 555 0194',
    relationship: 'Mother',
    message:
      'Mom, thank you for every warm call and encouragement during my move. Love you endlessly!',
    specialInstruction: 'Speak slowly and warmly.',
    date: '2026-12-08',
    timeSlot: '06:00 PM',
    senderName: 'Daniel Okafor',
    senderPhone: '+234 812 555 0990',
    senderEmail: 'daniel@example.com',
    createdAt: '2026-12-06T09:15:00Z',
  },
];

export function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKINGS));
      return SEED_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_BOOKINGS;
  } catch {
    return SEED_BOOKINGS;
  }
}

export function saveBooking(booking) {
  const list = getBookings();
  const next = [booking, ...list];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota issues
  }
  return booking;
}

export function updateBooking(refCode, patch) {
  const list = getBookings();
  const next = list.map((item) =>
    item.refCode.toUpperCase() === refCode.toUpperCase()
      ? { ...item, ...patch }
      : item
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return (
    next.find((item) => item.refCode.toUpperCase() === refCode.toUpperCase()) ||
    null
  );
}

export function findBookings(query) {
  const q = (query || '').trim().toLowerCase();
  const list = getBookings();
  if (!q) return [];
  return list.filter(
    (b) =>
      b.refCode.toLowerCase() === q ||
      b.senderEmail.toLowerCase() === q ||
      b.recipientName.toLowerCase().includes(q)
  );
}

export function generateRefCode() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `VH-${num}`;
}
