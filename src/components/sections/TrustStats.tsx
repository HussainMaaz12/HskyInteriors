import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '10+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Expert Professionals' },
];

export function TrustStats() {
  return (
    <Section className="bg-primary py-16 md:py-24" containerClassName="max-w-6xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-surface/10">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex flex-col items-center justify-center text-center px-4"
          >
            <div className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-2">
              {stat.value}
            </div>
            <div className="text-sm md:text-base font-medium text-surface/80 uppercase tracking-wider">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
