import { WeddingConfig } from '../types/wedding';

export const weddingConfig: WeddingConfig = {
  brideName: 'Subhashree',
  brideFullName: 'Subhashree Prusty',
  groomName: 'Pradyumna',
  groomFullName: 'Pradyumna Sahoo',
  coupleTagline: 'Two souls, one sacred journey woven with love, tradition, and timeless blessings.',
  welcomeSubtitle: 'Together with our families, we invite you to celebrate our wedding.',

  invitationHeading: 'With the blessings of our families',
  invitationMessage:
    'Two hearts, two families, and one beautiful journey. With immense joy and gratitude, we invite you to join us as we celebrate the beginning of our forever.',

  brideParents: {
    mother: 'Smt. Baijayanti Prusty',
    father: 'Shri Ajaya Prusty',
    familyTitle: 'The Prusty Family',
  },

  groomParents: {
    mother: 'Smt. Satyabhama Sahoo',
    father: 'Shri Pravakara Sahoo',
    familyTitle: 'The Sahoo Family',
  },

  // Upcoming marriage date: 20th January 2027
  weddingDateISO: '2027-01-20T19:15:00+05:30',
  weddingDateDisplay: 'Wednesday, January 20, 2027',
  weddingTimeDisplay: 'Shubh Vivah Muhurat: 07:15 PM IST',
  timezone: 'Asia/Kolkata (IST)',

  venue: {
    name: 'Radha Shanti Palace',
    tagline: 'Where royal heritage, sacred traditions, and timeless blessings meet.',
    addressLine1: 'Radha Shanti Palace (Marriage Venue)',
    addressLine2: 'Reception: Monarch Signature, Cuttack Puri Bypass Road',
    city: 'Cuttack',
    state: 'Odisha',
    pincode: '753012',
    googleMapsUrl: 'https://maps.google.com/?q=Radha+Shanti+Palace',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Radha+Shanti+Palace&t=&z=14&ie=UTF8&iwloc=&output=embed',
    accommodationNote:
      'Comfortable guest suites have been reserved for our loved ones. Hospitality assistance will be available throughout the celebrations.',
    parkingNote:
      'Complimentary valet parking is arranged for all guests at Radha Shanti Palace and Monarch Signature, Cuttack Puri Bypass Road.',
  },

  ceremonies: [
    {
      id: 'haldi',
      name: 'Haldi Utsav',
      subtitle: 'Auspicious Turmeric & Marigold Celebrations',
      date: 'Tuesday, January 19, 2027',
      day: 'Tuesday',
      time: '10:00 AM onwards',
      venue: 'Radha Shanti Palace Courtyard',
      description:
        'A vibrant morning of golden hues, fragrant turmeric, traditional folk songs, and joyful laughter as we bless the bride and groom.',
      dressCode: 'Shades of Yellow, Ochre & Marigold',
      iconType: 'haldi',
    },
    {
      id: 'mehendi-sangeet',
      name: 'Mehendi & Sangeet Night',
      subtitle: 'Henna Whispers & Melodic Beats',
      date: 'Tuesday, January 19, 2027',
      day: 'Tuesday',
      time: '06:30 PM onwards',
      venue: 'Radha Shanti Palace Lawns',
      description:
        'An enchanting evening of intricate henna artistry, traditional dances, soulful musical performances, and delectable feasts under the stars.',
      dressCode: 'Indo-Western, Regal Greens & Vibrant Pastels',
      iconType: 'mehendi',
    },
    {
      id: 'wedding',
      name: 'Vedic Vivah Sanskar',
      subtitle: 'The Sacred Seven Pheras',
      date: 'Wednesday, January 20, 2027',
      day: 'Wednesday',
      time: 'Baraat: 05:00 PM | Varmala: 06:30 PM | Pheras: 07:15 PM',
      venue: 'Radha Shanti Palace',
      description:
        'Under the sacred Vedic chants and holy fire, two souls unite for seven lifetimes of love, dharma, and eternal togetherness.',
      dressCode: 'Traditional Royal Attire (Silk Sarees, Sherwanis, Turbans)',
      iconType: 'wedding',
    },
    {
      id: 'reception',
      name: 'Royal Reception',
      subtitle: 'An Evening of Toasts & Celebrations',
      date: 'Friday, January 29, 2027',
      day: 'Friday',
      time: '07:30 PM onwards',
      venue: 'Monarch Signature, Cuttack Puri Bypass Road',
      description:
        'Join us for a grand royal banquet, live music, and heartwarming toasts to celebrate the newlyweds as they embark on their new journey.',
      dressCode: 'Royal Evening Elegance / Sarees & Suits',
      iconType: 'reception',
    },
  ],

  music: {
    title: 'Raag Yaman — Shehnai & Sitar Harmony',
    artist: 'Traditional Auspicious Melody',
    audioUrl:
      'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=indian-traditional-background-music-112199.mp3',
    fallbackSynthesizer: true,
  },

  socialSharing: {
    shareTitle: 'Subhashree & Pradyumna Wedding Celebration',
    whatsappMessage:
      '✨ Warm Greetings! With the blessings of our families, we joyfully invite you to celebrate the wedding of Subhashree & Pradyumna on January 20, 2027 at Radha Shanti Palace, and Reception on January 29, 2027 at Monarch Signature, Cuttack Puri Bypass Road. Please explore our digital invitation card here: ',
    hashtags: '#PradyumnaWedsSubhashree #SubhashreePradyumna #RoyalWedding2027',
  },

  scratchSecret: {
    heading: 'Auspicious Muhurat Revealed',
    subtitle: 'Mark your calendars for our special days',
    dateReveal: 'Wednesday, January 20, 2027',
    dayReveal: 'Wednesday',
    timeReveal: 'Vivah: 20 Jan • Reception: 29 Jan',
    venueReveal: 'Radha Shanti Palace',
    message: 'Reception: 29 Jan at Monarch Signature, Cuttack Puri Bypass Road',
  },
};
