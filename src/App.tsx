import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingCTAs } from './components/ui/FloatingCTAs';
import { Hero } from './components/sections/Hero';
import { TrustStats } from './components/sections/TrustStats';
import { Services } from './components/sections/Services';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { Process } from './components/sections/Process';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { BeforeAfterSlider } from './components/features/BeforeAfterSlider';
import { CostEstimator } from './components/features/CostEstimator';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <TrustStats />
        <Services />
        <BeforeAfterSlider />
        <FeaturedProjects />
        <Process />
        <CostEstimator />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingCTAs />
    </div>
  );
}

export default App;
