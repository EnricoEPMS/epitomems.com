import './styles/tokens.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ApproachSection from './components/ApproachSection';
import PrincipalStrip from './components/PrincipalStrip';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <main>
      <Header current="home" />
      <Hero />
      <ServicesSection />
      <ApproachSection />
      <PrincipalStrip />
      <ContactCTA />
      <Footer />
    </main>
  );
}
