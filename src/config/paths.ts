import { services, servicePath } from '@/data/services';

/** Pages prérendues au build et listées dans le sitemap. */
export const indexedPaths = [
  '/',
  '/entreprise',
  '/services',
  ...services.map((service) => servicePath(service.slug)),
  '/contact',
  '/mentions-legales',
  '/politique-confidentialite',
  '/cgv',
];

/** Pages prérendues mais exclues du sitemap (noindex). */
export const unlistedPaths = ['/realisations'];
