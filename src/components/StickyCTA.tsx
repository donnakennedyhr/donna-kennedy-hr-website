import { useState, useEffect } from 'react';
import { Calendar, TrendingUp, CheckCircle } from 'lucide-react';

type ScrollState = 'top' | 'middle' | 'bottom';

export default function StickyCTA() {
  const [scrollState, setScrollState] = useState<ScrollState>('top');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercentage = (scrollPosition / (documentHeight - windowHeight)) * 100;

      setIsVisible(scrollPosition > 100);

      if (scrollPercentage < 30) {
        setScrollState('top');
      } else if (scrollPercentage < 70) {
        setScrollState('middle');
      } else {
        setScrollState('bottom');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getContent = () => {
    switch (scrollState) {
      case 'top':
        return {
          icon: CheckCircle,
          title: 'Is your leadership team ready?',
          description: 'Book a discovery call to assess your team\'s readiness for growth, exit or acquisition.',
        };
      case 'middle':
        return {
          icon: TrendingUp,
          title: '30% of your valuation',
          description: 'Your people strategy determines up to 30% of your deal value. Let\'s optimise it.',
        };
      case 'bottom':
        return {
          icon: Calendar,
          title: 'Let\'s discuss your exit timeline',
          description: 'Whether you\'re planning 3-5 years out or navigating integration, let\'s talk.',
        };
    }
  };

  const content = getContent();
  const Icon = content.icon;

  return (
    <div
      className={`hidden lg:block fixed top-32 right-8 w-80 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
      style={{ zIndex: 40 }}
    >
      <div
        className="rounded-2xl shadow-2xl border-2 overflow-hidden transform transition-all duration-500"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: '#FF6B6B',
        }}
      >
        <div
          className="p-6 transition-all duration-500"
          key={scrollState}
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-500"
            style={{ backgroundColor: '#FF6B6B' }}
          >
            <Icon className="w-7 h-7 text-white" />
          </div>

          <h3
            className="text-xl font-bold mb-3 transition-all duration-500"
            style={{ color: '#1D2D44' }}
          >
            {content.title}
          </h3>

          <p
            className="text-sm mb-6 leading-relaxed transition-all duration-500"
            style={{ color: '#3D5A80' }}
          >
            {content.description}
          </p>

          <a
            href="https://calendly.com/donna-donnakennedyhr/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-lg font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200"
            style={{ backgroundColor: '#FF6B6B', color: 'white' }}
          >
            <Calendar className="w-5 h-5" />
            <span>Book Discovery Call</span>
          </a>

          <p className="text-xs text-center mt-4" style={{ color: '#3D5A80' }}>
            30-minute complimentary consultation
          </p>
        </div>

        <div
          className="h-1 transition-all duration-500"
          style={{
            backgroundColor: '#FF6B6B',
            transform: `scaleX(${scrollState === 'top' ? '0.33' : scrollState === 'middle' ? '0.66' : '1'})`,
            transformOrigin: 'left',
          }}
        />
      </div>
    </div>
  );
}
