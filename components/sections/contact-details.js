// Fill these in and the buttons appear on the Contact page. Empty ones stay hidden.
const details = {
  email: '', // e.g. 'name@company.com'
  phone: '', // with country code
  whatsapp: '', // digits only, with country code
};

export const contactActions = [
  details.email && [`mailto:${details.email}`, 'Write to us'],
  details.whatsapp && [`https://wa.me/${details.whatsapp}`, 'Message on WhatsApp'],
  details.phone && [`tel:${details.phone.replace(/\s/g, '')}`, `Call ${details.phone}`],
].filter(Boolean);
