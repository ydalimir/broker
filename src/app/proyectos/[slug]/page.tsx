import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ContactSection from '@/components/contact-section';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { UsersRound, Square, ShieldCheck } from 'lucide-react';
import { developers } from '@/lib/developments';
import placeholderData from '@/lib/placeholder-images.json';
import Logo from '@/components/logo';
import { BrochureForm } from '@/components/brochure-form';
import ProjectGallery from '@/components/project-gallery';
import { cn } from '@/lib/utils';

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
  const mapImage = placeholderData.placeholderImages.find(p => p.id === developer.mapImageId);
  const galleryImages = developer.gallery
    .map(imageId => placeholderData.placeholderImages.find(p => p.id === imageId))
    .filter((image): image is NonNullable<typeof image> => image !== undefined && image.imageUrl !== '');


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
        <section className="py-16 md:py-24 bg-card/50">
            <div className="container max-w-6xl mx-auto px-4">
                <div className="grid md:grid-cols-5 gap-8 items-center">
                    {/* Left part: Terra Capital MID */}
                    <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black text-white p-8 rounded-2xl shadow-2xl flex flex-col justify-center items-center text-center h-full transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1">
                        <p className="text-sm font-light tracking-wider text-white/60">Tu Socio Inmobiliario de Confianza</p>
                        <div className="my-4 flex items-center justify-center">
                            <Logo variant="white" textClassName="text-2xl" />
                        </div>
                        <div className="mt-4 flex items-center gap-3 bg-white/10 text-primary font-semibold px-4 py-2 rounded-full text-sm">
                            <ShieldCheck className="w-5 h-5"/>
                            <span>Escrituración Inmediata</span>
                        </div>
                    </div>

                    {/* Right part: Stats */}
                    <div className="md:col-span-3 bg-background/80 backdrop-blur-sm rounded-2xl shadow-xl border border-border/10 p-8 flex flex-col justify-center gap-8 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <div className="flex flex-col sm:flex-row items-center justify-around gap-8">
                            <div className="text-center flex flex-col items-center">
                                <UsersRound className="w-10 h-10 text-primary/80 mb-3"/>
                                <p className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-amber-300 drop-shadow-sm">+800</p>
                                <p className="text-muted-foreground font-semibold mt-2 text-base md:text-lg">Clientes Satisfechos</p>
                            </div>
                            <div className="border-t sm:border-t-0 sm:border-l border-border/50 h-20 w-full sm:w-px"></div>
                            <div className="text-center flex flex-col items-center">
                                <Square className="w-10 h-10 text-primary/80 mb-3"/>
                                <p className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-amber-300 drop-shadow-sm">+428,500</p>
                                <p className="text-muted-foreground font-semibold mt-2 text-base md:text-lg">m² Vendidos</p>
                            </div>
                        </div>
                         <p className="text-center text-muted-foreground text-sm pt-6 mt-6 border-t border-border/20">Cifras que respaldan tu inversión y garantizan la confianza en cada proyecto.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Brochure/Map Section */}
        <section className="py-16 md:py-24 bg-card">
            <div className="container max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white p-8 md:p-12 rounded-2xl shadow-2xl">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase">{developer.name}</h2>
                        {developer.subtitle && <p className="text-primary font-semibold tracking-widest mt-1">{developer.subtitle}</p>}
                        {developer.longDescription && <p className="mt-6 text-white/80 text-sm leading-relaxed">{developer.longDescription}</p>}
                        <BrochureForm projectName={developer.name} />
                    </div>
                    <div className={cn(
                        "relative aspect-square w-full h-full min-h-[400px] md:min-h-0 rounded-2xl overflow-hidden shadow-xl border border-border/20",
                        developer.id === 'ameli' && 'bg-white'
                    )}>
                        {mapImage && mapImage.imageUrl ? (
                            <Image
                                src={mapImage.imageUrl}
                                alt={`Mapa de ubicación de ${developer.name}`}
                                fill
                                className="object-contain"
                                data-ai-hint={mapImage.imageHint}
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center bg-card p-8 text-center">
                                <div>
                                    <h3 className="font-headline text-3xl font-bold text-primary">PRÓXIMAMENTE</h3>
                                    <p className="mt-2 text-muted-foreground">El mapa de este increíble proyecto estará disponible muy pronto.</p>
                                </div>
                            </div>
                        )}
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
                    <div className="aspect-video rounded-lg overflow-hidden shadow-2xl border border-border/10 bg-card flex items-center justify-center">
                         {developer.videoId ? (
                            <iframe 
                                src={`https://www.youtube.com/embed/${developer.videoId}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist=${developer.videoId}`}
                                title={`Video sobre ${developer.name}`}
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                         ) : (
                            <div className="flex h-full items-center justify-center p-8 text-center">
                                <div>
                                    <h3 className="font-headline text-3xl font-bold text-primary">PRÓXIMAMENTE VIDEO</h3>
                                    <p className="mt-2 text-muted-foreground">El video de este increíble proyecto estará disponible muy pronto.</p>
                                </div>
                            </div>
                         )}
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
                <ProjectGallery images={galleryImages} />
            </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
