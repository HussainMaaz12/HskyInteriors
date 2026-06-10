import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

const steps = [
  { number: '01', title: 'Discovery Consultation', description: 'We begin by understanding your vision, requirements, lifestyle, and aesthetic preferences in detail.' },
  { number: '02', title: 'Design & Planning', description: 'Our experts create comprehensive 3D layouts, material boards, and architectural drawings for approval.' },
  { number: '03', title: 'Flawless Execution', description: 'Our in-house team of master craftsmen and engineers bring the design to life with strict quality control.' },
  { number: '04', title: 'Final Delivery', description: 'A thorough walkthrough, final touch-ups, and the handover of your perfectly crafted new space.' },
];

export function Process() {
  return (
    <Section id="process" className="bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-alt/50 transform skew-x-12 translate-x-20 z-0" />
      
      <div className="relative z-10 text-center mb-20 max-w-3xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
          Our Proven Process
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-6" />
        <p className="text-text-muted text-lg">
          A seamless journey from concept to completion, ensuring every detail is executed perfectly.
        </p>
      </div>

      <div className="relative z-10">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-surface-alt -translate-y-1/2 z-0" />
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-primary text-surface rounded-full flex items-center justify-center font-display text-2xl font-bold border-4 border-surface shadow-xl mb-6 relative">
                {step.number}
                <div className="absolute inset-0 rounded-full border-2 border-accent scale-110 opacity-50" />
              </div>
              <h3 className="font-display text-xl font-bold text-primary mb-4">
                {step.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
