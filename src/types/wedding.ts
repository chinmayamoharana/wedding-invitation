export interface CeremonyEvent {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  description: string;
  dressCode?: string;
  iconType: 'haldi' | 'mehendi' | 'sangeet' | 'wedding' | 'reception' | 'custom';
}

export interface ParentsInfo {
  mother: string;
  father: string;
  familyTitle?: string;
}

export interface VenueInfo {
  name: string;
  tagline?: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl?: string;
  accommodationNote?: string;
  parkingNote?: string;
}

export interface MusicInfo {
  title: string;
  artist?: string;
  audioUrl: string;
  fallbackSynthesizer?: boolean;
}

export interface SocialSharingInfo {
  whatsappMessage: string;
  shareTitle: string;
  hashtags?: string;
}

export interface ScratchSecretInfo {
  heading: string;
  subtitle: string;
  dateReveal: string;
  dayReveal: string;
  timeReveal: string;
  venueReveal: string;
  message: string;
}

export interface WeddingConfig {
  brideName: string;
  brideFullName: string;
  groomName: string;
  groomFullName: string;
  coupleTagline: string;
  welcomeSubtitle: string;
  invitationHeading: string;
  invitationMessage: string;
  brideParents: ParentsInfo;
  groomParents: ParentsInfo;
  grandparents?: {
    bride?: string;
    groom?: string;
  };
  weddingDateISO: string; // ISO 8601 string for countdown
  weddingDateDisplay: string;
  weddingTimeDisplay: string;
  timezone: string;
  venue: VenueInfo;
  ceremonies: CeremonyEvent[];
  music: MusicInfo;
  socialSharing: SocialSharingInfo;
  scratchSecret: ScratchSecretInfo;
}

export interface BlessingMessage {
  id: string;
  guestName: string;
  relationship?: string;
  message: string;
  attendance?: 'attending' | 'regret' | 'undecided';
  guestCount?: number;
  createdAt: string;
  isPublic: boolean;
}
