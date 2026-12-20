# STB énergie

Site vitrine de STB énergie (Solution Technique du Bâtiment), électricien à Marseille : [stb-energie.fr](https://stb-energie.fr).

## Technologies

- Vite, TypeScript, React
- Tailwind CSS, shadcn/ui
- EmailJS (formulaire de contact)
- Cloudflare Workers (hébergement)

## Développement

Prérequis : Node.js 22 ou plus récent et pnpm.

```sh
git clone https://github.com/madahoff/stb-energie.git
cd stb-energie
pnpm install
pnpm dev
```

Le site est alors disponible sur http://localhost:8080.

## Variables d'environnement

Le formulaire de contact utilise les variables suivantes, à définir dans `.env.local` (valeurs disponibles sur le [tableau de bord EmailJS](https://dashboard.emailjs.com)) :

- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_NOTIFICATION`
- `VITE_EMAILJS_TEMPLATE_AUTOREPLY`

## Scripts

| Commande | Rôle |
| --- | --- |
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Build de production dans `dist/` |
| `pnpm lint` | Analyse ESLint |
| `pnpm preview` | Build puis exécution locale avec Wrangler |
| `pnpm run deploy` | Build puis déploiement sur Cloudflare Workers |

## SEO

- `src/components/seo/Seo.tsx` : titre, description, URL canonique, Open Graph et données structurées de chaque page.
- `src/config/site.ts` : coordonnées de l'entreprise utilisées pour le SEO.
- `src/data/services.ts` : contenu des services ; chaque entrée crée une page `/services/<slug>`.
- `src/config/paths.ts` : pages prérendues et listées dans le sitemap. **Toute nouvelle route doit y être ajoutée**, sinon elle répondra 404 en production.
- `build/prerender.ts` : génère au build le HTML de chaque page, `sitemap.xml` et `404.html`.
