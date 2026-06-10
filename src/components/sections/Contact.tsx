import { useState } from 'react';
import { Section } from '../ui/Section';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset after showing success message
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <Section id="contact" className="bg-surface relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-surface-alt z-0" />
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-0 shadow-2xl rounded-sm overflow-hidden">
        
        {/* Contact Info (Left) */}
        <div className="lg:col-span-2 bg-primary text-surface p-10 md:p-14 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-3xl font-bold mb-4">Let's Discuss Your Project</h3>
            <p className="text-surface/70 text-sm leading-relaxed mb-10">
              Ready to transform your space? Schedule a free consultation with our design experts today.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-accent mr-4 mt-1" />
                <div>
                  <p className="text-xs text-surface/50 uppercase tracking-widest mb-1">Call Us</p>
                  <p className="font-medium text-lg">+91 98999 90889</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-accent mr-4 mt-1" />
                <div>
                  <p className="text-xs text-surface/50 uppercase tracking-widest mb-1">Email Us</p>
                  <p className="font-medium text-lg">info@hskyinterior.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-accent mr-4 mt-1" />
                <div>
                  <p className="text-xs text-surface/50 uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="font-medium leading-relaxed">
                    123 Luxury Avenue, Premium District,<br />
                    New Delhi, India 110001
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16">
            <a 
              href="https://wa.me/919899990889" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium transition-colors rounded-sm"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        
        {/* Contact Form (Right) */}
        <div className="lg:col-span-3 bg-surface p-10 md:p-14">
          <h3 className="font-display text-2xl font-bold text-primary mb-8">Send Us a Message</h3>
          
          {isSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <Send className="w-8 h-8 text-accent" />
              </div>
              <h4 className="font-display text-2xl font-bold text-primary mb-2">Message Sent!</h4>
              <p className="text-text-muted">Thank you for reaching out. Our experts will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-medium text-primary uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full px-4 py-3 bg-surface-alt border border-transparent focus:border-accent focus:bg-surface focus:ring-0 transition-colors rounded-sm outline-none" 
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-medium text-primary uppercase tracking-wider">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    className="w-full px-4 py-3 bg-surface-alt border border-transparent focus:border-accent focus:bg-surface focus:ring-0 transition-colors rounded-sm outline-none" 
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-medium text-primary uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full px-4 py-3 bg-surface-alt border border-transparent focus:border-accent focus:bg-surface focus:ring-0 transition-colors rounded-sm outline-none" 
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-xs font-medium text-primary uppercase tracking-wider">Project Type</label>
                  <select 
                    id="projectType" 
                    className="w-full px-4 py-3 bg-surface-alt border border-transparent focus:border-accent focus:bg-surface focus:ring-0 transition-colors rounded-sm outline-none appearance-none"
                  >
                    <option value="">Select an option</option>
                    <option value="residential">Residential Interior</option>
                    <option value="commercial">Commercial Space</option>
                    <option value="turnkey">Turnkey Construction</option>
                    <option value="kitchen">Modular Kitchen</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-medium text-primary uppercase tracking-wider">Your Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  required 
                  className="w-full px-4 py-3 bg-surface-alt border border-transparent focus:border-accent focus:bg-surface focus:ring-0 transition-colors rounded-sm outline-none resize-none" 
                  placeholder="Tell us a bit about your project requirements..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={cn(
                  "w-full flex items-center justify-center px-8 py-4 font-medium text-surface transition-all rounded-sm",
                  isSubmitting ? "bg-primary/70 cursor-not-allowed" : "bg-primary hover:bg-primary/90 hover:shadow-lg"
                )}
              >
                {isSubmitting ? 'Sending...' : 'Request Consultation'}
                {!isSubmitting && <ArrowRightIcon className="ml-2 w-4 h-4" />}
              </button>
            </form>
          )}
        </div>
        
      </div>
    </Section>
  );
}

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
