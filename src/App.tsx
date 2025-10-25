import VideoHero from './components/VideoHero';
import ToursSection from './components/ToursSection';
import ExperiencesSection from './components/ExperiencesSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-emerald-950">
      <VideoHero />
      <ToursSection />
      <ExperiencesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
