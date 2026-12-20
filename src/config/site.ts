/** Coordonnées et identité de l'entreprise, source unique pour le SEO. */
export const SITE = {
  url: 'https://stb-energie.fr',
  name: 'STB énergie',
  legalName: 'STB énergie - Solution Technique du Bâtiment',
  telephone: '+33652556209',
  email: 'contact@stb-energie.fr',
  ogImage: '/og-image.jpg',
  address: {
    street: '765 boulevard des Ventadouiro',
    postalCode: '13300',
    city: 'Salon-de-Provence',
    region: "Provence-Alpes-Côte d'Azur",
    country: 'FR',
  },
} as const;

export const absoluteUrl = (path: string) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);
