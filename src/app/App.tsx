import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ClientLogos } from './components/ClientLogos';
import { CaseStudies } from './components/CaseStudies';
import { Team } from './components/Team';
import { Insights } from './components/Insights';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ClientLogin } from './components/ClientLogin';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <CaseStudies />
        <Team />
        <Insights />
        <Contact />
      </main>
      <Footer />
      <ClientLogin />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
