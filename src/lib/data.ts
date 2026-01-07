import placeholderData from './placeholder-images.json';

const { placeholderImages } = placeholderData;

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  size: number; // in square meters
  image: {
    id: string;
    url: string;
    hint: string;
  };
  details: string;
}

const getImage = (id: string) => {
  const img = placeholderImages.find(p => p.id === id);
  if (!img) return { id: 'default', url: 'https://picsum.photos/seed/default/600/400', hint: 'placeholder' };
  return { id: img.id, url: img.imageUrl, hint: img.imageHint };
};

export const properties: Property[] = [
  {
    id: 'prop-1',
    title: 'Lote Residencial "Corazón de la Selva"',
    location: 'Cerca de Ruta de los Cenotes',
    price: 950000,
    size: 500,
    image: getImage('property-1'),
    details: 'Invierte en un paraíso natural. Lote rodeado de vegetación endémica, ideal para construir una residencia en total armonía con el entorno.'
  },
  {
    id: 'prop-2',
    title: 'Terreno "Santuario del Jaguar"',
    location: 'Yaxkukul, Yucatán',
    price: 1300000,
    size: 650,
    image: getImage('property-2'),
    details: 'Amplio terreno en una zona de alta plusvalía, perfecto para quienes buscan un refugio de paz y exclusividad con un toque salvaje.'
  },
  {
    id: 'prop-3',
    title: 'Lote "Ojo de Agua"',
    location: 'Conkal, Yucatán',
    price: 1850000,
    size: 550,
    image: getImage('property-3'),
    details: 'Exclusividad y naturaleza se unen. Lote premium dentro de un desarrollo con acceso a un cenote privado y amenidades de lujo.'
  },
  {
    id: 'prop-4',
    title: 'Hacienda "El Renacer"',
    location: 'Cholul, Yucatán',
    price: 2100000,
    size: 700,
    image: getImage('property-4'),
    details: 'Terreno excepcional con vestigios de un antiguo rancho henequenero, ideal para un proyecto con carácter histórico y natural.'
  },
];

export const locations = [...new Set(properties.map(p => p.location))];
