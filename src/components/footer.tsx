import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h3 className="font-headline text-xl font-bold mb-4">Terra Capital MID</h3>
            <p className="text-muted-foreground text-xs">
              © {new Date().getFullYear()} Terra Capital MID. <br />
              Todos los derechos reservados.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Navegación</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#inicio" className="hover:text-foreground">Inicio</Link></li>
              <li><Link href="#proyecto" className="hover:text-foreground">Nosotros</Link></li>
              <li><Link href="#desarrolladoras" className="hover:text-foreground">Proyectos</Link></li>
              <li><Link href="#proposicion" className="hover:text-foreground">Propuesta</Link></li>
              <li><Link href="#contacto" className="hover:text-foreground">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Oficina de Ventas</h4>
            <address className="not-italic text-muted-foreground space-y-2">
              <p>Dirección de ejemplo, 123, Mérida, Yucatán</p>
              <a href="tel:9995091394" className="block hover:text-foreground">(999) 509 1394</a>
            </address>
          </div>
          <div>
            <h4 className="font-bold mb-4">Redes Sociales</h4>
             <div className="flex flex-col gap-3">
              <Link href="https://www.facebook.com/people/TerraCapital/61584513932216/?rdid=SIlvZyol6OA5nlGZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16jUWhgjKx%2F" className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-base">
                <Facebook className="w-5 h-5" />
                <span>Facebook</span>
              </Link>
              <Link href="#" className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-base">
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
