import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { linkWhatsApp, registrarCliqueWhatsApp } from '../lib/whatsapp';
import { msgGeralDaRota } from '../lib/gatilhos';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const WA_MENSAGEM = msgGeralDaRota(location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Trocou de rota? Fecha o menu ainda na renderizacao, antes da pintura.
  const [rotaAnterior, setRotaAnterior] = useState(location.pathname);
  if (rotaAnterior !== location.pathname) {
    setRotaAnterior(location.pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav className={`msi-nav${scrolled ? ' msi-nav--scrolled' : ''}`}>
        <Link to="/" className="msi-nav-logo" onClick={() => setMenuOpen(false)}>
          <img src="/logo-simbolo.webp" alt="Logo MSIFORCE" width="40" height="40" />
          <span className="msi-nav-name">MSIFORCE</span>
        </Link>

        <ul className="msi-nav-links">
          <li><Link to="/instalacao-fechadura-digital">Fechadura digital</Link></li>
          <li><Link to="/reparos-eletricos">Eletricista 24h</Link></li>
          <li><Link to="/quanto-custa-fechadura-digital">Quanto custa</Link></li>
          <li><Link to="/empresas">Para empresas</Link></li>
          <li>
            <a
              href={linkWhatsApp(WA_MENSAGEM)}
              className="msi-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => registrarCliqueWhatsApp('navbar_orcamento')}
            >
              Chamar no WhatsApp
            </a>
          </li>
        </ul>

        <button
          className={`msi-hamburger${menuOpen ? ' msi-hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`msi-drawer${menuOpen ? ' msi-drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <ul className="msi-drawer-links">
          <li><Link to="/instalacao-fechadura-digital" onClick={() => setMenuOpen(false)}>Fechadura digital</Link></li>
          <li><Link to="/reparos-eletricos" onClick={() => setMenuOpen(false)}>Eletricista 24h</Link></li>
          <li><Link to="/quanto-custa-fechadura-digital" onClick={() => setMenuOpen(false)}>Quanto custa</Link></li>
          <li><Link to="/empresas" onClick={() => setMenuOpen(false)}>Para empresas</Link></li>
          <li>
            <a
              href={linkWhatsApp(WA_MENSAGEM)}
              className="msi-drawer-cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMenuOpen(false);
                registrarCliqueWhatsApp('navbar_mobile_orcamento');
              }}
            >
              Chamar no WhatsApp
            </a>
          </li>
        </ul>
      </div>

      {menuOpen && (
        <div className="msi-drawer-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}
    </>
  );
};

export default Navbar;
