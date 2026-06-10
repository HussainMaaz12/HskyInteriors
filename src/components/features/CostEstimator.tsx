import { useState } from 'react';
import { Section } from '../ui/Section';
import { Calculator } from 'lucide-react';
import { motion } from 'framer-motion';

export function CostEstimator() {
  const [area, setArea] = useState<number>(1000);
  const [quality, setQuality] = useState<'standard' | 'premium' | 'luxury'>('premium');
  
  const rates = {
    standard: 1500,
    premium: 2500,
    luxury: 4000
  };

  const estimatedCost = area * rates[quality];

  return (
    <Section className="bg-primary text-surface relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 border-[40px] border-surface/5 rounded-full z-0" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        <div>
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-accent/20 rounded-sm flex items-center justify-center">
              <Calculator className="w-6 h-6 text-accent" />
            </div>
            <span className="text-accent font-semibold tracking-widest uppercase text-sm">Interactive Tool</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold text-surface mb-6">
            Project Cost Estimator
          </h2>
          <p className="text-surface/80 text-lg mb-8 leading-relaxed">
            Get an instant rough estimate for your interior design or construction project based on area and preferred quality of finish.
          </p>
          <ul className="space-y-4 text-sm text-surface/70">
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
              Transparent Pricing Structure
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
              No Hidden Costs
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
              Customizable to your specific needs
            </li>
          </ul>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-surface text-primary p-8 md:p-10 rounded-sm shadow-2xl relative"
        >
          <div className="space-y-8">
            
            {/* Area Slider */}
            <div>
              <div className="flex justify-between items-end mb-4">
                <label className="font-bold text-lg">Property Area</label>
                <span className="font-display text-2xl text-accent font-bold">{area} sq.ft</span>
              </div>
              <input 
                type="range" 
                min="500" 
                max="5000" 
                step="100"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-surface-alt rounded-lg cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-xs text-text-muted mt-2 font-medium">
                <span>500 sq.ft</span>
                <span>5000 sq.ft</span>
              </div>
            </div>

            {/* Quality Selection */}
            <div>
              <label className="font-bold text-lg block mb-4">Finish Quality</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'standard', label: 'Standard', desc: '₹1.5k/sq.ft' },
                  { id: 'premium', label: 'Premium', desc: '₹2.5k/sq.ft' },
                  { id: 'luxury', label: 'Luxury', desc: '₹4k/sq.ft' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setQuality(tier.id as any)}
                    className={`p-3 border rounded-sm text-center transition-all ${
                      quality === tier.id 
                        ? 'border-accent bg-accent/10 shadow-sm' 
                        : 'border-surface-alt hover:border-accent/50'
                    }`}
                  >
                    <div className={`font-bold text-sm mb-1 ${quality === tier.id ? 'text-primary' : 'text-text-main'}`}>
                      {tier.label}
                    </div>
                    <div className="text-xs text-text-muted">{tier.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="pt-6 border-t border-surface-alt">
              <p className="text-sm text-text-muted font-medium mb-2 uppercase tracking-wider">Estimated Budget</p>
              <div className="font-display text-5xl font-bold text-primary mb-2">
                ₹{(estimatedCost / 100000).toFixed(1)} <span className="text-2xl text-text-muted font-body">Lakhs*</span>
              </div>
              <p className="text-xs text-text-muted italic">
                *This is a rough estimate. Actual costs may vary based on specific material choices and site conditions.
              </p>
            </div>
            
            <a href="#contact" className="block w-full py-4 bg-primary text-surface text-center font-medium rounded-sm hover:bg-primary/90 transition-colors">
              Get Detailed Quote
            </a>
            
          </div>
        </motion.div>

      </div>
    </Section>
  );
}
