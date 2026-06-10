import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

const projects = [
  { title: 'The Sapphire Residence', category: 'Luxury Residence', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800' },
  { title: 'Aura Corporate HQ', category: 'Corporate Office', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
  { title: 'Oakwood Villa', category: 'Villa Interior', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800' },
  { title: 'Zenith Apartment', category: 'Modern Apartment', image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800' },
  { title: 'Culinary Studio', category: 'Kitchen Design', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800' },
  { title: 'Lumina Boutique', category: 'Commercial Space', image: 'https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&q=80&w=800' },
];

export function FeaturedProjects() {
  return (
    <Section id="projects" className="bg-surface-alt">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Featured Masterpieces
          </h2>
          <div className="w-24 h-1 bg-accent mb-6" />
          <p className="text-text-muted text-lg">
            A curated selection of our finest work, showcasing our commitment to excellence, luxury, and meticulous attention to detail.
          </p>
        </div>
        <div className="mt-8 md:mt-0">
          <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 border border-primary text-sm font-medium rounded-sm text-primary hover:bg-primary hover:text-surface transition-colors shadow-sm">
            View All Projects
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer shadow-md"
          >
            {/* Image */}
            <div className="absolute inset-0">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </div>
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-accent text-xs tracking-[0.2em] uppercase font-semibold mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                {project.category}
              </span>
              <h3 className="font-display text-2xl font-bold text-surface mb-2">
                {project.title}
              </h3>
              <div className="w-12 h-px bg-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 delay-200" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
