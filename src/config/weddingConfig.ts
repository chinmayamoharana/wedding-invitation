import { WeddingConfig } from '../types/wedding';

export const weddingConfig: WeddingConfig = {
  brideName: 'Ananya',
  brideFullName: 'Ananya Sharma',
  groomName: 'Aarav',
  groomFullName: 'Aarav Singhania',
  coupleTagline: 'Two souls, one sacred journey woven with love, tradition, and timeless blessings.',
  welcomeSubtitle: 'Together with our families, we invite you to celebrate our wedding.',
  
  invitationHeading: 'With the blessings of our families',
  invitationMessage: 'Two hearts, two families, and one beautiful journey. With immense joy and gratitude, we invite you to join us as we celebrate the beginning of our forever.',
  
  brideParents: {
    mother: 'Smt. Sunita Sharma',
    father: 'Shri Rajesh Sharma',
    familyTitle: 'The Sharma Family',
  },
  
  groomParents: {
    mother: 'Smt. Meenakshi Singhania',
    father: 'Shri Vikram Singhania',
    familyTitle: 'The Singhania Family',
  },
  
  grandparents: {
    bride: 'Blessings of Late Smt. Kamla & Shri Ramswaroop Sharma',
    groom: 'Blessings of Smt. Saraswati & Late Shri Harishankar Singhania',
  },
  
  // Future wedding date (current system time: November 2026)
  weddingDateISO: '2026-12-15T19:15:00+05:30',
  weddingDateDisplay: 'Tuesday, December 15, 2026',
  weddingTimeDisplay: 'Shubh Vivah Muhurat: 07:15 PM IST',
  timezone: 'Asia/Kolkata (IST)',
  
  venue: {
    name: 'The Oberoi Udaivilas',
    tagline: 'Palace of Royal Heritage & Serene Waters',
    addressLine1: 'Badi-Gorela-Mulla Talai Rd, Haridas Ji Ki Magri',
    addressLine2: 'On the tranquil banks of Lake Pichola',
    city: 'Udaipur',
    state: 'Rajasthan',
    pincode: '313001',
    googleMapsUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur',
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.212089307774!2d73.66870077610051!3d24.581896878111956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e541bbfaaf01%3A0xe543e8bbcf469145!2sThe%20Oberoi%20Udaivilas%2C%20Udaipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    accommodationNote: 'Royal heritage rooms have been reserved for our guests. Concierge service will be available 24/7 at the arrival desk.',
    parkingNote: 'Complimentary valet parking and royal boat transfer across Lake Pichola will be arranged for all guests.',
  },
  
  ceremonies: [
    {
      id: 'haldi',
      name: 'Haldi Utsav',
      subtitle: 'Auspicious Turmeric & Marigold Celebrations',
      date: 'Monday, December 14, 2026',
      day: 'Monday',
      time: '10:00 AM onwards',
      venue: 'The Courtyard of Sunflowers, Udaivilas',
      description: 'A vibrant morning of golden hues, fragrant turmeric, traditional folk songs, and joyful laughter as we bless the bride and groom.',
      dressCode: 'Shades of Yellow, Ochre & Marigold',
      iconType: 'haldi',
    },
    {
      id: 'mehendi-sangeet',
      name: 'Mehendi & Sangeet Night',
      subtitle: 'Henna Whispers & Melodic Beats',
      date: 'Monday, December 14, 2026',
      day: 'Monday',
      time: '06:30 PM onwards',
      venue: 'The Royal Crescent Lawns, Udaivilas',
      description: 'An enchanting evening of intricate henna artistry, Rajasthani folk dances, high-spirited musical performances, and delectable feasts under the stars.',
      dressCode: 'Indo-Western, Regal Greens & Vibrant Pastels',
      iconType: 'mehendi',
    },
    {
      id: 'wedding',
      name: 'Vedic Vivah Sanskar',
      subtitle: 'The Sacred Seven Pheras',
      date: 'Tuesday, December 15, 2026',
      day: 'Tuesday',
      time: 'Baraat: 05:00 PM | Varmala: 06:30 PM | Pheras: 07:15 PM',
      venue: 'The Grand Royal Mandap by Lake Pichola',
      description: 'Under the sacred Vedic chants and holy fire, two souls unite for seven lifetimes of love, dharma, and eternal togetherness.',
      dressCode: 'Traditional Royal Attire (Silk Sarees, Sherwanis, Turbans)',
      iconType: 'wedding',
    },
    {
      id: 'reception',
      name: 'Royal Reception',
      subtitle: 'An Evening of Toasts & Celebrations',
      date: 'Wednesday, December 16, 2026',
      day: 'Wednesday',
      time: '07:30 PM onwards',
      venue: 'The Mewar Grand Ballroom, Udaivilas',
      description: 'Join us for a royal banquet, live Sufi ensemble, and heartwarming toasts to celebrate the newlyweds as they embark on their new journey.',
      dressCode: 'Royal Evening Elegance / Black Tie or Royal Bandhgalas',
      iconType: 'reception',
    },
  ],
  
  music: {
    title: 'Raag Yaman — Shehnai & Sitar Harmony',
    artist: 'Traditional Auspicious Melody',
    // Fallback-friendly royal wedding instrumental audio URL
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=indian-traditional-background-music-112199.mp3',
    fallbackSynthesizer: true,
  },
  
  socialSharing: {
    shareTitle: 'Aarav & Ananya Wedding Celebration',
    whatsappMessage: '✨ Warm Greetings! With the blessings of our families, we joyfully invite you to celebrate the royal wedding of Aarav & Ananya on December 15, 2026 at The Oberoi Udaivilas, Udaipur. Please explore our digital invitation card here: ',
    hashtags: '#AaravWedsAnanya #RoyalUdaipurWedding #AnanyaAaravForever',
  },
  
  scratchSecret: {
    heading: 'Auspicious Muhurat Revealed',
    subtitle: 'Mark your calendars for our special day',
    dateReveal: 'Tuesday, December 15, 2026',
    dayReveal: 'Tuesday',
    timeReveal: 'Vivah Muhurat: 07:15 PM IST',
    venueReveal: 'The Oberoi Udaivilas, Udaipur',
    message: 'The day our forever begins!',
  },
};
