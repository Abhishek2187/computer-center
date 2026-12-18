import Navbar from './components/Navbar';
import FloatingIcons from './components/FloatingIcons';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Teacher from './components/Teacher';
import QuoteCarousel from './components/QuoteCarousel';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <FloatingIcons />
      <div className="page">
        <Navbar />
        <Hero />
        <Courses />
        <Teacher />
        <QuoteCarousel />
        <Gallery />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
