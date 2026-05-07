import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { LineChart, MessageSquare, Bot } from 'lucide-react';
import logo from './assets/logo.svg.svg';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Team from './pages/Team';
import Contact from './pages/Contact';
import AnimatedBackground from './components/AnimatedBackground';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="container nav-container">
        <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="ProfitKore Solutions" style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
        </Link>
        <button
          className={`menu-toggle ${menuActive ? 'active' : ''}`}
          onClick={() => setMenuActive(!menuActive)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
        <nav>
          <ul className={`nav-links ${menuActive ? 'active' : ''}`}>
            <li><Link to="/" onClick={() => setMenuActive(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setMenuActive(false)}>About</Link></li>
            <li><Link to="/service" onClick={() => setMenuActive(false)}>Service & Pricing</Link></li>
            <li><Link to="/team" onClick={() => setMenuActive(false)}>Join Our Team</Link></li>
            <li><Link to="/contact" onClick={() => setMenuActive(false)}>Contact</Link></li>
            <li><a href="#test" className="cta-button">Book a Demo</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ marginBottom: "1.5rem" }}>
              <img src={logo} alt="ProfitKore Solutions" style={{ height: '80px', width: 'auto', objectFit: 'contain' }} />
            </div>
            <p>The KORE of Small Business Profit. Your 24/7 AI powered front desk.</p>
            <p style={{ marginTop: '2rem', marginBottom: '1rem', fontWeight: '600', color: "var(--text-main)", fontSize: "0.85rem", letterSpacing: "1px" }}>FOLLOW US</p>
            <div style={{ display: 'flex', gap: '1rem', fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>
              <a href="#" style={{ color: 'var(--text-muted)' }}>FB</a>
              <a href="#" style={{ color: 'var(--text-muted)' }}>TW</a>
              <a href="#" style={{ color: 'var(--text-muted)' }}>IG</a>
              <a href="#" style={{ color: 'var(--text-muted)' }}>IN</a>
            </div>
          </div>
          <div className="footer-links">
            <h4>COMPANY</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Join Our Team</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>SERVICES</h4>
            <ul>
              <li><Link to="/service">AI Sales Agent</Link></li>
              <li><Link to="/service">Customer Care</Link></li>
              <li><Link to="/service">Pricing</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>LEGAL</h4>
            <ul>
              <li><a href="#">Terms and Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyright &copy; 2026. ProfitKore Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}



function App() {
  return (
    <Router>
      <AnimatedBackground />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
