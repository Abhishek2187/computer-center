import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Moon, PhoneCall, Sun, Terminal, X } from 'lucide-react';
import { closeMenu, toggleMenu, toggleTheme } from '../store/uiSlice';
import { centerInfo, navLinks } from '../data/centerInfo';

export default function Navbar() {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);
  const theme = useSelector((state) => state.ui.theme);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sectionIds = ['home', ...navLinks.map((item) => item.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isLight = theme === 'light';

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
          <button
            type="button"
            className="icon-btn theme-toggle-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>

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
