import { useState } from 'react';
import { Section } from '../ui/Section';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How long does a typical interior project take?',
    answer: 'A standard residential project takes 45-60 days, while premium luxury villas or commercial spaces may take 90-120 days. Timelines are finalized during the design phase and strictly adhered to.'
  },
  {
    question: 'Do you provide end-to-end turnkey solutions?',
    answer: 'Yes, we are a complete turnkey solutions provider. This means we handle everything from initial conceptualization, 3D design, civil work, electricals, plumbing, to final furnishing and decor.'
  },
  {
    question: 'Can I customize the designs and materials?',
    answer: 'Absolutely. We believe in creating bespoke spaces. During the discovery and design phase, we work closely with you to select materials, finishes, and custom furniture that match your specific taste.'
  },
  {
    question: 'Do you work on commercial and office projects?',
    answer: 'Yes, we have a dedicated team for commercial interiors. We have successfully delivered corporate offices, retail boutiques, and hospitality spaces focusing on brand identity and workspace ergonomics.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-surface-alt">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-accent mb-6" />
          <p className="text-text-muted text-lg mb-8">
            Find answers to common questions about our interior design and construction processes.
          </p>
          <div className="bg-surface p-8 border border-surface-alt rounded-sm shadow-sm">
            <h4 className="font-bold text-primary mb-2">Still have questions?</h4>
            <p className="text-sm text-text-muted mb-4">We are always here to help. Reach out to our experts for a personalized consultation.</p>
            <a href="#contact" className="text-accent font-semibold hover:text-primary transition-colors">
              Contact Support →
            </a>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-surface border border-surface-alt rounded-sm overflow-hidden"
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={cn(
                    "font-medium text-base transition-colors duration-200",
                    isOpen ? "text-accent" : "text-primary"
                  )}>
                    {faq.question}
                  </span>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-text-muted transition-transform duration-300",
                    isOpen ? "rotate-180" : ""
                  )} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 text-sm text-text-muted leading-relaxed border-t border-surface-alt pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </Section>
  );
}
