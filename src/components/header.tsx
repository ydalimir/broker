'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Logo from './logo';

const navLinks = [
    { href: '/#inicio', label: 'Inicio', sectionId: 'inicio' },
    { href: '/#proyecto', label: 'Nosotros', sectionId: 'proyecto' },
    { href: '/#desarrolladoras', label: 'Proyectos', sectionId: 'desarrolladoras' },
    { href: '/#proposicion', label: 'Propuesta', sectionId: 'proposicion' },
    { href: '/#contacto', label: 'Contacto', sectionId: 'contacto' },
];

const phoneNumber = '529991422396';
const message = 'Hola, me gustaría solicitar más información.';
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;


export default function Header() {
  const [isClient, setIsClient] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // On other pages, the default Link behavior will handle navigation to `/#sectionId`
    // After navigation, close the mobile menu if it's open
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background shadow-md">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Logo Section */}
        <div className="flex justify-center items-center h-16 md:h-20 border-b border-transparent">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Logo />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex h-14 items-center justify-center gap-10 border-t border-border">
          <nav className="flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors"
                prefetch={false}
                onClick={(e) => handleNavClick(e, link.sectionId)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Button asChild size="sm" variant="outline" className="text-primary border-primary hover:bg-primary hover:text-primary-foreground">
            <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">Cotizar</Link>
          </Button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="md:hidden absolute top-0 right-0 h-16 flex items-center pr-4">
        {isClient && (
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground hover:bg-accent">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4" onClick={() => setMobileMenuOpen(false)}>
                   <Logo />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground"
                    onClick={(e) => handleNavClick(e, link.sectionId)}
                  >
                    {link.label}
                  </Link>
                ))}
                 <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
                    <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">Cotizar</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        )}
        </div>
    </header>
  );
}
