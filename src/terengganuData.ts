// Skrip, masa kapsyen (saat, dalam klip suara) dan foto bagi video Terengganu.
export type Photo = {
  file: string;
  credit: string;
  /** Titik fokus (object-position) supaya subjek kekal dalam bingkai. */
  focus?: string;
};

export type Scene = {
  number?: number;
  name?: string;
  place?: string;
  /** Tempoh klip suara dalam saat. */
  voice: number;
  photos: Photo[];
  captions: [start: number, text: string][];
};

const ARGENBERG = 'Vyacheslav Argenberg / CC BY 4.0';
const ROSLI = 'Fahmi Rosli / CC BY-SA 4.0';

export const SCENES: Scene[] = [
  {
    voice: 8.6,
    photos: [
      {file: 'redang-3', credit: 'yeowatzup / CC BY 2.0', focus: '64% 50%'},
      {file: 'kenyir-4', credit: 'RoB / CC BY-SA 3.0'},
      {file: 'terapung', credit: 'Falconedc / CC BY-SA 4.0', focus: '60% 62%'},
    ],
    captions: [
      [0, 'Nak bercuti ke pantai cantik,'],
      [1.95, 'tapi tak perlu ke luar negara?'],
      [3.8, 'Jom, kita ke Terengganu!'],
      [5.6, 'Ini enam tempat menarik yang wajib anda singgah.'],
    ],
  },
  {
    number: 1,
    name: 'Pulau Redang',
    place: 'Kuala Nerus',
    voice: 7.82,
    photos: [
      {file: 'redang-1', credit: 'journeytoplaces.com / CC0'},
      {file: 'redang-2', credit: 'Mukherjeesaikat / CC BY-SA 3.0', focus: '55% 50%'},
    ],
    captions: [
      [2.05, 'Pasir putih, air laut yang jernih,'],
      [4.7, 'dan terumbu karang yang cantik untuk snorkeling.'],
    ],
  },
  {
    number: 2,
    name: 'Pulau Perhentian',
    place: 'Besut',
    voice: 9.88,
    photos: [
      {file: 'perhentian-1', credit: ARGENBERG, focus: '55% 50%'},
      {file: 'perhentian-2', credit: ARGENBERG, focus: '45% 50%'},
      {file: 'perhentian-3', credit: ARGENBERG, focus: '65% 50%'},
    ],
    captions: [
      [2.35, 'Airnya biru kehijauan, suasananya santai.'],
      [6.2, 'Sesuai untuk menyelam,'],
      [7.65, 'atau sekadar berehat di tepi pantai.'],
    ],
  },
  {
    number: 3,
    name: 'Masjid Kristal',
    place: 'Pulau Wan Man, Kuala Terengganu',
    voice: 9.1,
    photos: [
      {file: 'kristal-1', credit: 'The Doctor / CC BY-SA 2.0'},
      {file: 'kristal-2', credit: 'DestinationFearFan / CC BY-SA 4.0', focus: '50% 58%'},
    ],
    captions: [
      [3.5, 'Dibina daripada keluli, kaca dan kristal,'],
      [6.85, 'dan dibuka pada tahun 2008.'],
    ],
  },
  {
    number: 4,
    name: 'Jambatan Angkat',
    place: 'Kuala Terengganu',
    voice: 7.01,
    photos: [
      {file: 'drawbridge-2', credit: 'PenangLion / CC BY-SA 4.0', focus: '52% 50%'},
      {file: 'drawbridge-1', credit: 'Dominic Nelson / CC BY-SA 4.0', focus: '72% 50%'},
    ],
    captions: [
      [3.5, 'Ikon bandar yang sangat cantik ketika matahari terbit.'],
    ],
  },
  {
    number: 5,
    name: 'Pasar Payang',
    place: 'Kuala Terengganu',
    voice: 6.77,
    photos: [
      {file: 'payang-1', credit: 'Wiki Farazi / CC0', focus: '42% 50%'},
      {file: 'payang-2', credit: 'Wiki Farazi / CC0'},
    ],
    captions: [
      [2.3, 'Di sini anda boleh cari batik, keropok,'],
      [5.3, 'dan kuih tradisional.'],
    ],
  },
  {
    number: 6,
    name: 'Tasik Kenyir',
    place: 'Hulu Terengganu',
    voice: 10.04,
    photos: [
      {file: 'kenyir-1', credit: 'RoB / CC BY-SA 3.0', focus: '55% 50%'},
      {file: 'kenyir-2', credit: ROSLI, focus: '35% 50%'},
      {file: 'kenyir-3', credit: ROSLI, focus: '50% 70%'},
    ],
    captions: [
      [2.2, 'Tasik buatan terbesar di Malaysia,'],
      [4.45, 'dengan kira-kira 340 buah pulau,'],
      [7.7, 'dikelilingi hutan hujan tropika.'],
    ],
  },
  {
    voice: 11.66,
    photos: [
      {file: 'redang-4', credit: 'WorldTravleerAndPhotoTaker / CC BY-SA 4.0', focus: '35% 50%'},
      {file: 'perhentian-4', credit: ARGENBERG, focus: '75% 50%'},
    ],
    captions: [
      [0, 'Satu tip: kalau nak ke pulau,'],
      [2.35, 'pergilah antara April hingga Oktober,'],
      [5.1, 'sebab banyak resort tutup pada musim tengkujuh.'],
      [8.2, 'Jadi, mana satu pilihan anda?'],
    ],
  },
];
