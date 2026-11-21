/**
 * Open a WhatsApp chat for Egyptian mobile numbers without sending or logging a message.
 * Reject landlines and malformed numbers instead of opening a wrong recipient.
 */
export function getWhatsAppChatUrl(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const cleaned = phone.trim();
  if (!cleaned || !/^[+\d\s().-]+$/.test(cleaned)) return null;
  const digits = cleaned.replace(/\D/g, "");
  let normalized: string;
  if (/^01[0125]\d{8}$/.test(digits)) {
    normalized = `20${digits.slice(1)}`;
  } else if (/^201[0125]\d{8}$/.test(digits)) {
    normalized = digits;
  } else if (/^1[0125]\d{8}$/.test(digits)) {
    normalized = `20${digits}`;
  } else if (/^00201[0125]\d{8}$/.test(digits)) {
    normalized = digits.slice(2);
  } else {
    return null;
  }
  return `https://wa.me/${normalized}`;
}
