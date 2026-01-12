import { useState } from "react"
import { ExternalLink, Github } from "lucide-react"
import { PROJECTS } from "@/data/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"

export function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | "developer" | "designer">("all")

  const filteredProjects = PROJECTS.filter(
    (project) => filter === "all" || project.category === filter
  )

  return (
    <section id="projects" className="py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
          <p className="max-w-[700px] text-center text-muted-foreground md:text-xl">
            A selection of my recent work across engineering and design domains.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {(["all", "developer", "designer"] as const).map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className="capitalize rounded-full min-w-[100px]"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-muted/60">
                  <div className="relative aspect-video overflow-hidden group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      {project.links.demo && (
                        <Button variant="secondary" size="sm" asChild>
                          <a href={project.links.demo} target="_blank" rel="noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" /> Demo
                          </a>
                        </Button>
                      )}
                      {project.links.repo && (
                        <Button variant="secondary" size="sm" asChild>
                          <a href={project.links.repo} target="_blank" rel="noreferrer">
                            <Github className="w-4 h-4 mr-2" /> Code
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                      <Badge variant={project.category === "developer" ? "default" : "secondary"}>
                        {project.category}
                      </Badge>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="bg-muted/50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
