import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import FloatingIcons from './components/FloatingIcons';
import Hero from './components/Hero';
import HighlightTicker from './components/HighlightTicker';
import PromoShowcase from './components/PromoShowcase';
import ToppersShowcase from './components/ToppersShowcase';
import Courses from './components/Courses';
import StudentLab from './components/StudentLab';
import Teacher from './components/Teacher';
import QuoteCarousel from './components/QuoteCarousel';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuickBar from './components/QuickBar';
import Lightbox from './components/Lightbox';

export default function App() {
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#eef2f7' : '#070b14');
    }
  }, [theme]);

  useEffect(() => {
    const blocks = document.querySelectorAll('.reveal-block');
    if (!blocks.length) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      blocks.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <FloatingIcons />
      <div className="page">
        <Navbar />
        <main>
          <Hero />
          <HighlightTicker />
          <PromoShowcase />
          <ToppersShowcase />
          <Courses />
          <StudentLab />
          <Teacher />
          <QuoteCarousel />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <QuickBar />
        <Lightbox />
      </div>
    </>
  );
}
