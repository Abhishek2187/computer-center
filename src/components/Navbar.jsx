import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, PhoneCall, Terminal, X } from 'lucide-react';
import { closeMenu, toggleMenu } from '../store/uiSlice';
import { centerInfo, navLinks } from '../data/centerInfo';

export default function Navbar() {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.href.slice(1));
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = '#home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="navbar-wrap">
      <header className="navbar">
        <a href="#home" className="brand" onClick={() => dispatch(closeMenu())}>
          <span className="brand-mark" aria-hidden="true">
            <Terminal size={18} strokeWidth={2.2} />
          </span>
          <span className="brand-text">
            <span className="brand-name">{centerInfo.name}</span>
            <span className="brand-loc">Ahiritola · Kolkata</span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeHref === link.href ? 'active' : ''}`}
              onClick={() => dispatch(closeMenu())}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="icon-btn nav-call-icon"
            href={`tel:${centerInfo.phoneTel}`}
            aria-label={`Call ${centerInfo.teacher.nickname}`}
            title={`Call ${centerInfo.phone}`}
          >
            <PhoneCall size={16} />
          </a>

          <a className="btn btn-pearl btn-sm nav-call-btn" href={`tel:${centerInfo.phoneTel}`}>
            <PhoneCall size={15} />
            Call Now
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => dispatch(toggleMenu())}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>
    </div>
  );
}
