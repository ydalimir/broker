'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import TikTokIcon from './icons/tiktok';

const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, introduce un correo electrónico válido.' }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' }),
});

const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/share/1DWdMP2WGP/', icon: Facebook },
    { name: 'Instagram', href: 'https://www.instagram.com/cimesigues/tagged/', icon: Instagram },
    { name: 'YouTube', href: 'https://www.youtube.com/@TerraCapitalMX', icon: Youtube },
    { name: 'TikTok', href: 'https://www.tiktok.com/@cimesigues1?is_from_webapp=1&sender_device=pc', icon: TikTokIcon },
  ];

export default function ContactSection() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          name: '',
          email: '',
          phone: '',
          message: '',
        },
      });
    
      function onSubmit(values: z.infer<typeof formSchema>) {
        const businessPhoneNumber = '529991422396';
        const message = `¡Hola! Estoy interesado en invertir y me gustaría recibir asesoría.\n\nMis datos son:\n*Nombre:* ${values.name}\n*Correo:* ${values.email}\n*Teléfono:* ${values.phone || 'No proporcionado'}\n*Mensaje:* ${values.message}`;
        
        const whatsappUrl = `https://wa.me/${businessPhoneNumber}?text=${encodeURIComponent(message)}`;
        
        window.open(whatsappUrl, '_blank');
        
        toast({
          title: "Redirigiendo a WhatsApp",
          description: "Preparamos un mensaje para que lo envíes. ¡Gracias por tu interés!",
        });
        form.reset();
      }

  return (
    <section id="contacto" className="py-16 md:py-24 bg-card">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-background/50 p-8 rounded-lg shadow-lg">
                <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">¿Listo para Invertir?</h2>
                <p className="text-muted-foreground mb-6">Déjanos tus datos y un asesor experto te contactará para brindarte la mejor opción de inversión en Yucatán.</p>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nombre Completo</FormLabel>
                            <FormControl>
                            <Input placeholder="Tu nombre" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Correo Electrónico</FormLabel>
                            <FormControl>
                            <Input placeholder="tu@correo.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Teléfono (Opcional)</FormLabel>
                            <FormControl>
                            <Input placeholder="Tu número de teléfono" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Mensaje</FormLabel>
                            <FormControl>
                            <Textarea placeholder="Cuéntanos qué tipo de inversión te interesa..." className="min-h-[120px]" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">Solicitar Asesoría</Button>
                    </form>
                </Form>
            </div>
             <div className="space-y-8 pt-0 md:pt-8">
                <h3 className="font-headline text-2xl font-bold">Tu Aliado Estratégico en Bienes Raíces</h3>
                <p className="text-muted-foreground">
                Conectamos a inversionistas y compradores con las desarrolladoras inmobiliarias más confiables de la región, como Grupo Orba. Nuestra misión es facilitar la adquisición de terrenos residenciales con alto potencial de crecimiento.
                </p>
                <p className="mt-2 text-muted-foreground">
                Te ofrecemos un servicio de intermediación profesional, análisis de oportunidades y un acompañamiento integral durante todo el proceso de compra, asegurando una inversión inteligente y segura.
                </p>

                <div className="border-t border-border/50 pt-8 mt-8 space-y-4">
                  <h4 className="font-headline text-xl font-bold mb-4">Información de Contacto</h4>
                  <div className="space-y-3">
                    <a href="tel:9991422396" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>(999) 142 2396</span>
                    </a>
                    <a href="mailto:terracapitalinversionesmx@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                      <Mail className="w-5 h-5 text-primary" />
                      <span>terracapitalinversionesmx@gmail.com</span>
                    </a>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Dirección de ejemplo, 123, Mérida, Yucatán</span>
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-border/50 pt-8 mt-8">
                  <h4 className="font-headline text-xl font-bold mb-4">Síguenos</h4>
                  <div className="flex items-center gap-4">
                    {socialLinks.map((social) => (
                      <Link
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                      >
                        <div className="w-12 h-12 bg-background/50 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <social.icon className="w-6 h-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                        </div>
                         <span className="sr-only">{social.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

            </div>
        </div>
      </div>
    </section>
  );
}
