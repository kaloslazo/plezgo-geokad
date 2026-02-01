import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrayectoriaSection from './components/TrayectoriaSection';
import StatsSection from './components/StatsSection';
import ServicesSection from './components/ServicesSection';
import WorkflowSection from './components/WorkflowSection';
import CTASection from './components/CTASection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <main className="main-content-bg relative z-10">
        <TrayectoriaSection />
        <StatsSection />
        <ServicesSection />
        <WorkflowSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;

