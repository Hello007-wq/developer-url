import { ArrowRight, CheckCircle2 } from "lucide-react"
import { COMPANY } from "@/data/mock-data"
import { Button } from "@/components/ui/button"

export function CompanySection() {
  return (
    <section id="company" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img 
                src={COMPANY.logo} 
                alt={COMPANY.name} 
                className="w-16 h-16 rounded-xl object-cover shadow-lg"
              />
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">{COMPANY.name}</h2>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              {COMPANY.about}
            </p>

            <div className="grid gap-4">
              {COMPANY.services.map((service) => (
                <div key={service} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="mt-4"
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Work With Us <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl transform rotate-3" />
            <div className="relative bg-card border rounded-3xl p-8 shadow-xl">
              <div className="space-y-4">
                <div className="h-2 w-20 bg-primary/20 rounded-full" />
                <div className="h-8 w-3/4 bg-muted rounded-lg" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-muted/50 rounded" />
                  <div className="h-4 w-full bg-muted/50 rounded" />
                  <div className="h-4 w-2/3 bg-muted/50 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="h-24 bg-muted/30 rounded-xl" />
                  <div className="h-24 bg-muted/30 rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
