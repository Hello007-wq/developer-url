import { useDashboard } from "@/hooks/use-dashboard"
import { EXPERIENCE, CASE_STUDIES } from "@/data/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"

export function ExperienceSection() {
  const { mode } = useDashboard()
  const isDev = mode === "developer"

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {isDev ? "Work Experience" : "Case Studies"}
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            {isDev 
              ? "My professional journey and key contributions." 
              : "Deep dives into my design process and outcomes."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <AnimatePresence mode="wait">
            {isDev ? (
              <motion.div
                key="experience"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {EXPERIENCE.map((job) => (
                  <div key={job.id} className="relative pl-8 border-l-2 border-primary/30 last:border-0 pb-8 last:pb-0">
                    <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-background border-2 border-primary" />
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <h3 className="text-xl font-bold">{job.role}</h3>
                        <Badge variant="outline">{job.period}</Badge>
                      </div>
                      <p className="text-lg text-primary font-medium">{job.company}</p>
                      <p className="text-muted-foreground">{job.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="case-studies"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-6"
              >
                {CASE_STUDIES.map((study) => (
                  <Card key={study.id} className="hover:border-primary/50 transition-colors cursor-pointer group">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <CardTitle className="group-hover:text-primary transition-colors">{study.title}</CardTitle>
                          <CardDescription>{study.client}</CardDescription>
                        </div>
                        <ArrowTopRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        <span className="font-semibold text-foreground">Outcome: </span>
                        {study.outcome}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function ArrowTopRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}
