import { Section } from '../ui/Section';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Homeowner, The Sapphire Residence',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    content: 'H SKY transformed our bare apartment into a luxurious haven. Their attention to detail and material selection is simply world-class. They delivered exactly what was promised, on time.',
  },
  {
    name: 'Priya Desai',
    role: 'CEO, Aura Corporate',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    content: 'We wanted an office that reflects our brand\'s premium positioning. H SKY executed the project flawlessly. The team is highly professional and the quality of finish is impeccable.',
  },
  {
    name: 'Arun Verma',
    role: 'Villa Owner',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    content: 'From the initial 3D designs to the final handover, the entire turnkey process was stress-free. The bespoke furniture and lighting solutions have made our home truly unique.',
  }
];

export function Testimonials() {
  return (
    <Section className="bg-primary text-surface">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-surface mb-6">
          Client Experiences
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-6" />
        <p className="text-surface/80 text-lg">
          Don't just take our word for it. Hear what our esteemed clients have to say about our work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="bg-surface/5 border border-surface/10 p-8 rounded-sm relative"
          >
            <Quote className="absolute top-6 right-6 w-12 h-12 text-surface/10" />
            
            <div className="flex text-accent mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            
            <p className="text-surface/90 text-sm leading-relaxed mb-8 italic">
              "{testimonial.content}"
            </p>
            
            <div className="flex items-center mt-auto">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-accent mr-4"
              />
              <div>
                <h4 className="font-bold text-surface">{testimonial.name}</h4>
                <p className="text-surface/60 text-xs">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
