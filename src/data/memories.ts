// ============================================================
// MEMORIES GALLERY DATA
// Ritik: Yahan nayi photos add karne ke liye bas array mein ek
// naya object add karo aur photo ko /public/images/ mein rakho!
// ============================================================

export interface MemoryPhoto {
  id: string;
  src?: string;
  isPlaceholder?: boolean;
  title: string;
  caption: string;
  dateLabel: string;
  rotationClass: string;
}

export const memoriesGallery: MemoryPhoto[] = [
  {
    id: 'mem-blue-dress',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_2.04.48_AM_17dc5dfe.jpeg',
    title: 'Royal Blue Mein Meri Naina',
    caption: 'Tumhara favourite blue colour aur tum — dono ek saath kamaal lagte ho.',
    dateLabel: 'Real Photo · Favourite Frame',
    rotationClass: '-rotate-2',
  },
  {
    id: 'mem-first-rose',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_1.23.47_AM_8d513cff.jpeg',
    title: 'Woh Pehla Rose',
    caption: 'Park wali pehli mulaqat ka tohfa, jo aaj bhi almari mein sambhal kar rakha hai.',
    dateLabel: 'Real Photo · First Meeting',
    rotationClass: 'rotate-1',
  },
  {
    id: 'mem-placeholder-1',
    isPlaceholder: true,
    title: 'Hamari Agli Selfie Slot',
    caption: 'Placeholder: Yahan Ritik aur Naina ki ek cute si saath wali photo lagne wali hai.',
    dateLabel: 'Photo Placeholder · Coming Soon',
    rotationClass: '-rotate-1',
  },
  {
    id: 'mem-placeholder-2',
    isPlaceholder: true,
    title: 'Long Drive Ya Chai Date',
    caption: 'Placeholder: Yahan hamari kisi pyari si outing ki photo add karenge.',
    dateLabel: 'Photo Placeholder · Add Later',
    rotationClass: 'rotate-2',
  },
  {
    id: 'mem-placeholder-3',
    isPlaceholder: true,
    title: 'Birthday Celebration Frame',
    caption: 'Placeholder: 25 December 2026 ki sabse pyaari birthday photo ke liye jagah.',
    dateLabel: 'Photo Placeholder · 25 Dec 2026',
    rotationClass: '-rotate-1',
  },
  {
    id: 'mem-placeholder-4',
    isPlaceholder: true,
    title: 'Ek Aur Sweet Yaad',
    caption: 'Placeholder: Jab bhi hum milenge, ek aur Polaroid yahan jud jaayegi.',
    dateLabel: 'Photo Placeholder · Future Memory',
    rotationClass: 'rotate-1',
  },
];
