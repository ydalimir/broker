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

        {/* Partner Section */}
        <section className="py-16 md:py-24 bg-primary/5">
            <div className="container max-w-6xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {/* Left Card: Grupo ORBA */}
                    <div className="bg-gray-900 text-white p-8 sm:p-12 rounded-2xl shadow-2xl flex flex-col justify-center items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="relative w-64 h-32 mb-6">
                            <Image 
                                src="https://res.cloudinary.com/ddbgqzdpj/image/upload/v1770659616/grupo-orba-logo-white_u8x2zy.png" 
                                alt="Grupo Orba Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <p className="text-xl font-light tracking-wider text-white/80">Inversión Segura</p>
                        <h3 className="text-3xl md:text-4xl font-bold mt-2 text-primary tracking-wide">Escrituración Inmediata</h3>
                    </div>

                    {/* Right Card: Stats */}
                    <div className="bg-card rounded-2xl shadow-2xl p-8 flex flex-col justify-center gap-8 transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="text-center">
                            <p className="text-5xl md:text-6xl font-black text-primary drop-shadow-sm">+800</p>
                            <p className="text-muted-foreground font-semibold mt-2 text-lg">Clientes satisfechos</p>
                        </div>
                        <div className="border-t border-border w-1/3 mx-auto"></div>
                        <div className="text-center">
                            <p className="text-5xl md:text-6xl font-black text-primary drop-shadow-sm">+428,500</p>
                            <p className="text-muted-foreground font-semibold mt-2 text-lg">Metros cuadrados vendidos</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Video Section */}
        <section className="py-16 md:py-24 bg-background">
            <div className="container max-w-5xl mx-auto px-4 text-center">
                 <div className="relative w-40 h-20 mx-auto mb-4">
                     <Image
                        src={developer.logoUrl}
                        alt={`Logo de ${developer.name}`}
                        fill
                        className="object-contain"
                    />
                </div>
                <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground max-w-3xl mx-auto">Descubre más sobre {developer.name} y las razones para vivir en Yucatán</h2>
                <div className="max-w-4xl mx-auto mt-8">
                    <div className="aspect-video rounded-lg overflow-hidden shadow-2xl border border-border/10">
                         <iframe 
                            src="https://www.youtube.com/embed/R9yFKE6vBSI"
                            title={`Video sobre ${developer.name}`}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 md:py-24 bg-card">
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
