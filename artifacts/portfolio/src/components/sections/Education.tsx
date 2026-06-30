import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School } from "lucide-react";

const education = [
  {
    id: 1,
    title: "B.E. Computer Science Engineering",
    institution: "SNS College of Technology",
    status: "Current",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 2,
    title: "Intermediate (Bio-Maths)",
    institution: "Pre-University",
    status: "Completed",
    icon: BookOpen,
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    id: 3,
    title: "Schooling",
    institution: "PSG Sarvajana School",
    status: "Completed",
    icon: School,
    color: "bg-violet-100 text-violet-600"
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-secondary/30" data-testid="section-education">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Education Journey</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="relative border-l-2 border-primary/20 ml-3 md:ml-6 space-y-12">
            {education.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-8 md:pl-12"
              >
                <div className={`absolute -left-5 md:-left-6 top-0 w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white ${item.color} flex items-center justify-center shadow-sm`}>
                  <item.icon size={20} className="md:w-6 md:h-6" />
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                    <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground font-medium">{item.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
