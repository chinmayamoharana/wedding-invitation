export interface GuestInfo {
  slug: string;
  displayName: string;
  greeting: string;
  isPersonalized: boolean;
}

const PRESET_GUESTS: Record<string, GuestInfo> = {
  'rahul-family': {
    slug: 'rahul-family',
    displayName: 'Rahul & Family',
    greeting: 'Dear Rahul & Family',
    isPersonalized: true,
  },
  general: {
    slug: 'general',
    displayName: 'Family & Friends',
    greeting: 'Dear Family & Friends',
    isPersonalized: false,
  },
};

function formatSlug(slug: string): string {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) =>
      word.toLowerCase() === 'and'
        ? '&'
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ');
}

export function resolveGuestFromUrl(): GuestInfo {
  if (typeof window === 'undefined') {
    return PRESET_GUESTS['rahul-family'];
  }

  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest')?.trim().toLowerCase();

  if (!raw) {
    return PRESET_GUESTS['rahul-family'];
  }

  if (PRESET_GUESTS[raw]) {
    return PRESET_GUESTS[raw];
  }

  const formatted = formatSlug(raw);
  return {
    slug: raw,
    displayName: formatted,
    greeting: `Dear ${formatted}`,
    isPersonalized: true,
  };
}

export function getPersonalizedInviteLink(slug: string): string {
  if (typeof window === 'undefined') {
    return `?guest=${encodeURIComponent(slug)}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('guest', slug);
  return url.toString();
}
