import {
  Zap, Thermometer, Home, Wifi, Shield, Lightbulb, Bell, Lock, Snowflake, Plug,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  slug: string;
  icon: LucideIcon;
  category: 'Courant Fort' | 'Courant Faible';
  title: string;
  description: string;
  features: string[];
  /** Contenu de la page dédiée. */
  heading: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  faq: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: 'electricite-generale',
    icon: Zap,
    category: 'Courant Fort',
    title: 'Électricité Générale',
    description: 'Installation, rénovation, dépannage et mise aux normes de vos installations électriques.',
    features: ['Tableaux électriques', 'Cheminement', 'Appareillage', 'Câblage'],
    heading: 'Électricité générale',
    seoTitle: 'Électricité générale à Salon-de-Provence | STB énergie',
    seoDescription:
      'Installation, rénovation, dépannage et mise aux normes électriques à Salon-de-Provence, Marseille et en PACA. Logements et locaux professionnels.',
    intro: [
      "Construction neuve, rénovation d'un appartement ancien, remplacement d'un tableau ou recherche de panne : nous prenons en charge l'ensemble de votre installation électrique, dans les logements comme dans les locaux tertiaires.",
      "Nous commençons par examiner l'existant et vos usages, puis nous vous proposons une solution technique et économique adaptée : répartition des circuits, protections, cheminement des câbles et choix de l'appareillage.",
    ],
    faq: [
      {
        question: 'Quand faut-il mettre une installation électrique aux normes ?',
        answer:
          "La norme NF C 15-100 s'applique aux installations neuves et aux rénovations complètes. Pour une installation ancienne, des signes comme l'absence de prise de terre, des fusibles d'origine, des disjonctions répétées ou des prises qui chauffent justifient un contrôle.",
      },
      {
        question: "Le diagnostic électrique est-il obligatoire pour vendre ou louer ?",
        answer:
          "Oui, lorsque l'installation du logement a plus de 15 ans. Il signale les anomalies et permet de cibler les travaux de mise en sécurité à prévoir.",
      },
      {
        question: "Qu'est-ce que l'attestation Consuel ?",
        answer:
          "C'est le document qui atteste la conformité d'une installation aux règles de sécurité. Il est demandé pour la mise en service d'une installation neuve ou après une rénovation complète avec mise hors tension par le distributeur.",
      },
    ],
  },
  {
    slug: 'vmc-chauffage',
    icon: Thermometer,
    category: 'Courant Fort',
    title: 'VMC & Chauffage',
    description:
      'Systèmes de ventilation mécanique contrôlée et solutions de chauffage électrique performantes et économiques.',
    features: ['VMC simple flux', 'VMC double flux', 'Radiateurs électriques', 'Plancher chauffant'],
    heading: 'VMC et chauffage électrique',
    seoTitle: 'VMC et chauffage à Salon-de-Provence | STB énergie',
    seoDescription:
      'Installation de VMC simple ou double flux, radiateurs électriques et plancher chauffant à Salon-de-Provence, Marseille et dans toute la région PACA.',
    intro: [
      "Une ventilation efficace évacue l'humidité et renouvelle l'air intérieur, tandis qu'un chauffage bien dimensionné évite les consommations inutiles. Les deux se pensent ensemble, surtout en rénovation.",
      'Nous installons et remplaçons les VMC simple et double flux, les radiateurs électriques et les planchers chauffants, en tenant compte de la surface, de l’isolation et de la configuration de vos pièces.',
    ],
    faq: [
      {
        question: 'VMC simple flux ou double flux : laquelle choisir ?',
        answer:
          "La simple flux extrait l'air vicié des pièces humides ; elle est plus simple et moins coûteuse à poser. La double flux récupère en plus la chaleur de l'air extrait pour préchauffer l'air neuf, mais demande un second réseau de gaines, plus facile à prévoir dans le neuf ou une rénovation importante.",
      },
      {
        question: 'Comment savoir si ma ventilation est insuffisante ?',
        answer:
          "De la buée persistante sur les vitres, des odeurs qui stagnent ou des traces de moisissure sont des signes fréquents. Il faut alors vérifier le moteur, les bouches d'extraction et les entrées d'air.",
      },
    ],
  },
  {
    slug: 'eclairage',
    icon: Lightbulb,
    category: 'Courant Fort',
    title: 'Éclairage',
    description: "Conception et installation de systèmes d'éclairage en solutions économiques.",
    features: ['Éclairage intérieur', 'Éclairage extérieur', 'Automatisation', 'Mise en valeur'],
    heading: 'Éclairage intérieur et extérieur',
    seoTitle: 'Éclairage intérieur et extérieur | STB énergie',
    seoDescription:
      "Conception et installation d'éclairage intérieur et extérieur, automatisation et mise en valeur à Salon-de-Provence, Marseille et en région PACA.",
    intro: [
      "Un bon éclairage combine confort, sécurité et maîtrise de la consommation. Nous étudions l'usage de chaque espace avant de proposer l'emplacement des points lumineux, leur puissance et leur commande.",
      "Nous intervenons en intérieur comme en extérieur : pièces de vie, bureaux, commerces, allées, façades et jardins, avec la possibilité d'automatiser l'allumage.",
    ],
    faq: [
      {
        question: "Comment réduire la consommation d'un éclairage existant ?",
        answer:
          "Le passage aux LED est généralement le levier principal. Des détecteurs de présence, des minuteries ou une gestion selon la lumière du jour évitent ensuite d'éclairer les espaces inoccupés.",
      },
      {
        question: "Quelles précautions pour l'éclairage extérieur ?",
        answer:
          "Les luminaires et les raccordements doivent avoir un indice de protection adapté à l'humidité et aux projections d'eau, et le circuit doit être correctement protégé au tableau.",
      },
    ],
  },
  {
    slug: 'domotique',
    icon: Home,
    category: 'Courant Fort',
    title: 'Domotique',
    description:
      "Automatisation et contrôle intelligent de votre habitat pour plus de confort, de sécurité et d'économies d'énergie.",
    features: ['Gestion éclairage', 'Volets roulants', 'Thermostat connecté'],
    heading: 'Domotique et maison connectée',
    seoTitle: 'Domotique à Salon-de-Provence et Marseille | STB énergie',
    seoDescription:
      "Installation domotique : éclairage, volets roulants et thermostat connecté. Confort et économies d'énergie à Salon-de-Provence, Marseille et en PACA.",
    intro: [
      "La domotique centralise la commande de vos équipements : éclairage, volets roulants et chauffage peuvent être pilotés ensemble, programmés ou adaptés à votre présence.",
      "Nous définissons avec vous les scénarios réellement utiles au quotidien, installons les équipements et vous formons à leur utilisation.",
    ],
    faq: [
      {
        question: 'Peut-on installer la domotique dans un logement existant ?',
        answer:
          "Oui. Des solutions sans fil permettent d'équiper un logement sans refaire tout le câblage. Les systèmes filaires sont plutôt à prévoir lors d'une construction ou d'une rénovation lourde.",
      },
      {
        question: 'Faut-il tout équiper en une seule fois ?',
        answer:
          "Non. On peut commencer par un usage, comme les volets ou le thermostat, puis compléter. Il est préférable de choisir dès le départ un système évolutif.",
      },
    ],
  },
  {
    slug: 'climatisation',
    icon: Snowflake,
    category: 'Courant Fort',
    title: 'Climatisation',
    description:
      'Climatisation réversible, pompes à chaleur et systèmes gainables pour un confort thermique optimal en toute saison.',
    features: ['Clim réversible', 'Pompe à chaleur', 'Gainable', 'Entretien'],
    heading: 'Climatisation et pompe à chaleur',
    seoTitle: 'Climatisation à Salon-de-Provence | STB énergie',
    seoDescription:
      'Climatisation réversible, pompe à chaleur et système gainable : installation et entretien à Salon-de-Provence, Marseille et dans toute la région PACA.',
    intro: [
      "En Provence, une climatisation réversible rafraîchit les pièces l'été et peut les chauffer l'hiver. Son efficacité dépend d'abord de son dimensionnement et de l'emplacement des unités.",
      "Nous vous aidons à choisir entre unités murales et système gainable selon la configuration de vos locaux, puis nous assurons l'installation et l'entretien.",
    ],
    faq: [
      {
        question: "Quelle différence entre un split mural et un système gainable ?",
        answer:
          "Le split mural traite une pièce avec une unité visible. Le gainable diffuse l'air dans plusieurs pièces par des gaines cachées en faux plafond ou dans les combles : plus discret, il nécessite de la place pour les conduits.",
      },
      {
        question: "L'entretien d'une climatisation est-il obligatoire ?",
        answer:
          "Les systèmes de climatisation et pompes à chaleur d'une puissance nominale de 4 à 70 kW doivent faire l'objet d'un entretien par un professionnel au moins tous les deux ans. Le nettoyage régulier des filtres reste conseillé entre deux visites.",
      },
    ],
  },
  {
    slug: 'borne-recharge-vehicule-electrique',
    icon: Plug,
    category: 'Courant Fort',
    title: 'Bornes de recharge véhicules',
    description:
      'Installation de bornes de recharge pour véhicules électriques et hybrides, à domicile ou en entreprise.',
    features: ['Borne domicile', 'Borne entreprise', 'Mise aux normes', 'Conseil'],
    heading: 'Bornes de recharge pour véhicules électriques',
    seoTitle: 'Borne de recharge à Salon-de-Provence | STB énergie',
    seoDescription:
      'Installation de bornes de recharge pour véhicules électriques et hybrides, à domicile ou en entreprise, à Salon-de-Provence, Marseille et en PACA.',
    intro: [
      "Recharger son véhicule chez soi ou sur son lieu de travail demande une installation adaptée : la puissance disponible, la distance au tableau et les protections déterminent la solution à retenir.",
      "Nous étudions votre installation, vous conseillons sur la puissance utile à vos trajets et réalisons, si nécessaire, la mise aux normes du circuit avant la pose de la borne.",
    ],
    faq: [
      {
        question: 'Une prise domestique suffit-elle pour recharger un véhicule ?',
        answer:
          "Une prise classique n'est pas conçue pour délivrer une forte intensité pendant de longues heures. Une prise renforcée sur un circuit dédié convient à de faibles besoins ; une borne recharge plus vite et peut gérer la puissance appelée.",
      },
      {
        question: 'Peut-on installer une borne en copropriété ?',
        answer:
          "Oui. Le « droit à la prise » permet à un occupant, propriétaire ou locataire, de demander l'équipement de sa place de stationnement à ses frais. Le projet doit être notifié au syndic ou au propriétaire avant les travaux.",
      },
    ],
  },
  {
    slug: 'controle-acces',
    icon: Lock,
    category: 'Courant Faible',
    title: "Contrôle d'accès",
    description:
      "Systèmes d'interphonie, vidéophonie et contrôle d'accès pour sécuriser vos locaux professionnels et résidentiels.",
    features: ['Interphone', 'Vidéophone', 'Badges', 'Digicodes'],
    heading: "Contrôle d'accès, interphone et vidéophone",
    seoTitle: "Interphone et contrôle d'accès | STB énergie",
    seoDescription:
      "Interphone, vidéophone, badges et digicodes : installation de contrôle d'accès pour logements et locaux à Salon-de-Provence, Marseille et en PACA.",
    intro: [
      "Savoir qui entre, et quand, commence par un système adapté à la fréquentation du lieu. Une maison individuelle, une copropriété et des bureaux n'ont pas les mêmes besoins.",
      "Nous installons interphones, vidéophones, lecteurs de badges et digicodes, et nous vous montrons comment gérer les accès au quotidien.",
    ],
    faq: [
      {
        question: 'Badge ou digicode : que choisir ?',
        answer:
          "Le digicode est simple et ne nécessite aucun support, mais le code circule et doit être changé régulièrement. Le badge est individuel : en cas de perte, il peut être désactivé sans modifier les accès des autres utilisateurs.",
      },
      {
        question: 'Peut-on remplacer un interphone par un vidéophone ?',
        answer:
          "Oui, dans la plupart des cas. Selon le modèle et l'état du câblage, les fils existants peuvent parfois être réutilisés, ce que nous vérifions sur place.",
      },
    ],
  },
  {
    slug: 'reseaux-informatiques',
    icon: Wifi,
    category: 'Courant Faible',
    title: 'Réseaux',
    description:
      'Installation de réseaux téléphoniques et informatiques structurés pour particuliers et entreprises.',
    features: ['Câblage RJ45', 'Baies de brassage'],
    heading: 'Réseaux informatiques et téléphoniques',
    seoTitle: 'Câblage réseau RJ45 et baie de brassage | STB énergie',
    seoDescription:
      'Câblage RJ45, baies de brassage, réseaux informatiques et téléphoniques pour particuliers et entreprises à Salon-de-Provence, Marseille et en PACA.',
    intro: [
      "Un réseau câblé apporte un débit stable là où le Wi-Fi montre ses limites : postes de travail, télévision, caméras ou bornes Wi-Fi réparties dans le bâtiment.",
      "Nous réalisons le câblage RJ45 des logements et des locaux professionnels, ainsi que l'installation et l'organisation des baies de brassage.",
    ],
    faq: [
      {
        question: 'Pourquoi câbler en RJ45 quand on a le Wi-Fi ?',
        answer:
          "Une liaison filaire est plus stable et n'est pas affectée par les murs ou les réseaux voisins. Elle sert aussi à alimenter correctement des points d'accès Wi-Fi éloignés de la box.",
      },
      {
        question: 'À quoi sert une baie de brassage ?',
        answer:
          "Elle regroupe en un seul endroit les arrivées de câbles et les équipements réseau. L'affectation des prises devient plus simple à modifier, et les pannes plus rapides à localiser.",
      },
    ],
  },
  {
    slug: 'alarme-intrusion',
    icon: Bell,
    category: 'Courant Faible',
    title: 'Alarme Intrusion',
    description:
      "Systèmes d'alarme anti-intrusion pour protéger vos biens et votre famille, avec télésurveillance possible.",
    features: ['Détecteurs', "Centrale d'alarme", 'Télésurveillance', 'Application mobile'],
    heading: 'Alarme intrusion',
    seoTitle: 'Alarme intrusion à Salon-de-Provence | STB énergie',
    seoDescription:
      "Installation d'alarme anti-intrusion : détecteurs, centrale, application mobile et télésurveillance à Salon-de-Provence, Marseille et en région PACA.",
    intro: [
      "Une alarme efficace repose sur le bon emplacement des détecteurs autant que sur le matériel. Nous repérons les points d'entrée et les zones de passage avant de proposer une configuration.",
      "La centrale, les détecteurs et l'application mobile sont installés, paramétrés et expliqués. Une télésurveillance peut compléter le dispositif.",
    ],
    faq: [
      {
        question: 'Alarme filaire ou sans fil ?',
        answer:
          "Le sans-fil s'installe rapidement et sans gros travaux, mais ses piles sont à remplacer. Le filaire demande de passer des câbles et se prévoit plutôt pendant un chantier.",
      },
      {
        question: 'Quelle différence entre télésurveillance et application mobile ?',
        answer:
          "Avec l'application, vous recevez vous-même les alertes et décidez de la suite. Avec la télésurveillance, un centre spécialisé reçoit l'alarme et la traite selon les consignes convenues.",
      },
    ],
  },
  {
    slug: 'alarme-incendie',
    icon: Shield,
    category: 'Courant Faible',
    title: 'Alarme Incendie',
    description:
      'Systèmes de sécurité incendie conformes aux normes, essentiels pour les ERP et établissements de santé.',
    features: ['Détecteurs fumée', 'Centrale incendie', 'Sirène', 'Conformité ERP'],
    heading: 'Alarme et sécurité incendie',
    seoTitle: 'Alarme incendie et sécurité ERP | STB énergie',
    seoDescription:
      'Détecteurs de fumée, centrale et sirènes : alarme incendie pour ERP, établissements de santé et locaux à Salon-de-Provence, Marseille et en PACA.',
    intro: [
      "Détecter tôt et alerter clairement : c'est le rôle d'un système d'alarme incendie. Les exigences varient fortement entre un logement, un commerce et un établissement de santé.",
      "Nous installons détecteurs, centrales et sirènes en tenant compte de la réglementation applicable à votre bâtiment, notamment pour les établissements recevant du public (ERP).",
    ],
    faq: [
      {
        question: 'Le détecteur de fumée est-il obligatoire dans un logement ?',
        answer:
          "Oui, tout logement doit être équipé d'au moins un détecteur autonome avertisseur de fumée (DAAF) depuis mars 2015. Sa fourniture incombe au propriétaire et son entretien à l'occupant.",
      },
      {
        question: "Quel type d'alarme pour un ERP ?",
        answer:
          "Le niveau d'équipement dépend du type d'activité, de la catégorie de l'établissement et de la présence de locaux à sommeil. Il se définit au cas par cas à partir du classement du bâtiment.",
      },
    ],
  },
];

export const servicePath = (slug: string) => `/services/${slug}`;

export const getService = (slug?: string) => services.find((service) => service.slug === slug);
