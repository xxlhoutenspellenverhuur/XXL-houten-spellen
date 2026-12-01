export interface PhotoAsset {
  src: string | null;
  alt: string;
}

export interface GameItem {
  id: string;
  name: string;
  price: number;
  description: string;
  detail?: string;
  photo: PhotoAsset;
}

export interface PhoneContact {
  display: string;
  tel: string;
  wa: string;
}

export const BUSINESS = {
  name: 'XXL Houten Spellen',
  tagline: 'Handgemaakt in Eindhoven',
  slogan: 'Handgemaakte XXL houten spellen huren in Eindhoven',
  formSubmitId: 'b4b4d0b163b2a9a917fd25f48b83ce82',
  email: 'xxlhoutenspellenverhuur@gmail.com',
  phones: [
    { display: '+31 6 20815877', tel: '+31620815877', wa: '31620815877' },
    { display: '+31 6 46565162', tel: '+31646565162', wa: '31646565162' },
  ] as PhoneContact[],
  pickup: 'Eindhoven, omgeving bedrijventerrein De Hurk',
};

export const PHOTOS: Record<'hero' | 'story' | 'jengaAction' | 'zenuwAction', PhotoAsset> = {
  hero: {
    src: './images/doolhof_2.jpeg',
    alt: 'Vrienden spelen samen met het XXL houten knikkerdoolhof',
  },
  story: {
    src: './images/doolhof_1.png',
    alt: 'Twee spelers kantelen samen het houten knikkerdoolhof',
  },
  jengaAction: {
    src: './images/jenga_2.png',
    alt: 'Vrienden kijken gespannen naar de XXL Jenga-toren',
  },
  zenuwAction: {
    src: './images/zenuwspiraal_2.jpeg',
    alt: 'Een speler beweegt de ring voorzichtig langs de zenuwspiraal',
  },
};

export const GAMES: GameItem[] = [
  {
    id: 'jenga',
    name: 'XXL Jenga',
    price: 12.5,
    description:
      'Bouw de toren steeds hoger, haal er voorzichtig een blok uit en probeer hem overeind te houden. Wie haalt de volgende zet zonder dat de toren omvalt?',
    detail: 'Torenhoogte tijdens het spelen: ongeveer 70 tot 150 cm',
    photo: {
      src: './images/jenga_1.png',
      alt: 'Speler trekt voorzichtig een blok uit de XXL Jenga-toren',
    },
  },
  {
    id: 'zenuwspiraal',
    name: 'Zenuwspiraal',
    price: 17.5,
    description:
      'Heb jij een vaste hand en stalen zenuwen? Beweeg de ring van het ene uiteinde naar het andere zonder de bel te laten afgaan.',
    photo: {
      src: './images/zenuwspiraal_1.png',
      alt: 'Speler concentreert zich op de handgemaakte zenuwspiraal',
    },
  },
  {
    id: 'doolhof',
    name: 'Houten knikkerdoolhof',
    price: 12.5,
    description:
      'Navigeer de knikker door het houten doolhof en probeer de juiste route naar de finish te vinden.',
    photo: {
      src: './images/doolhof_1.png',
      alt: 'Het XXL houten knikkerdoolhof wordt door twee spelers vastgehouden',
    },
  },
  {
    id: 'pittenzak',
    name: 'Pittenzak gooien',
    price: 12.5,
    description:
      'Richt, gooi en scoor! Daag elkaar uit met dit toegankelijke werpspel. Het spel bestaat uit twee houten platen.',
    photo: {
      src: null,
      alt: 'Pittenzak gooien met twee houten platen',
    },
  },
];

export const PACKAGE_DEAL = {
  id: 'pakket',
  name: 'Compleet XXL-pakket',
  price: 49,
};

export const INDIVIDUAL_TOTAL = GAMES.reduce((sum, item) => sum + item.price, 0);

export const FORM_GAME_OPTIONS = [
  ...GAMES.map((g) => ({ id: g.id, name: g.name })),
  { id: PACKAGE_DEAL.id, name: 'Het XXL-pakket' },
  { id: 'anders', name: 'Anders / weet ik nog niet' },
];

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: amount % 1 ? 2 : 0,
  }).format(amount);
}

export function whatsappUrl(wa: string): string {
  return `https://wa.me/${wa}`;
}
