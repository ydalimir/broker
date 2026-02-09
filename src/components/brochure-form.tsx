'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, introduce un correo electrónico válido.' }),
});

export function BrochureForm({ projectName }: { projectName: string }) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const businessPhoneNumber = '529991422396';
    const message = `¡Hola! Me gustaría descargar el brochure para el proyecto ${projectName}.\n\nMis datos son:\n*Nombre:* ${values.name}\n*Correo:* ${values.email}`;
    
    const whatsappUrl = `https://wa.me/${businessPhoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "Redirigiendo a WhatsApp",
      description: "Preparamos un mensaje para que lo envíes. ¡Te enviaremos el brochure por ese medio!",
    });
    form.reset();
  }

  return (
    <div className="mt-8 border-t border-white/20 pt-8">
      <h3 className="font-headline text-2xl font-bold">Descarga el Brochure</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Nombre Completo</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Nombre completo" 
                    {...field} 
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-primary" 
                  />
                </FormControl>
                <FormMessage className="text-primary" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Correo Electrónico</FormLabel>
                <FormControl>
                  <Input 
                    type="email"
                    placeholder="Correo electrónico" 
                    {...field}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-primary"
                  />
                </FormControl>
                <FormMessage className="text-primary" />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold" size="lg">
            DESCARGAR
          </Button>
        </form>
      </Form>
    </div>
  );
}
