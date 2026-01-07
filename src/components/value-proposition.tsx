import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Handshake, TrendingUp, Search } from "lucide-react";

const valuePoints = [
    {
        icon: Search,
        title: "Acceso Exclusivo",
        description: "Obtén acceso a un portafolio curado de los mejores proyectos y desarrolladoras de Yucatán."
    },
    {
        icon: Briefcase,
        title: "Asesoría Experta",
        description: "Nuestro equipo te brinda asesoría profesional y personalizada sin costo adicional."
    },
    {
        icon: Handshake,
        title: "Negociación Profesional",
        description: "Ahorra tiempo y asegura las mejores condiciones. Nosotros negociamos por ti."
    },
    {
        icon: TrendingUp,
        title: "Inversión Inteligente",
        description: "Te ayudamos a identificar las oportunidades con mayor plusvalía y potencial de crecimiento."
    }
]

export default function ValueProposition() {
    return (
        <section id="proposicion" className="py-16 md:py-24 bg-background">
            <div className="container max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Nuestra Propuesta de Valor</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mt-4">Somos más que un intermediario. Somos tu socio estratégico para construir tu patrimonio en el sureste mexicano.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {valuePoints.map((point) => (
                        <div key={point.title} className="group relative">
                            <Card className="bg-card text-center border-border/10 h-full transition-all duration-300 ease-in-out group-hover:border-primary/30 group-hover:shadow-xl group-hover:shadow-primary/10 group-hover:-translate-y-2">
                                <CardHeader className="items-center">
                                    <div className="bg-gradient-to-br from-primary/10 to-background p-4 rounded-full transition-colors duration-300 group-hover:from-primary/20">
                                        <point.icon className="w-8 h-8 text-primary transition-colors duration-300" />
                                    </div>
                                    <CardTitle className="font-headline pt-4 transition-colors duration-300 group-hover:text-primary">{point.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm">{point.description}</p>
                                </CardContent>
                            </Card>
                             <div className="absolute inset-0 rounded-lg border-2 border-transparent transition-all duration-300 group-hover:border-primary/50 -z-10"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
