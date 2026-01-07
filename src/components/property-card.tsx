import Image from 'next/image';
import type { Property } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Ruler, DollarSign } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col bg-card border-border/10 group">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={property.image.url}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={property.image.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>
      <CardHeader className="relative z-10 -mt-16 text-white p-6">
        <CardTitle className="font-headline text-2xl drop-shadow-md">{property.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1 text-white/90 drop-shadow-sm">
          <MapPin className="w-4 h-4" />
          {property.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-4">
        <div className="flex justify-between items-center text-sm text-muted-foreground mb-4 border-b border-border/20 pb-4">
            <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-primary" />
                <span>{property.size} m²</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground text-lg">
                    {property.price.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}
                </span>
            </div>
        </div>
        <p className="text-sm text-muted-foreground">{property.details}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <a href="#contacto">Solicitar Información</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
