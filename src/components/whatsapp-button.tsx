'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function WhatsAppButton() {
  const phoneNumber = '529991422396'; // Reemplaza con tu número de teléfono
  const message = 'Hola, me gustaría solicitar más información.'; // Mensaje predeterminado
  const iconUrl = 'https://res.cloudinary.com/ddbgqzdpj/image/upload/v1767735160/Dise%C3%B1o_sin_t%C3%ADtulo_34_exxgpc.png';

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:bg-[#1DA851] transition-colors duration-300 flex items-center justify-center group"
      aria-label="Contactar por WhatsApp"
    >
      <div className="relative h-10 w-10">
        <Image
          src={iconUrl}
          alt="WhatsApp Icon"
          fill
          className="object-contain"
        />
      </div>
      <span className="absolute right-full mr-4 px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        ¿Hablamos?
      </span>
    </Link>
  );
}
