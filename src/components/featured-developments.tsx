'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';
import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';

const developers = [
  {
    id: 'urbana',
    name: 'URBANA',
    description: 'Desarrollos que integran la naturaleza y el lujo, ofreciendo un estilo de vida exclusivo y en armonía con el entorno.',
    imageId: 'development-urbana',
    logoUrl: 'https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767732307/Dise%C3%B1o_sin_t%C3%ADtulo_29_jszsip.png'
  },
  {
    id: 'iktaria',
    name: 'IKTARIA',
    description: 'Lotes y macrolotes en Yaxché, una zona de alta plusvalía, perfectos para quienes buscan paz y exclusividad.',
    imageId: 'development-iktaria',
    logoUrl: 'https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767732307/Dise%C3%B1o_sin_t%C3%ADtulo_30_etrs17.png'
  },
  {
    id: 'ameli',
    name: 'AMELI',
    description: 'Un concepto campestre residencial que redefine la vida en Yucatán, combinando naturaleza y modernidad.',
    imageId: 'development-ameli',
    logoUrl: 'https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767732307/Dise%C3%B1o_sin_t%C3%ADtulo_31_chiwyh.png'
  },
  {
    id: 'apogeo',
    name: 'APOGEO',
    description: 'Lotes residenciales de primer nivel en una de las zonas con mayor proyección y desarrollo de Mérida.',
    imageId: 'development-apogeo',
    logoUrl: 'https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767732307/Dise%C3%B1o_sin_t%C3%ADtulo_32_l5b9ak.png'
  }
];

const DeveloperCard = ({ developer, isFeatured }: { developer: typeof developers[0], isFeatured: boolean }) => {
    const imageData = placeholderData.placeholderImages.find(p => p.id === developer.imageId);
  
    return (
      <Card 
        className={cn(
            "bg-card border-none overflow-hidden relative aspect-[9/16] flex items-end shadow-lg transition-all duration-500 ease-in-out",
            !isFeatured && "opacity-60 blur-sm"
        )}
      >
        {imageData && (
          <Image
              src={imageData.imageUrl}
              alt={`Imagen de ${developer.name}`}
              fill
              className="object-cover"
              data-ai-hint="modern architecture"
          />
        )}
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
         <div className={cn(
             "absolute inset-0 ring-1 ring-inset rounded-lg transition-all duration-300",
             isFeatured ? "ring-primary/70" : "ring-transparent"
             )}></div>

        <CardContent className="p-6 relative z-10 w-full">
            <div className="relative w-40 h-20 mb-4">
               <Image
                  src={developer.logoUrl}
                  alt={`Logo de ${developer.name}`}
                  fill
                  className="object-contain drop-shadow-lg"
               />
            </div>
          <p className="text-sm text-white/80 max-w-xs">{developer.description}</p>
        </CardContent>
      </Card>
    );
  };


export default function FeaturedDevelopments() {
  const [featuredDev, setFeaturedDev] = useState('iktaria');

  return (
    <section id="desarrolladoras" className="w-full bg-background py-16 md:py-24">
       <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Nuestros Proyectos</h2>
        </div>
        
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          onMouseLeave={() => setFeaturedDev('iktaria')}
        >
            {developers.map((dev) => (
                <div 
                  key={dev.id}
                  onMouseEnter={() => setFeaturedDev(dev.id)}
                >
                  <DeveloperCard developer={dev} isFeatured={featuredDev === dev.id} />
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}
