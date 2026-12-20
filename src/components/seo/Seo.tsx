import { Helmet } from 'react-helmet-async';
import { SITE, absoluteUrl } from '@/config/site';

export interface Breadcrumb {
  name: string;
  path: string;
}

interface SeoProps {
  title: string;
  description: string;
  /** Chemin canonique de la page, sans slash final (ex. « /contact »). */
  path?: string;
  noindex?: boolean;
  /** Fil d'Ariane, sans l'accueil (ajouté automatiquement). */
  breadcrumbs?: Breadcrumb[];
  /** Données structurées propres à la page. */
  jsonLd?: Record<string, unknown>[];
}

const business = {
  '@type': 'Electrician',
  '@id': `${SITE.url}/#entreprise`,
  name: SITE.name,
  alternateName: 'Solution Technique du Bâtiment',
  url: absoluteUrl('/'),
  logo: absoluteUrl('/icon-192.png'),
  image: absoluteUrl(SITE.ogImage),
  telephone: SITE.telephone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  areaServed: [
    { '@type': 'City', name: 'Salon-de-Provence' },
    { '@type': 'City', name: 'Marseille' },
    { '@type': 'AdministrativeArea', name: SITE.address.region },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#site`,
  url: absoluteUrl('/'),
  name: SITE.name,
  inLanguage: 'fr-FR',
  publisher: { '@id': business['@id'] },
};

const Seo = ({ title, description, path, noindex = false, breadcrumbs = [], jsonLd = [] }: SeoProps) => {
  const url = path ? absoluteUrl(path) : undefined;
  const image = absoluteUrl(SITE.ogImage);

  const graph: Record<string, unknown>[] = [business, website, ...jsonLd];
  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Accueil', path: '/' }, ...breadcrumbs].map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    });
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {url && !noindex && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Logo STB - Solutions Techniques du Bâtiment" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
        </script>
      )}
    </Helmet>
  );
};

export default Seo;
