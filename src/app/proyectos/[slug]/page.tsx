import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ContactSection from '@/components/contact-section';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { developers } from '@/lib/developments';
import placeholderData from '@/lib/placeholder-images.json';

export function generateStaticParams() {
  return developers.map((dev) => ({
    slug: dev.id,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const developer = developers.find((d) => d.id === params.slug);

  if (!developer) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  return {
    title: `${developer.name} - Proyecto Inmobiliario en Yucatán`,
    description: developer.description,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const developer = developers.find((d) => d.id === params.slug);

  if (!developer) {
    notFound();
  }

  const heroImage = placeholderData.placeholderImages.find(p => p.id === developer.imageId);

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] md:h-[70vh]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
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
            <div className="relative w-48 h-24 mb-4">
                <Image
                    src={developer.logoUrl}
                    alt={`Logo de ${developer.name}`}
                    fill
                    className="object-contain drop-shadow-lg"
                />
            </div>
            <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-sm">
              {developer.description}
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="#contacto">
                    Solicitar Información
                </Link>
            </Button>
          </div>
        </section>

        {/* Amenities Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Amenidades y Características</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mt-4">Todo lo que necesitas para un estilo de vida de primer nivel.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
              {developer.amenities.map((amenity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" />
                  <span className="text-muted-foreground">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 md:py-24 bg-background">
            <div className="container max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Galería del Proyecto</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mt-4">Una mirada más de cerca a tu futura inversión.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {developer.gallery.map((imageId, index) => {
                        const image = placeholderData.placeholderImages.find(p => p.id === imageId);
                        if (!image) return null;
                        return (
                            <Card key={index} className="overflow-hidden group shadow-lg">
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
                        )
                    })}
                </div>
            </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
