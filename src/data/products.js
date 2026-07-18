// Données produits factices (à remplacer par l'API MongoDB/Express en étape 2)

const img = (name) => new URL(`../assets/products/${name}.jpg`, import.meta.url).href;

export const categories = [
  { id: "vetements", name: "Vêtements", icon: "shirt" },
  { id: "alimentation", name: "Alimentation", icon: "basket" },
  { id: "puericulture", name: "Puériculture", icon: "baby" },
  { id: "jouets", name: "Jouets", icon: "puzzle" },
  { id: "hygiene", name: "Soins & Hygiène", icon: "bath" },
  { id: "securite", name: "Sécurité", icon: "shield" },
];

export const products = [
  {
    id: 1,
    slug: "body-manches-longues-bio",
    name: "Body manches longues coton bio",
    category: "vetements",
    price: 9500,
    oldPrice: 12900,
    rating: 4.8,
    reviews: 132,
    badge: "promo",
    image: img("body"),
    description:
      "Body doux en coton biologique certifié, pressions faciles pour un change rapide. Existe en plusieurs coloris pastel.",
  },
  {
    id: 2,
    slug: "pyjama-molleton-etoiles",
    name: "Pyjama molleton motif étoiles",
    category: "vetements",
    price: 14500,
    rating: 4.6,
    reviews: 87,
    badge: "new",
    image: img("pyjama"),
    description:
      "Pyjama chaud et confortable en molleton, idéal pour les nuits fraîches. Fermeture zippée anti-pince peau.",
  },
  {
    id: 3,
    slug: "lait-infantile-bio-2",
    name: "Lait infantile bio 2ème âge",
    category: "alimentation",
    price: 12500,
    rating: 4.7,
    reviews: 210,
    badge: "best",
    image: img("lait"),
    description:
      "Lait de suite biologique, enrichi en fer et acides gras essentiels pour accompagner la croissance de bébé.",
  },
  {
    id: 4,
    slug: "petits-pots-legumes-bio",
    name: "Assortiment petits pots légumes bio",
    category: "alimentation",
    price: 6500,
    rating: 4.5,
    reviews: 64,
    image: img("petits-pots"),
    description:
      "Lot de 6 petits pots de légumes bio mixés, sans sucres ni sel ajoutés, dès 4 mois.",
  },
  {
    id: 5,
    slug: "poussette-3-en-1-citadine",
    name: "Poussette 3-en-1 citadine",
    category: "puericulture",
    price: 229000,
    oldPrice: 279000,
    rating: 4.9,
    reviews: 58,
    badge: "promo",
    image: img("poussette"),
    description:
      "Poussette compacte et légère avec nacelle, cosy-siège auto et châssis pliable en une main.",
  },
  {
    id: 6,
    slug: "chaise-haute-evolutive",
    name: "Chaise haute évolutive",
    category: "puericulture",
    price: 84500,
    rating: 4.6,
    reviews: 94,
    image: img("chaise"),
    description:
      "Chaise haute réglable en hauteur qui accompagne bébé de 6 mois à 5 ans, plateau amovible lavable.",
  },
  {
    id: 7,
    slug: "berceau-cododo",
    name: "Berceau cododo ajustable",
    category: "puericulture",
    price: 104500,
    rating: 4.7,
    reviews: 41,
    badge: "new",
    image: img("berceau"),
    description:
      "Berceau cododo à fixer au lit parental, matelas respirant inclus, hauteur réglable sur 9 positions.",
  },
  {
    id: 8,
    slug: "doudou-lapin-musical",
    name: "Doudou lapin musical",
    category: "jouets",
    price: 11000,
    rating: 4.8,
    reviews: 176,
    badge: "best",
    image: img("doudou"),
    description:
      "Peluche douce avec boîte à musique intégrée, berceuses apaisantes pour accompagner l'endormissement.",
  },
  {
    id: 9,
    slug: "tapis-eveil-arche-jeux",
    name: "Tapis d'éveil avec arche de jeux",
    category: "jouets",
    price: 26000,
    rating: 4.5,
    reviews: 72,
    image: img("tapis"),
    description:
      "Tapis d'éveil matelassé avec arche amovible et jouets suspendus pour stimuler la motricité de bébé.",
  },
  {
    id: 10,
    slug: "gel-lavant-tete-corps",
    name: "Gel lavant tête et corps hypoallergénique",
    category: "hygiene",
    price: 4900,
    rating: 4.7,
    reviews: 145,
    image: img("gel"),
    description:
      "Formule ultra-douce testée sous contrôle dermatologique et pédiatrique, sans savon ni parfum allergisant.",
  },
  {
    id: 11,
    slug: "lingettes-eau-99-pourcent",
    name: "Lingettes à l'eau 99% (lot de 6)",
    category: "hygiene",
    price: 8500,
    rating: 4.6,
    reviews: 203,
    badge: "best",
    image: img("lingettes"),
    description:
      "Lingettes composées à 99% d'eau, sans alcool ni parabène, idéales pour la peau sensible des nouveau-nés.",
  },
  {
    id: 12,
    slug: "barriere-securite-escalier",
    name: "Barrière de sécurité escalier",
    category: "securite",
    price: 29500,
    rating: 4.4,
    reviews: 38,
    image: img("barriere"),
    description:
      "Barrière robuste à pression, ouverture une main, s'installe sans perçage dans la plupart des embrasures.",
  },
  {
    id: 13,
    slug: "moniteur-audio-video-bebe",
    name: "Moniteur audio-vidéo bébé",
    category: "securite",
    price: 59000,
    oldPrice: 72000,
    rating: 4.8,
    reviews: 121,
    badge: "promo",
    image: img("moniteur"),
    description:
      "Babyphone vidéo avec vision nocturne, portée 300m, écran 4.3 pouces et détection de température.",
  },
  {
    id: 14,
    slug: "cache-prises-lot-20",
    name: "Cache-prises de sécurité (lot de 20)",
    category: "securite",
    price: 4500,
    rating: 4.3,
    reviews: 55,
    image: img("caches"),
    description:
      "Protège efficacement les prises électriques, pose facile sans outil, invisible une fois installé.",
  },
  {
    id: 15,
    slug: "combinaison-hiver-capuche",
    name: "Combinaison hiver à capuche",
    category: "vetements",
    price: 23000,
    rating: 4.6,
    reviews: 49,
    image: img("combinaison"),
    description:
      "Combinaison chaude et imperméable, doublure polaire, idéale pour les sorties hivernales en poussette.",
  },
  {
    id: 16,
    slug: "coffret-biberons-anti-coliques",
    name: "Coffret biberons anti-coliques",
    category: "alimentation",
    price: 16500,
    rating: 4.7,
    reviews: 98,
    badge: "new",
    image: img("biberons"),
    description:
      "Lot de 3 biberons avec système de valve anti-colique, tétines à débit progressif dès la naissance.",
  },
];

export const getProductBySlug = (slug) =>
  products.find((product) => product.slug === slug);

export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
