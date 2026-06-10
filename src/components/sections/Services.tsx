import { Home, Building2, ChefHat, BoxSelect, Ruler, Hammer, KeySquare, Armchair } from 'lucide-react';
import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

const services = [
  { icon: Home, title: 'Residential Interiors', description: 'Luxury living spaces crafted to reflect your personal style.' },
  { icon: Building2, title: 'Commercial Interiors', description: 'Inspiring workspaces designed for productivity and brand identity.' },
  { icon: ChefHat, title: 'Modular Kitchen Design', description: 'Ergonomic, modern, and aesthetically pleasing kitchen solutions.' },
  { icon: BoxSelect, title: 'False Ceiling Solutions', description: 'Elegant ceiling designs with premium lighting integration.' },
  { icon: Ruler, title: 'Space Planning', description: 'Strategic layout optimization for maximum utility and flow.' },
  { icon: Hammer, title: 'Construction & Renovation', description: 'End-to-end structural changes with flawless execution.' },
  { icon: KeySquare, title: 'Turnkey Projects', description: 'From concept to handover, we manage everything seamlessly.' },
  { icon: Armchair, title: 'Custom Furniture Solutions', description: 'Bespoke furniture pieces designed specifically for your space.' },
];

export function Services() {
  return (
    <Section id="services" className="bg-surface">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
          Our Premium Services
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-6" />
        <p className="text-text-muted text-lg">
          We offer comprehensive interior design and construction solutions, tailored to exceed the expectations of our discerning clients.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-surface border border-surface-alt p-8 rounded-sm hover:shadow-2xl hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-alt opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 bg-surface-alt text-primary group-hover:bg-primary group-hover:text-accent rounded-sm flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="font-display text-xl font-bold text-primary mb-3 group-hover:text-primary">
                  {service.title}
                </h3>
                
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                
                <a href="#contact" className="inline-flex items-center text-accent font-semibold text-sm group-hover:text-primary transition-colors mt-auto">
                  Learn More
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
