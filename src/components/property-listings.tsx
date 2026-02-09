import Image from 'next/image';

export default function PropertyListings() {
  const imageUrl = "https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767725480/photo-1479839672679-a46483c0e7c8_1_-_Editada_mbnqsd.png";

  return (
    <section id="proyecto" className="py-16 md:py-24 bg-card">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="relative aspect-square">
            <Image
                src={imageUrl}
                alt="Casa moderna en un entorno natural"
                fill
                className="object-cover rounded-lg shadow-lg"
                data-ai-hint="modern house"
            />
          </div>
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Enfoque inversión inteligente</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                El Nuevo Epicentro de la Inversión Inmobiliaria en Yucatán. Mérida se ha consolidado como uno de los mercados inmobiliarios con mayor crecimiento y estabilidad en México. En Terra Capital MID identificamos y conectamos oportunidades estratégicas de inversión con alto potencial de plusvalía, respaldadas por análisis de mercado, ubicación y proyección a largo plazo.
                </p>
                <p>
                Nuestro portafolio de terrenos residenciales ha sido cuidadosamente seleccionado en zonas clave de desarrollo, donde el crecimiento urbano, la seguridad y la demanda sostenida convergen para transformar cada inversión en patrimonio sólido y rentable.
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
