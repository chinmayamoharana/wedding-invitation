import { BlessingMessage } from '../types/wedding';

const STORAGE_KEY = 'pradyumna_subhashree_blessings_v2';
const LEGACY_STORAGE_KEY = 'royal_wedding_blessings_v1';

const INITIAL_BLESSINGS: BlessingMessage[] = [
  {
    id: 'blessing-1',
    guestName: 'Kavita & Sanjay Sahoo',
    relationship: "Groom's Uncle & Aunt",
    message: 'Wishing dear Pradyumna and Subhashree a lifetime of immense happiness, unconditional love, and prosperous togetherness. May Mahadev and Maa Parvati shower their divine grace upon you both!',
    attendance: 'attending',
    guestCount: 2,
    createdAt: '2026-11-10T14:30:00.000Z',
    isPublic: true,
  },
  {
    id: 'blessing-2',
    guestName: 'Dr. Harshvardhan & Meera Prusty',
    relationship: "Bride's Family Friends",
    message: 'We have watched Subhashree grow into such a graceful soul. Seeing you and Pradyumna together brings pure joy to our hearts. Looking forward to celebrating this magical wedding at Radha Shanti Palace!',
    attendance: 'attending',
    guestCount: 2,
    createdAt: '2026-11-12T09:15:00.000Z',
    isPublic: true,
  },
  {
    id: 'blessing-3',
    guestName: 'Rohan Mehta & Sanya Kapoor',
    relationship: 'College Best Friends',
    message: 'From college library discussions to dancing at your wedding sangeet! Pradyumna and Subhashree, you guys are made for each other. Cannot wait to celebrate at Radha Shanti Palace & Monarch Signature! 🥂✨',
    attendance: 'attending',
    guestCount: 2,
    createdAt: '2026-11-15T18:45:00.000Z',
    isPublic: true,
  },
  {
    id: 'blessing-4',
    guestName: 'Rahul & Family',
    relationship: 'Family Friends',
    message: 'Warmest congratulations to Subhashree & Pradyumna and both the Prusty & Sahoo families! Looking forward to joining the wedding at Radha Shanti Palace and the reception at Monarch Signature.',
    attendance: 'attending',
    guestCount: 4,
    createdAt: '2026-12-01T10:30:00.000Z',
    isPublic: true,
  },
];

export const getStoredBlessings = (): BlessingMessage[] => {
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with curated initial blessings on first load
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLESSINGS));
      return INITIAL_BLESSINGS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_BLESSINGS;
  } catch (e) {
    console.error('Failed to read blessings from LocalStorage', e);
    return INITIAL_BLESSINGS;
  }
};

export const saveBlessing = (
  newBlessing: Omit<BlessingMessage, 'id' | 'createdAt'>
): BlessingMessage => {
  const current = getStoredBlessings();
  const created: BlessingMessage = {
    ...newBlessing,
    id: `blessing-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
  };

  const updated = [created, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    // Dispatch custom event for cross-component reactive updates
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('blessing-added', { detail: created }));
    }
  } catch (e) {
    console.error('Failed to persist blessing into LocalStorage', e);
  }

  return created;
};

export const resetBlessingsToDefault = (): BlessingMessage[] => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLESSINGS));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('blessing-added'));
    }
  } catch (e) {
    console.error('Failed to reset blessings', e);
  }
  return INITIAL_BLESSINGS;
};
