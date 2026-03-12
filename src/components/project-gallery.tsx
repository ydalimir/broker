'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';

interface GalleryImage {
  id: string;
  imageUrl: string;
  description: string;
  imageHint: string;
}

interface ProjectGalleryProps {
  images: GalleryImage[];
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  const [open, setOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  // Limit to only the first 3 images as requested
  const displayedImages = images.slice(0, 3);

  const handleImageClick = (index: number) => {
    setCurrent(index);
    setOpen(true);
  };

  useEffect(() => {
    if (!api) {
      return;
    }
    if (open) {
      api.scrollTo(current, true);
    }
  }, [api, current, open]);


  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedImages.map((image, index) => (
          <Card
            key={image.id}
            className="overflow-hidden group shadow-lg cursor-pointer"
            onClick={() => handleImageClick(index)}
          >
            <div className="relative aspect-video w-full">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-6xl w-full p-2 bg-transparent border-none shadow-none">
          <DialogTitle className="sr-only">Galería de Imágenes del Proyecto</DialogTitle>
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {displayedImages.map((image) => (
                <CarouselItem key={image.id}>
                  <div className="relative aspect-video w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-contain"
                      sizes="100vw"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 text-white bg-black/50 hover:bg-black/80 hover:text-white border-none" />
            <CarouselNext className="right-2 text-white bg-black/50 hover:bg-black/80 hover:text-white border-none" />
          </Carousel>
        </DialogContent>
      </Dialog>
    </>
  );
}
