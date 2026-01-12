import { useDashboard } from "@/hooks/use-dashboard"
import { SKILLS } from "@/data/mock-data"
import { motion } from "framer-motion"
import { Progress } from "@/components/ui/progress"

export function SkillsSection() {
  const { mode } = useDashboard()
  const isDev = mode === "developer"
  const skills = isDev ? SKILLS.developer : SKILLS.designer

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {isDev ? "Technical Proficiency" : "Design Capabilities"}
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {isDev 
              ? "A collection of technologies and tools I use to build robust applications." 
              : "Tools and methodologies I utilize to craft exceptional user experiences."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">{skill.name}</span>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <Progress value={skill.level} className="h-2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
