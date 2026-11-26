import { company } from '../data/site'

export function whatsappLink(message = 'Hi, I would like a free solar consultation.') {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const callHref = company.phones[0].href

export function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}
