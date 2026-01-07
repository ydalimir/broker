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
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">El Secreto del Crecimiento Inmobiliario en Yucatán</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                Terra Capital MID te abre las puertas al vibrante mercado de bienes raíces de Mérida, un epicentro de cultura, seguridad y crecimiento económico. Conectamos oportunidades de inversión con visión de futuro.
                </p>
                <p>
                Te guiamos a través de un portafolio de terrenos residenciales cuidadosamente seleccionados, ubicados en puntos estratégicos que prometen no solo un hogar, sino un legado de valor y plusvalía.
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
