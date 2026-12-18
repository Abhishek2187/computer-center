import { useDispatch, useSelector } from 'react-redux';
import { toggleMenu, closeMenu } from '../store/uiSlice';
import { navLinks, centerInfo } from '../data/centerInfo';

export default function Navbar() {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);

  return (
    <header className="navbar glass">
      <a href="#home" className="brand" onClick={() => dispatch(closeMenu())}>
        <span className="brand-logo">{'</>'}</span>
        <span>{centerInfo.name}</span>
      </a>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => dispatch(toggleMenu())}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => dispatch(closeMenu())}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
