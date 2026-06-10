import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-surface">
      {/* Background Pattern/Gradient to simulate luxury feel */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-surface-alt)_0%,_transparent_60%)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-surface-alt to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold tracking-[0.2em] uppercase text-sm">Award-Winning Agency</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-[1.1] mb-6">
              Transforming Spaces Into <span className="text-accent italic font-accent font-light">Timeless</span> Masterpieces
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed font-light max-w-xl">
              Premium Interior Design, Construction & Turnkey Solutions Crafted For Modern Living.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-surface bg-primary hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl rounded-sm"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href="#projects" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-primary bg-transparent border border-primary hover:bg-surface-alt transition-colors rounded-sm"
              >
                View Projects
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-2 gap-4">
              {[
                'Professional Team',
                'Quality Materials',
                'On-Time Delivery',
                'End-To-End Solutions'
              ].map((indicator) => (
                <div key={indicator} className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                  <span className="text-sm font-medium text-primary/80">{indicator}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Image/Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative h-[600px] w-full hidden lg:block"
          >
            {/* Using a rich placeholder representing architectural mock */}
            <div className="absolute inset-0 rounded-sm overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Interior" 
                className="w-full h-full object-cover"
              />
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-24 h-24 border-t-2 border-r-2 border-accent/50 z-20" />
              <div className="absolute bottom-8 left-8 w-24 h-24 border-b-2 border-l-2 border-accent/50 z-20" />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -left-12 bottom-20 bg-surface p-6 rounded-sm shadow-xl z-30 border border-surface-alt max-w-xs"
            >
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="font-display text-accent font-bold text-xl">10+</span>
                </div>
                <div>
                  <p className="font-bold text-primary">Years of Excellence</p>
                  <p className="text-xs text-text-muted">In Luxury Design</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
