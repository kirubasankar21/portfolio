import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-white" data-testid="section-about">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-10 rounded-full" />
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            I am a dedicated Computer Science Engineering student with a deep passion for artificial intelligence, web development, and creating technologies that leave a meaningful impact. My focus is on writing clean, efficient code and building intuitive interfaces that solve real-world problems. Always learning, constantly iterating, and driven by curiosity.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
