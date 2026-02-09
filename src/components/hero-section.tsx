import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import placeholderData from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const heroImage = placeholderData.placeholderImages.find(p => p.id === 'hero-1');

  if (!heroImage) return null;

  return (
    <section id="inicio" className="relative w-full h-screen">
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10" />
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-wider leading-tight text-white max-w-3xl drop-shadow-md animate-fade-in-down">
          Invierte Inteligente en el Futuro de Yucatán
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-sm animate-fade-in-up animation-delay-300 uppercase tracking-wider">
          Tu broker de confianza para lotes y terrenos residenciales en Mérida y sus alrededores.
          </p>
        <div className="relative group mt-8 animate-fade-in-up animation-delay-600">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <Button asChild size="lg" className="relative text-base md:text-lg px-8 py-6 rounded-full font-bold shadow-lg transition-all duration-300 ease-in-out bg-gradient-to-br from-primary/90 to-primary text-primary-foreground group-hover:from-primary group-hover:to-accent">
                <Link href="#desarrolladoras">
                    <span>Ver proyectos</span>
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
