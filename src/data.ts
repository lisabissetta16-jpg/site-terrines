/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'saint-jacques-truffe',
    name: 'Saint-Jacques & Truffe',
    description: 'Une alliance prestigieuse de noix de Saint-Jacques de la baie de Saint-Brieuc et de brisures de truffe noire d\'hiver. Une texture fondante d\'un raffinement absolu pour les palais les plus délicats.',
    price: 12.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJxLIh1Myk92VlInej4XMsC5U6vfvmeaueqT_SyWq6-LRQHXAcDQtw-89zfkFgarcq1g2QFYX-grSvCbkcFJUUTkes0_dLrrokIGNY_t28zU8reyww4kNWz2if4jRNwFU6ILt--VewyugX9Z0Xh1qYTs2lzXc-3PyGSmHUrGqolLdNk4KXw5g3C2GYoNSMPAPLTw8alnbrEHRLaQ7C2gs7r2neGZqkYQejFmvrG50u-zr7_hGFDuBFPI9mE4GQdEAAG091ORUCpxGP',
    category: 'coquillages',
    badge: 'Best Seller',
    ingredients: 'Pecten Maximus (noix de Saint-Jacques) 51%, crème fraîche bretonne, lieu jaune sauvage, brisures de truffes noires (Tuber melanosporum) 3%, fleur de sel de Guérande, poivre blanc du moulin.',
    weight: '90g',
    origin: 'Pêché en Atlantique Nord-Est (Manche et Mer Celtique)',
    conservation: 'Conserver à l\'abri de la chaleur et de l\'humidité. Après ouverture, à conserver au frais entre 0°C et +4°C et à consommer sous 48 heures.'
  },
  {
    id: 'homard-armoricaine',
    name: 'Homard à l\'Armoricaine',
    description: 'La quintessence du homard bleu breton rehaussée d\'une sauce armoricaine traditionnelle mijotée au cognac, tomates fraîches, oignons, échalotes et soupçon de piment sauvage.',
    price: 18.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsckthMrikfkp6HqZ7N16XPlAR9Q7cIbR5qxqPkO53s8jEiIfToaIVAqicdjl2-T-7DDHDBqnBN_swR2VZTx5LiNHyMM82IZ-45gKVARuTEO_d7lGJSfwcps3BrxYKEDSqbBbDBBDbDoobLZnK3EAP1p9bwr8x9aUU5bckomGpbfx7GYbrSSoHyNmPoWbPNNJ9JlObRFLxq4HJqEdz3Abg5fS8nbC6blM_3udIx253qMtBPwb7e33rmHnkrepg6m0iceYuOcWTzrPQ',
    category: 'crustaces',
    ingredients: 'Chair de homard bleu (Homarus gammarus) 45%, pavé de cabillaud sauvage, pulpe de tomates de Marmande, oignons doux, échalotes locales, Cognac AOC 4%, beurre doux de baratte, ail de Lautrec, sel marin, pointe d\'Espelette.',
    weight: '90g',
    origin: 'Pêche locale au casier, Côtes d\'Armor, Bretagne',
    conservation: 'Conserves traditionnelles stérilisées. À servir frais sur des toasts de campagne frottés à l\'ail ou du pain de seigle biologique.'
  },
  {
    id: 'maquereau-citron-vert',
    name: 'Maquereau au Citron Vert',
    description: 'Une fraîcheur zestée et acidulée mariant la fermeté du filet de maquereau breton à la vivacité du citron vert et à des herbes aromatiques de notre jardin côtier.',
    price: 9.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGrdv_w2vC7QIc4aCW9GNvQqmDTpnCJUI_-fxtmVk7-2fyZ2x5niz0WmeULPp3aY12fNZjlf4USDkWvH4x_j9pedeGGn9bcqBPnZIHEg2D_JSlogN2CucJRyc1CBRUSF737SYt515-aIucSM9G0sH5AkH270TQcMRXPGzJPYIpyd9a9SN_6ox1LqBRPKQkiXTJ0IeRiTUy7KGthkDC9NlqN7T3GzDStGTTO7MCqFM9mQy_ZBkRuYrcHCOcW0lrzFREHWtVygKXEgUJ',
    category: 'poissons',
    badge: 'Nouveauté',
    ingredients: 'Filets de maquereaux (Scomber scombrus) 60%, huile d\'olive extra vierge pressée à froid, jus et zestes de citrons verts bio 6%, coriandre fraîche, baies roses, fleur de sel d\'Iroise, agar-agar biologique.',
    weight: '100g',
    origin: 'Ligne côtière, Douarnenez, Bretagne',
    conservation: 'Température ambiante. Se déguste idéalement avec un verre de vin blanc sec côtier (Muscadet de Sèvre-et-Maine ou Gros Plant).'
  },
  {
    id: 'sardines-algues-molene',
    name: 'Sardines aux Algues de Molène',
    description: 'Une terrine iodée à base de sardines pêchées de nuit, mariée à un tartare savoureux d\'algues fraîches (dulse, laitue de mer, wakamé) récoltées à la main dans l\'archipel de Molène.',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'poissons',
    ingredients: 'Sardines bretonnes (Sardina pilchardus) 55%, algues marines de l\'archipel de Molène (dulse, wakamé, laitue de mer) 15%, huile de colza de première pression, échalotes, ail, thym frais, sel de mer.',
    weight: '100g',
    origin: 'Pêche côtière durable, Cornouaille, Finistère',
    conservation: 'Conserver à température ambiante. Déguster frais sur des tartines de pain de campagne croustillantes.'
  },
  {
    id: 'crabe-royal-espelette',
    name: 'Crabe Royal au Piment d\'Espelette',
    description: 'L\'élégance du crabe royal (Tourteau d\'exception des roches bretonnes) sublimée par l\'arôme fruité et piquant du piment d\'Espelette AOP des Pyrénées-Atlantiques.',
    price: 14.90,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'crustaces',
    badge: 'Exclusif',
    ingredients: 'Chair fine et morceaux de crabe tourteau de roche 52%, crème fraîche double, jaune d\'œuf de poule élevée en plein air, ciboulette ciselée, piment d\'Espelette AOP 1.2%, sel de Guérande, poivre doux.',
    weight: '90g',
    origin: 'Pêché au casier de roche sauvage proche de Quiberon',
    conservation: 'Pâté stérilisé artisanal sans conservateurs. À placer au réfrigérateur 2 heures avant dégustation.'
  },
  {
    id: 'rillettes-saumon-aneth',
    name: 'Rillettes de Saumon à l\'Aneth',
    description: 'Une texture parfaitement effilochée, alliance de pavé de saumon frais poché lentement et de filet de saumon fumé au bois de hêtre d\'une grande délicatesse aromatique.',
    price: 7.90,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'poissons',
    ingredients: 'Pavés de saumon frais (Salmo salar) 35%, saumon fumé artisanal au bois de hêtre 20%, beurre frais, jus de citron jaune pressé, aneth fraîche 2%, sel marin, graines de moutarde sauvage.',
    weight: '100g',
    origin: 'Élevages certifiés responsables d\'Écosse / Fumé en Bretagne',
    conservation: 'Idéal sur des blinis chauds assortis d\'une crème d\'aneth acidulée au citron vert.'
  },
  {
    id: 'coffret-prestige',
    name: 'Coffret Prestige l\'Écume',
    description: 'Un magnifique plumier en hêtre pyrogravé renfermant une trilogie d\'exception : Saint-Jacques & Truffe, Homard à l\'Armoricaine et Crabe Royal au Piment d\'Espelette.',
    price: 39.00,
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'coffrets',
    badge: 'Cadeau Idéal',
    ingredients: 'Ce coffret réunit 3 bocaux de 90g : Noix de Saint-Jacques & Truffe (90g), Homard à l\'Armoricaine (90g) et Crabe Royal au Piment d\'Espelette. Livré avec un livret d\'idées recettes et un couteau à tartiner en bois fossile de hêtre.',
    weight: '3 x 90g',
    origin: 'Élaboré et assemblé à la main en Bretagne, Finistère Sud',
    conservation: 'Coffret en bois prêt à offrir. Les terrines individuelles se conservent 3 ans à température ambiante avant ouverture.'
  },
  {
    id: 'coffret-decouverte',
    name: 'Coffret Découverte des Phares',
    description: 'Un voyage sensoriel composé de quatre mariages iodés subtils : Maquereau au Citron, Rillettes de Saumon, Sardines aux Algues et notre rillette de cabillaud au poivre de Sichuan.',
    price: 29.00,
    image: 'https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=600&h=400',
    category: 'coffrets',
    ingredients: 'Contient 4 spécialités de la mer de 100g : Maquereau au Citron (100g), Rillettes de Saumon à l\'Aneth (100g), Sardines de l\'Archipel de Molène (100g) et Rillettes de Cabillaud au Citron Mandarine.',
    weight: '4 x 100g',
    origin: 'Pêches artisanales côtières, bretonnes et Atlantique',
    conservation: 'Présentation sous étui cartonné kraft éco-conçu et dorements dorés à chaud.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Jean-Yves Le Guen',
    rating: 5,
    comment: 'La terrine de Saint-Jacques et Truffe est un véritable chef-d\'œuvre gustatif. L\'équilibre est absolument parfait, on sent la texture noble de la noix de Saint-Jacques sans que la truffe n\'écrase le goût iodé.',
    date: '12 Avril 2026',
    productId: 'saint-jacques-truffe'
  },
  {
    id: 'rev-2',
    author: 'Marie-Laure B.',
    rating: 5,
    comment: 'Une expérience de livraison irréprochable et des produits d\'une qualité exceptionnelle. Le coffret Prestige fait un cadeau incroyable de raffinement. Je recommande les yeux fermés !',
    date: '28 Mai 2026',
    productId: 'coffret-prestige'
  },
  {
    id: 'rev-3',
    author: 'Chef Antoine Rostang',
    rating: 5,
    comment: 'En tant que chef, je suis impressionné par la pureté de la terrine de homard à l\'Armoricaine. Pas de liants bas de gamme, pas d\'arômes artificiels, que de la vraie matière noble avec un Cognac bien dosé.',
    date: '03 Juin 2026',
    productId: 'homard-armoricaine'
  },
  {
    id: 'rev-4',
    author: 'Hervé C.',
    rating: 4,
    comment: 'Un apéritif frais et tonique grâce au Maquereau de ligne et sa pointe de citron vert. C\'est léger, moderne et tout le monde en redemande sur les blinis chauds.',
    date: '31 Mai 2026',
    productId: 'maquereau-citron-vert'
  }
];
