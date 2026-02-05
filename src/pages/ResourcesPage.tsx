import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, BookOpen, TrendingUp, Calendar } from 'lucide-react';

interface Resource {
  id: string;
  type: 'Article' | 'Case Study' | 'LinkedIn Insight';
  title: string;
  description: string;
  link: string;
  date: string;
}

const resources: Resource[] = [
  {
    id: '1',
    type: 'Case Study',
    title: 'Scaling Revenue for Mid-Market PE Portfolios',
    description: 'A deep dive into how we optimised sales operations for a £50M manufacturing group, resulting in 30% revenue growth and successful exit.',
    link: '#',
    date: '2024-01'
  },
  {
    id: '2',
    type: 'Article',
    title: 'Preparing Your SME for M&A Success',
    description: 'Key strategies for positioning your business to maximize valuation and ensure a smooth acquisition process.',
    link: '#',
    date: '2024-02'
  },
  {
    id: '3',
    type: 'LinkedIn Insight',
    title: 'The Hidden Value of Strong Management Teams',
    description: 'Why PE firms pay premium multiples for companies with capable, independent leadership teams.',
    link: '#',
    date: '2025-03'
  },
  {
    id: '4',
    type: 'Article',
    title: 'Employment Rights Bill changes coming up in 2026: What SMEs Need to Know',
    description: 'Comprehensive guide to the upcoming employment law changes and how to prepare your business.',
    link: '#',
    date: '2025-01'
  }
];

const faqs = [
  {
    question: 'How do your services benefit SME business owners?',
    answer: 'Donna Kennedy HR provides tailored strategies that focus on operational efficiency and scalable growth, specifically designed for the unique challenges of SMEs. Our approach helps you build stronger management teams, streamline HR operations, and position your business for sustainable growth or successful exit. We also partner with an exceptional network of professional services providers with deep regulated sector expertise.'
  },
  {
    question: 'What makes your approach different from traditional HR consulting?',
    answer: 'Donna Kennedy HR has deep experience in M&A integration within highly regulated industries and a carefully curated network of service partner organisations. We combine HR expertise with organisation design, systemic team and business coaching and exit preparation, helping you build the leadership and operational infrastructure that drives valuation and attracts PE investment.'
  },
  {
    question: 'How long does a typical engagement last?',
    answer: 'It depends on your goals. Exit preparation engagements typically run 18-36 months to allow time for team development and infrastructure building. Fractional HR Director engagements with Donna Kennedy HR can be ongoing or project-based (3-12 months). We also offer one-off strategy sessions and workshops.'
  },
  {
    question: 'Do you work with businesses outside the UK?',
    answer: 'Donna Kennedy HR has experience operating across multiple regions including EMEA and North America, and works with selected global partners to deliver services outside of the UK. We can work with international businesses on leadership development, team coaching, and general HR strategy that isn\'t jurisdiction-specific.'
  },
  {
    question: 'What size companies do you typically work with?',
    answer: 'For fractional HR Donna Kennedy HR specialises in SMEs with 10-250 employees, typically in the £3M-£50M revenue range. This sweet spot allows for meaningful impact while maintaining the agility and personal touch that larger firms can\'t provide.  For M&A post-deal integration and leadership / team coaching, we work with all size organisations.'
  },
  {
    question: 'How do you work with Private Equity and Portfolio Company firms?',
    answer: 'Donna Kennedy HR partners with PE firms and PortCos to accelerate portfolio company performance through leadership development including systemic team coaching, operational HR improvements, and succession planning. We can work alongside deal teams during due diligence or post-acquisition to maximise value creation.'
  },
  {
    question: 'What industries do you specialise in?',
    answer: 'Donna Kennedy HR works across various highly regulated sectors including insurance and financial services, professional services, SaaS, technology, recruitment, construction and healthcare. Donna\'s expertise in HR infrastructure and leadership development transfers across industries, though she particularly enjoys working with businesses undergoing transformation or growth.'
  },
  {
    question: 'Can you help with employment law compliance?',
    answer: 'Yes. Donna Kennedy HR provides practical guidance on employment law compliance, including preparation for the Employment Rights Bill changes happening throughout 2026-2027. However, for complex legal disputes, we work alongside your solicitor to ensure you have specialist legal advice where needed.'
  },
  {
      question: 'How far in advance should I engage exit preparation support?',
      answer: 'Ideally 24-36 months before your planned sale. This gives time to genuinely develop your team (not just paper over gaps). Minimum 12 months for meaningful impact.',
    },
    {
      question: 'What if I\'m not 100% sure I\'m selling?',
      answer: 'Building leadership infrastructure has value whether you exit or not. Many clients come to us thinking "maybe in 5 years" and it crystallises over time. The work Donna Kennedy HR does makes your business more valuable and easier to run - regardless of exit plans.',
    },
  {
      question: 'I\'m having some challenges with retention and in particular, female retention, how might this affect my company valuation, and can you help?',
      answer: 'High employee turnover, particularly among female talent, creates a significant "hidden tax" on your company valuation. Beyond the direct costs of recruitment and retraining, Private Equity firms and strategic buyers increasingly view diverse leadership and stable retention rates as indicators of operational maturity and risk mitigation. Persistent gaps in female retention can signal cultural vulnerabilities or a lack of succession planning, which may lead to a lower valuation multiple during due diligence.  We specialize in helping SME owners and PE firms bridge this gap. Our approach involves: Quantitative Audit: Identifying exactly where the "leaks" are occurring in your talent pipeline. Cultural De-Risking: Implementing structural changes—such as flexible work frameworks and inclusive leadership coaching—that stabilise the workforce. Valuation Protection: Aligning your talent strategy with ESG (Environmental, Social, and Governance) benchmarks that modern investors prioritise.  By treating retention as a financial metric rather than just an HR issue, we help you protect your EBITDA and ensure your business is exit-ready.',
    },
    {
      question: 'Do you work with businesses that already have HR people?',
      answer: 'Yes. Donna Kennedy HR often works alongside junior HR staff or administrators, providing the strategic/leadership development expertise they don\'t have. Think of us as complement to the team, focused on value creation.',
    },
    {
      question: 'What\'s your typical engagement model?',
      answer: 'How we work together will depend on your goals, business size and needs, and time frames.  Most exit preparation clients will engage for 18-36 months. Fractional HR clients in high growth will typically engage me for 12-24 months - after this time, you may need to hire a full time HR Director or CPO. Donna Kennedy HR can work with selected recruitment partners to support with the hiring and onboarding of that role.  There is a minimum 3-month commitment, and after that we will have a rolling monthly agreement, with 4 weeks notice to terminate either side. Your investment is payable monthly in advance, or you can benefit from a discount by paying quarterly in advance.',
    },
    {
      question: 'Do you work outside Essex/London?',
      answer: 'Yes, UK-wide. Donna Kennedy HR is based in Essex but works with businesses nationally, and internationally through partner firms. Delivery is hybrid: strategic in-person sessions + remote ongoing support.',
    },
    {
      question: 'What if my business is smaller than £5M?',
      answer: 'If you\'re £3-5M and have a genuine management team (not just you + doers), let\'s talk. Below £3M, I can recommend other resources better suited to your stage.',
    },
   {
      question: 'I\'m a founder of a start up and am looking for further rounds of investment, can you help me prepare for Series A, B or C funding?',
      answer: 'Donna Kennedy HR partners with Growth as a Service (GaaS) providers and recruitment partner organisations to support business in start up and scale up mode. We can provide fractional HR services as you scale, including data room preparation to get your business in the best possible shape for your next investment round',
    },
  {
      question: 'Do you provide non-executive director (NED) services?',
      answer: 'Yes, I have board level experience and am open to exploring NED roles, book a discovery call to discuss your needs. If Donna is not available, we have an extensive network who we\'ll be happy to introduce you to',
    }
];

export default function ResourcesPage() {
  const [filter, setFilter] = useState('All');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredResources = filter === 'All'
    ? resources
    : resources.filter(r => r.type === filter);

  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "How Female Retention Affects SME Valuation and Exit Multiples",
      "description": "An analysis of how employee turnover, specifically female talent retention, impacts company valuation for SME owners and Private Equity firms.",
      "author": {
        "@type": "Organization",
        "name": "Donna Kennedy HR"
      },
      "genre": "Business Strategy",
      "keywords": "female retention, company valuation, SME exit strategy, PE due diligence, ESG",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${window.location.origin}/resources`
      },
      "hasPart": {
        "@type": "Question",
        "name": "How does female retention affect my company valuation, and can you help?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "High employee turnover, particularly among female talent, creates a 'hidden tax' on company valuation. Private Equity firms view stable retention as a sign of operational maturity. Gaps can signal cultural risk, leading to lower valuation multiples. We help by performing quantitative audits and cultural de-risking to protect your EBITDA."
        }
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F9FA' }}>
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm"
        style={{ color: '#3D5A80' }}
        aria-label="Breadcrumb"
      >
        <ol className="flex list-none">
          <li className="flex items-center">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity">Home</Link>
            <span className="mx-2">/</span>
          </li>
          <li className="font-semibold" style={{ color: '#1D2D44' }}>Resources & FAQs</li>
        </ol>
      </nav>

      <header className="py-16 sm:py-20 border-b" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: '#1D2D44' }}>
            Resources & <span style={{ color: '#FF6B6B' }}>FAQs</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: '#3D5A80' }}>
            Practical insights and answers designed to help SME owners and PE firms navigate complex business landscapes.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12">

          <section className="flex-1">

            <section id="faqs" className="mb-20">
              <div className="flex items-center space-x-3 mb-8">
                <BookOpen className="w-8 h-8" style={{ color: '#FF6B6B' }} />
                <h2 className="text-3xl font-bold" style={{ color: '#1D2D44' }}>
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl border-2 overflow-hidden transition-all duration-200"
                    style={{ borderColor: openFAQ === index ? '#FF6B6B' : '#E5E7EB' }}
                  >
                    <button
                      onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                      className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-lg pr-4" style={{ color: '#1D2D44' }}>
                        {faq.question}
                      </span>
                      <span
                        className="transition-transform duration-200 flex-shrink-0"
                        style={{
                          transform: openFAQ === index ? 'rotate(180deg)' : 'rotate(0deg)',
                          color: '#FF6B6B'
                        }}
                      >
                        ▼
                      </span>
                    </button>
                    {openFAQ === index && (
                      <div className="px-6 pb-6" style={{ color: '#3D5A80' }}>
                        <p className="leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </section>

          <aside className="lg:w-1/3 space-y-6">
            <div className="rounded-2xl p-8 text-white" style={{ backgroundColor: '#1D2D44' }}>
              <Calendar className="w-10 h-10 mb-4" style={{ color: '#FF6B6B' }} />
              <h3 className="text-2xl font-bold mb-4">Need Personalised Advice?</h3>
              <p className="mb-6 opacity-90 leading-relaxed">
                Schedule a 30-minute consultation tailored to your business goals.
              </p>
              <a
                href="https://calendly.com/donna-donnakennedyhr/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-3 rounded-lg font-bold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#FF6B6B' }}
              >
                Book a Call
              </a>
            </div>

            <div className="bg-white p-6 border-2 rounded-2xl" style={{ borderColor: '#E5E7EB' }}>
              <h3 className="font-bold mb-4 text-lg" style={{ color: '#1D2D44' }}>Related Topics</h3>
              <ul className="space-y-3 text-sm" style={{ color: '#3D5A80' }}>
                <li>
                  <Link to="/services#exit-prep" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity flex items-center">
                    <span style={{ color: '#FF6B6B' }} className="mr-2">•</span>
                    M&A Readiness
                  </Link>
                </li>
                <li>
                  <Link to="/services" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity flex items-center">
                    <span style={{ color: '#FF6B6B' }} className="mr-2">•</span>
                    Operational Excellence
                  </Link>
                </li>
                <li>
                  <Link to="/services#exit-prep" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity flex items-center">
                    <span style={{ color: '#FF6B6B' }} className="mr-2">•</span>
                    Exit Strategy Planning
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity flex items-center">
                    <span style={{ color: '#FF6B6B' }} className="mr-2">•</span>
                    Employment Law Guidance
                  </Link>
                </li>
                <li>
                  <Link to="/services#team-coaching" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity flex items-center">
                    <span style={{ color: '#FF6B6B' }} className="mr-2">•</span>
                    Leadership Development
                  </Link>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 border-2 rounded-2xl" style={{ borderColor: '#E5E7EB' }}>
              <h3 className="font-bold mb-4 text-lg" style={{ color: '#1D2D44' }}>Quick Links</h3>
              <ul className="space-y-3 text-sm" style={{ color: '#3D5A80' }}>
                <li>
                  <Link to="/about" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity">
                    About Donna Kennedy
                  </Link>
                </li>
                <li>
                  <Link to="/services" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity">
                    Services Overview
                  </Link>
                </li>
                <li>
                  <Link to="/blog" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity">
                    Latest Articles
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="hover:opacity-70 transition-opacity">
                    Get in Touch
                  </Link>
                </li>
              </ul>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
