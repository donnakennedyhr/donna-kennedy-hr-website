import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

type ConsentType = 'all' | 'essential' | null;

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsent', 'all');
    setShowBanner(false);
    setShowSettings(false);
    window.dispatchEvent(new Event('consent-granted'));
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem('cookieConsent', 'essential');
    setShowBanner(false);
    setShowSettings(false);
  };

  const openSettings = () => {
    setShowSettings(true);
  };

  const closeSettings = () => {
    setShowSettings(false);
  };

  if (!showBanner && !showSettings) {
    return null;
  }

  if (showSettings) {
    return (
      <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold" style={{ color: '#0D3B66' }}>
              Cookie Settings
            </h2>
            <button
              onClick={closeSettings}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#0D3B66' }}>
                Essential Cookies
              </h3>
              <p className="text-gray-600 mb-2">
                These cookies are necessary for the website to function and cannot be disabled.
                They enable core functionality such as security, network management, and accessibility.
              </p>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Always Active</span>
                <div className="w-12 h-6 bg-gray-400 rounded-full flex items-center justify-end px-1">
                  <div className="w-5 h-5 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#0D3B66' }}>
                Analytics Cookies
              </h3>
              <p className="text-gray-600 mb-2">
                These cookies help us understand how visitors interact with our website by collecting
                and reporting information anonymously. This helps us improve the website experience.
              </p>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-3">
                  We use Google Analytics to analyze site usage. Data is retained for 14 months.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Cookie: _ga</span>
                    <span className="text-gray-500">Duration: 2 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cookie: _gid</span>
                    <span className="text-gray-500">Duration: 24 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cookie: _gat</span>
                    <span className="text-gray-500">Duration: 1 minute</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm text-gray-600 mb-4">
                You can change your cookie preferences at any time by clicking on "Cookie Settings" in the footer.
                For more information, please read our{' '}
                <a
                  href="/cookie-policy.html"
                  target="_blank"
                  className="font-medium hover:underline"
                  style={{ color: '#FF6B6B' }}
                >
                  Cookie Policy
                </a>{' '}
                and{' '}
                <a
                  href="/privacy-notice.html"
                  target="_blank"
                  className="font-medium hover:underline"
                  style={{ color: '#FF6B6B' }}
                >
                  Privacy Notice
                </a>
                .
              </p>
            </div>
          </div>

          <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex gap-3 justify-end">
            <button
              onClick={handleRejectNonEssential}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 border-2"
              style={{
                borderColor: '#0D3B66',
                color: '#0D3B66',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0D3B66';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#0D3B66';
              }}
            >
              Reject Non-Essential
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-200"
              style={{
                backgroundColor: '#FF6B6B',
                color: 'white',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e55a5a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FF6B6B';
              }}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[9999] shadow-2xl"
      style={{ backgroundColor: '#0D3B66' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#F4A261' }} />
            <div className="text-white">
              <p className="text-base font-medium mb-1">
                We use cookies to enhance your experience
              </p>
              <p className="text-sm text-white/80">
                We use essential cookies to make our site work. With your consent, we'd also use analytics cookies
                to understand and improve your experience.{' '}
                <a
                  href="/cookie-policy.html"
                  target="_blank"
                  className="underline hover:no-underline"
                  style={{ color: '#F4A261' }}
                >
                  Learn more
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={openSettings}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 whitespace-nowrap"
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Cookie Settings
            </button>
            <button
              onClick={handleRejectNonEssential}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 border-2 whitespace-nowrap"
              style={{
                borderColor: 'white',
                color: 'white',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#0D3B66';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              Reject Non-Essential
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-200 whitespace-nowrap"
              style={{
                backgroundColor: '#FF6B6B',
                color: 'white',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e55a5a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FF6B6B';
              }}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function openCookieSettings() {
  localStorage.removeItem('cookieConsent');
  window.location.reload();
}
