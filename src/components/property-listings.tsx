import Image from 'next/image';

export default function PropertyListings() {
  return (
    <section id="proyecto" className="py-16 md:py-24 bg-card">
      <div className="container max-w-4xl mx-auto px-4 text-center">
        <div>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">El Nuevo Epicentro de la Inversión Inmobiliaria</h2>
          <div className="mt-8 space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
              Mérida se ha consolidado como uno de los mercados inmobiliarios con mayor crecimiento y estabilidad en México. En Terra Capital MID identificamos y conectamos oportunidades estratégicas de inversión con alto potencial de plusvalía, respaldadas por análisis de mercado, ubicación y proyección a largo plazo.
              </p>
              <p>
              Nuestro portafolio de terrenos ha sido cuidadosamente seleccionado en zonas clave de desarrollo, donde el crecimiento urbano, la seguridad y la potencia de la demanda convergen para transformar cada inversión en patrimonio sólido y rentable.
              </p>
          </div>
        </div>
      </div>
    </section>
  );
}
