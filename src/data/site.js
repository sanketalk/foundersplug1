export const SITE = {
  name: 'Founders Plug',
  tagline: 'Your Digital Growth Partner Across India',
  location: 'Serving businesses across India',
  phoneDisplay: '81011 39993',
  phoneHref: 'tel:+918101139993',
  whatsappNumber: '918101139993',
  whatsappUrl:
    'https://wa.me/918101139993?text=Hi%20Founders%20Plug%2C%20I%27d%20like%20to%20discuss%20digital%20growth%20for%20my%20business.',
  email: 'founder.sanket@gmail.com',
  emailHref: 'mailto:founder.sanket@gmail.com',
  instagramHandle: '@thefounderfriends',
  instagramUrl: 'https://instagram.com/thefounderfriends',
  description:
    'Founders Plug is a complete digital growth partner that helps businesses build a strong online presence, attract more customers, generate leads, and grow their business through websites, AI solutions, digital marketing, and online visibility.',
  stats: [
    { value: '120+', label: 'Indian brands & founders scaled' },
    { value: '₹42Cr+', label: 'Attributed client revenue generated' },
    { value: '15', label: 'Integrated growth capabilities' },
    { value: '4.9/5', label: 'Average client retention rating' },
  ],
};

export function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(
    customMessage ||
      "Hi Founders Plug, I'd like to book a growth consultation for my business."
  );
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}
