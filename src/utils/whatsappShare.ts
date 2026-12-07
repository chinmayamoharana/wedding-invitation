import { weddingConfig } from '../config/weddingConfig';

export const getInvitationUrl = (): string => {
  if (typeof window !== 'undefined') {
    return window.location.href;
  }
  return 'https://pradyumna-subhashree-wedding.com';
};

export const generateWhatsAppShareUrl = (): string => {
  const currentUrl = getInvitationUrl();
  const text = `${weddingConfig.socialSharing.whatsappMessage}\n\n🔗 ${currentUrl}\n\n${weddingConfig.socialSharing.hashtags || ''}`;
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text.trim())}`;
};

export const copyInvitationLink = async (): Promise<boolean> => {
  const currentUrl = getInvitationUrl();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(currentUrl);
      return true;
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = currentUrl;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy invitation link', err);
    return false;
  }
};

export const triggerNativeShare = async (): Promise<boolean> => {
  const url = getInvitationUrl();
  if (navigator.share) {
    try {
      await navigator.share({
        title: weddingConfig.socialSharing.shareTitle,
        text: weddingConfig.socialSharing.whatsappMessage,
        url,
      });
      return true;
    } catch {
      // User cancelled or share failed
      return false;
    }
  }
  return false;
};
