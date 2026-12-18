export const email = "hormonevitality@gmail.com"
export const whatsappDisplay = "+251 99 601 3669"
const whatsappNumber = "251996013669"

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function emailLink(subject?: string) {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`
}
