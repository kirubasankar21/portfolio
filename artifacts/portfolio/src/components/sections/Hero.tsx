import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const handleContactClick = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-background"
      data-testid="section-hero"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-primary bg-primary/10 mb-6">
            B.E. Computer Science Engineering Student
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600">Kiruba Sankar</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            I build intelligent, impactful tech solutions. Passionate about AI and Full Stack Development at SNS College of Technology.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Button 
              size="lg" 
              className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              onClick={handleContactClick}
              data-testid="button-contact"
            >
              Contact Me <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 font-medium"
              asChild
              data-testid="button-resume"
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full max-w-md mx-auto aspect-square">
            {/* Geometric abstract shapes acting as a hero visual */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-indigo-500/20 rounded-3xl rotate-6" />
            <div className="absolute inset-0 bg-white border border-border shadow-xl rounded-3xl -rotate-3 overflow-hidden flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 p-8 w-full h-full opacity-30">
                <div className="bg-primary/40 rounded-tl-full rounded-br-full" />
                <div className="bg-indigo-500/40 rounded-tr-full rounded-bl-full" />
                <div className="bg-indigo-400/40 rounded-tr-full rounded-bl-full" />
                <div className="bg-primary/50 rounded-tl-full rounded-br-full" />
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-border">
              <div className="font-bold text-2xl text-foreground">100%</div>
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Dedication</div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <div className="text-sm font-medium">Available for Hire</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
