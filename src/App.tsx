import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { ServiceArea } from './components/ServiceArea';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RootLineDivider } from './components/RootlineWordmark';
import { useScrollReveal } from './hooks/useScrollAnimation';

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <RootLineDivider className="my-4 md:my-8 -mt-2" />
        <Services />
        <RootLineDivider flip className="my-4 md:my-8" />
        <Projects />
        <RootLineDivider className="my-4 md:my-8" />
        <Process />
        <Testimonials />
        <RootLineDivider flip className="my-4 md:my-8" />
        <ServiceArea />
        <RootLineDivider className="my-4 md:my-8" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
