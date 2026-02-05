import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: '#0D3B66' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <span className="text-2xl font-bold" style={{ color: '#FF6B6B' }}>
                Donna Kennedy
              </span>
              <span className="text-2xl font-bold ml-2">HR</span>
            </div>
            <div className="text-white/70 mb-6 max-w-md space-y-3">
              <p>Helping £5M+ business founders build leadership teams that drive premium valuations.</p>
              <p className="font-semibold">Exit & Growth Preparation | Fractional HR | Team Coaching</p>
              <p className="text-sm">
                Donna Kennedy HR Ltd (Company No 16997270)
                Registered in England
                Based in Essex, UK<br />
                Working nationwide
              </p>
            </div>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://www.linkedin.com/in/donna-kennedy-hr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: '#3D5A80' }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/donnakennedyhr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: '#3D5A80' }}
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="flex gap-4 flex-wrap">
              <div className="rounded-lg inline-block bg-white p-2">
                <img
                  src="/logos/cipd.png"
                  alt="CIPD - Chartered Institute of Personnel and Development"
                  className="h-16 w-auto"
                />
              </div>
              <div className="rounded-lg inline-block">
                <img
                  src="/logos/emcc_accreditation_-_logo_-_eia_-_colour_-_white_background_-_sp.jpg"
                  alt="EMCC Global Individual Accreditation EIA Senior Practitioner"
                  className="h-20 w-auto rounded-lg"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo(0, 0)}
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#FF6B6B' }} />
                <a
                  href="mailto:donna@donnakennedyhr.co.uk"
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  donna@donnakennedyhr.co.uk
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#FF6B6B' }} />
                <a
                  href="tel:+447123456789"
                  className="text-white/70 transition-colors"
                  style={{
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
                >
                  +44 7841383022
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#FF6B6B' }} />
                <span className="text-white/70">
                  Essex, Suffolk, London, Nationwide
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-white/60 text-sm" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <a
              href="/privacy-notice.html"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{
                textDecoration: 'none',
                color: 'rgba(255, 255, 255, 0.6)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              Privacy Notice
            </a>
            <span>•</span>
            <a
              href="/cookie-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{
                textDecoration: 'none',
                color: 'rgba(255, 255, 255, 0.6)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              Cookie Policy
            </a>
            <span>•</span>
            <button
              onClick={() => {
                localStorage.removeItem('cookieConsent');
                window.location.reload();
              }}
              className="transition-colors cursor-pointer bg-transparent border-none"
              style={{
                textDecoration: 'none',
                color: 'rgba(255, 255, 255, 0.6)',
                padding: 0,
                font: 'inherit'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#F4A261'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              Cookie Settings
            </button>
          </div>
          <p>&copy; 2025 Donna Kennedy HR LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
