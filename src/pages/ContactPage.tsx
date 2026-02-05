import { useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

export default function ContactPage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="pt-20">
      <section
        className="py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Let's Start a{' '}
              <span style={{ color: '#FF6B6B' }}>
                Conversation
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Whether you're ready to get started or just want to explore what's possible, I'd love to hear from you. No hard sell, just an honest conversation about your challenges and goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="rounded-2xl p-8 text-white" style={{ backgroundColor: '#0D3B66' }}>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-6 mb-6">
                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255, 107, 107, 0.2)' }}>
                    <Mail className="w-6 h-6" style={{ color: '#FF6B6B' }} />
                  </div>
                  <div>
                    <p className="text-sm text-white/60 mb-1">Email</p>
                    <a
                      href="mailto:donna@donnakennedyhr.co.uk"
                      className="text-white hover:opacity-80 transition-colors font-medium"
                    >
                      donna@donnakennedyhr.co.uk
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255, 107, 107, 0.2)' }}>
                    <Phone className="w-6 h-6" style={{ color: '#FF6B6B' }} />
                  </div>
                  <div>
                    <p className="text-sm text-white/60 mb-1">Phone</p>
                    <a
                      href="tel:+447841383022"
                      className="text-white hover:opacity-80 transition-colors font-medium"
                    >
                      +44 7841383022
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(255, 107, 107, 0.2)' }}>
                    <MapPin className="w-6 h-6" style={{ color: '#FF6B6B' }} />
                  </div>
                  <div>
                    <p className="text-sm text-white/60 mb-1">Service Area</p>
                    <p className="text-white font-medium">Essex, Suffolk, London, Nationwide</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6">
                <img
                  src="/images/donna-kennedy-hr-lores-7.jpg"
                  alt="Donna Kennedy working"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2" style={{ borderColor: '#E5E7EB' }}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226174' }}>
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold" style={{ color: '#1D2D44' }}>Book a Discovery Call</h3>
              </div>
              <p className="mb-6 leading-relaxed" style={{ color: '#3D5A80' }}>
                Schedule a time that works for you. Book directly into my calendar for a free 30-minute discovery call.
              </p>

              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/donna-donnakennedyhr/30min"
                style={{ minWidth: '320px', height: '700px' }}
              ></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
