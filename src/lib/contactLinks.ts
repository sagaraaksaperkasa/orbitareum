import {
  CONTACT_EMAIL,
  EMAIL_DEFAULT_SUBJECT,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_NUMBER,
} from "@/constants/contactDetails";

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? WHATSAPP_DEFAULT_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildMailtoUrl(subject?: string): string {
  const encodedSubject = encodeURIComponent(subject ?? EMAIL_DEFAULT_SUBJECT);
  return `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}`;
}

export function formatWhatsAppDisplay(): string {
  const rawNumber = WHATSAPP_NUMBER.trim();
  if (/[xX]/.test(rawNumber)) return rawNumber;

  const digits = rawNumber.replace(/\D/g, "");
  const nationalNumber = digits.startsWith("62")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  if (nationalNumber.length < 4) return rawNumber;

  const groups = [
    nationalNumber.slice(0, 3),
    nationalNumber.slice(3, 7),
    ...(nationalNumber.slice(7).match(/.{1,4}/g) ?? []),
  ].filter(Boolean);

  return `+62 ${groups.join("-")}`;
}
