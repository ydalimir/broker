import Image from 'next/image';
import {
  Car,
  PersonStanding,
  Waves,
  Fence,
  Lamp,
  Recycle,
  ShieldCheck,
  FileText,
  Scale,
  BadgeCheck,
  Plug,
  Signal,
  TreePine,
  Landmark,
  Map,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import placeholderData from '@/lib/placeholder-images.json';

const services = [
  { icon: Car, text: 'Vialidades Pavimentadas' },
  { icon: PersonStanding, text: 'Banquetas de dos metros' },
  { icon: Waves, text: 'Pozos de Drenaje Pluvial' },
  { icon: Fence, text: 'Barda perimetral' },
  { icon: Lamp, text: 'Luminaria urbana' },
  { icon: Recycle, text: 'Áreas permeables' },
  { icon: ShieldCheck, text: 'Seguridad 24/7' },
  { icon: FileText, text: 'Escrituración Inmediata' },
  { icon: Scale, text: 'Certeza Jurídica' },
  { icon: BadgeCheck, text: 'Permisos al día' },
  { icon: Plug, text: 'Energía Eléctrica Subterránea' },
  { icon: Signal, text: 'Fibra Óptica Subterránea' },
  { icon: TreePine, text: 'Vegetación y Paisajismo' },
  { icon: Landmark, text: 'Planes de Financiamiento' },
  { icon: Map, text: 'Cercanía a Puntos de Interés' },
];

const ServiceCard = ({ icon: Icon, text }: { icon: React.ElementType, text: string }) => (
    <div className="group relative rounded-xl border border-white/10 bg-white/5 p-4 md:p-6 text-center shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:-translate-y-2">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
         <div className="relative flex flex-col items-center justify-center h-full">
            <Icon className="w-8 h-8 md:w-10 md:h-10 text-primary mb-3 md:mb-4 mx-auto" />
            <p className="text-xs md:text-sm font-medium text-white/80">{text}</p>
        </div>
    </div>
);


export default function MapView() {
  const mapBackground = placeholderData.placeholderImages.find(p => p.id === 'map-background');
  return (
    <section id="servicios" className="relative py-20 md:py-28 bg-card">
       {mapBackground && (
         <Image
          src={mapBackground.imageUrl}
          alt={mapBackground.description}
          fill
          className="object-cover opacity-5"
          data-ai-hint={mapBackground.imageHint}
        />
       )}
       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      <div className="container relative max-w-7xl mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">Servicios e Infraestructura de Primer Nivel</h2>
        <div className="max-w-3xl mx-auto mt-4 text-muted-foreground flex flex-col items-center gap-4">
            <p>
            Todos nuestros proyectos cuentan con régimen de condominio inscrito en el <a href="https://www.insejupy.gob.mx/" target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:text-primary transition-colors">INSEJUPY</a>, garantizando tu seguridad patrimonial.
            </p>
        </div>
        <Button asChild className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground" variant="default" size="lg">
          <Link href="#contacto">CONTÁCTANOS →</Link>
        </Button>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mt-12">
          {services.map((service, index) => (
            <ServiceCard key={index} icon={service.icon} text={service.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
