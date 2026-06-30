import { motion } from "framer-motion";
import { ArrowUpRight, Github, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Smart City AI Governance System",
    description: "An AI-powered platform for intelligent urban governance and smart city management. Integrates real-time data to optimize city resources and improve civic engagement.",
    tags: ["Python", "AI", "Data Analysis"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Employee Management System",
    description: "A comprehensive system for managing employee records, attendance, and organizational workflows. Simplifies HR processes with an intuitive dashboard.",
    tags: ["Java", "SQL", "GUI"],
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "Career Path AI",
    description: "An AI-driven tool that recommends personalized career paths based on skills, interests, and market trends. Helps students and professionals navigate their career journey.",
    tags: ["Full Stack", "Machine Learning", "API"],
    color: "from-violet-500 to-fuchsia-500"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-secondary/30" data-testid="section-projects">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <Layout className="w-8 h-8 text-primary/60 mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-6 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <Button variant="ghost" size="sm" className="w-full justify-between group-hover:bg-primary group-hover:text-white transition-colors" asChild>
                    <a href="#" onClick={e => e.preventDefault()}>
                      View Project <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
