import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Users, TrendingUp, CheckCircle, ArrowRight, Building2, UserCheck, FileCheck, Trophy, Briefcase, DollarSign, Scale, Rocket } from 'lucide-react';

export default function ServicesPage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);
  const buyerChecklist = [
    { icon: Building2, text: 'Organisational Structure: Clear reporting lines, defined accountabilities, scalable design' },
    { icon: Users, text: 'Leadership Bench Strength: Can the management team run a business 2-3x current size?' },
    { icon: UserCheck, text: 'Key Person Dependencies: What risks exist if certain people leave?' },
    { icon: TrendingUp, text: 'Succession Planning: Who\'s being developed for the next level?' },
    { icon: FileCheck, text: 'Retention Agreements: Which key people have committed to stay post-acquisition?' },
    { icon: CheckCircle, text: 'People Systems: HR foundations that demonstrate organisational maturity' },
    { icon: Trophy, text: 'Team Effectiveness: Can this team work cross-functionally to execute growth plans?' },
  ];

  const phases = [
    {
      phase: 'Phase 1',
      title: 'Leadership Audit & Strategic Planning',
      duration: 'Months 1-3',
      color: '#FF6B6B',
      items: [
        'Assess current management team capabilities and gaps',
        'Evaluate organisational structure and succession readiness',
        'Assess company culture and stakeholder sentiment',
        'Map what buyers in your sector will scrutinise',
        'Create prioritised 18-36 month development roadmap',
        'Align with your M&A advisor\'s timeline and strategy',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'Team Development & Infrastructure Build',
      duration: 'Months 4-24',
      color: '#4ECDC4',
      items: [
        'Leadership development for your existing management team',
        'Team coaching to build cross-functional effectiveness',
        'Succession planning and role clarity',
        'HR systems and processes that demonstrate maturity',
        'Organisational design that scales beyond current state',
        'Regular progress reviews tied to exit readiness milestones',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'Exit Readiness & Buyer Confidence',
      duration: 'Months 18-36',
      color: '#64B5F6',
      items: [
        'Pre-sale people audit (buyer\'s lens)',
        'Due diligence preparation and documentation',
        'Retention agreement strategy for key people',
        'Management presentations and buyer meeting prep',
        'Post-sale transition planning',
        'Support through transaction close',
      ],
    },
  ];

  const sectors = [
     {
      icon: DollarSign,
      title: 'Insurer and Market Services',
      description: 'Commercial insurance intermediaries navigating FCA regulation and market consolidation',
    },
      {
      icon: Rocket,
      title: 'SaaS & FinTech Companies',
      description: 'B2B software, financial technology - where management team often determines investor confidence',
    },
     {
      icon: Briefcase,
      title: 'Professional Services Firms',
      description: 'Consulting, legal, FinServ, accountancy, architecture, engineering - Mid-tier firms preparing for consolidation or strategic sale - where intellectual capital drives value',
    },
    {
      icon: Users,
      title: 'Recruitment Agencies',
      description: 'Executive search, specialist recruitment - where relationships and talent are everything',
    },
      ];

  return (
    <div className="pt-20">
      <section
        className="py-20 lg:py-24"
        style={{
          background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Exit preparation HR consulting: Build leadership infrastructure for maximum sale value
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Specialist exit preparation and fractional HR director services for £5M+ SMEs. I help founders build leadership infrastructure that PE and strategic buyers value at 25-30% premiums.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1D2D44' }}>
              Why management team strength determines your business valuation
            </h2>

            <div className="space-y-4 text-lg leading-relaxed mb-8" style={{ color: '#3D5A80' }}>
              <p>
                You've built a great business. Strong revenues, loyal customers, capable team.
              </p>

              <p>
                But when it comes time to sell, buyers ask hard questions:
              </p>

              <ul className="space-y-2 ml-6">
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span>Can this business run without the founder?</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span>Who's your #2? Who could step into your shoes?</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span>What happens if your top performer leaves?</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 mt-1">•</span>
                  <span>Can this leadership team scale the business 2x?</span>
                </li>
              </ul>

              <p>
                Most £5M+ founders have loyal, competent people - but they've never invested in developing them into the strategic leaders that buyers want to see.
              </p>

              <p>
                That gap shows up in due diligence. And it costs 20-30% in valuation adjustments.
              </p>

              <p className="font-semibold" style={{ color: '#1D2D44' }}>
                Research shows leadership accounts for 25-30% of market valuation. For a £20M business, that's a £5-6M difference.
              </p>

              <p>
                The good news? This is fixable - if you start early enough.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              What PE and strategic buyers scrutinise in people due diligence
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#3D5A80' }}>
              Private equity and strategic buyers have sophisticated people due diligence processes. They're assessing:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {buyerChecklist.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#FF6B6B' }}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="leading-relaxed" style={{ color: '#3D5A80' }}>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-xl font-semibold" style={{ color: '#1D2D44' }}>
              I help you build exactly what buyers are looking for - before you go to market.
            </p>
          </div>
        </div>
      </section>

      <section id="three-phase" className="py-20" style={{ backgroundColor: '#0D3B66' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Three-phase exit preparation for £5M+ businesses
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              A structured 18-36 month programme that transforms your management team into exit-ready leaders
            </p>
          </div>

          <div className="space-y-8">
            {phases.map((phaseItem, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-l-4"
                style={{ borderLeftColor: phaseItem.color }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: phaseItem.color }}>
                      {phaseItem.phase}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {phaseItem.title}
                    </h3>
                    <div className="text-white/80">{phaseItem.duration}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {phaseItem.items.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: phaseItem.color }} />
                      <span className="text-white/90">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team-coaching" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1D2D44' }}>
              Team Coaching: The hidden value creation lever
            </h2>

            <div className="space-y-4 text-lg leading-relaxed" style={{ color: '#3D5A80' }}>
              <p>
                Most HR consultants focus on systems and compliance. I bring something different: Henley-trained and EMCC Senior Practitioner accredited systemic teams and executive coaching.
              </p>

              <p className="font-semibold" style={{ color: '#1D2D44' }}>
                Why this matters for exit preparation:
              </p>

              <p>
                Your managers might be excellent at their functional roles (operations, sales, finance) but struggle to work together strategically. Buyers notice this immediately.
              </p>

              <p>
                Through facilitated team coaching sessions, I help your leadership team:
              </p>

              <ul className="space-y-2 ml-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FF6B6B' }} />
                  <span>Develop strategic thinking capability</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FF6B6B' }} />
                  <span>Build trust and psychological safety</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FF6B6B' }} />
                  <span>Improve cross-functional collaboration</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FF6B6B' }} />
                  <span>Navigate difficult conversations with confidence</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FF6B6B' }} />
                  <span>Show up as a cohesive unit in buyer meetings</span>
                </li>
              </ul>

              <p className="font-semibold" style={{ color: '#1D2D44' }}>
                This is what transforms a collection of managers into a leadership team that buyers believe in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="fractional" className="py-20" style={{ backgroundColor: '#226174' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Fractional HR Director for Growth-Stage Companies
            </h2>

            <div className="space-y-4 text-lg text-white/90 leading-relaxed">
              <p>
                Not everyone is ready for exit preparation. Many clients will start with fractional HR support 2-3 years before considering a sale.
              </p>

              <p className="font-semibold text-white">
                As your fractional HR Director, I provide:
              </p>

              <ul className="space-y-2 ml-6">
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>Strategic people planning aligned with business goals</span>
                </li>
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>Leadership and management development</span>
                </li>
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>Organisational design and restructuring</span>
                </li>
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>Employee engagement and culture initiatives</span>
                </li>
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>HR compliance and risk management</span>
                </li>
                <li className="flex items-start space-x-2">
                  <ArrowRight className="w-5 h-5 flex-shrink-0 mt-1 text-white" />
                  <span>Recruitment strategy and talent retention</span>
                </li>
              </ul>

              <p>
                Many businesses discover that building strong leadership infrastructure isn't just exit preparation - it's how you create a business that can scale, adapt, and ultimately thrive with or without you.
              </p>

              <p className="font-semibold text-white">
                Typical engagement: 2-4 days/month for fractional HR services
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              Who I work with: £5M+ businesses in Professional Services, SaaS, Recruitment & Financial Services
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#3D5A80' }}>
              I specialise in working with founders of established, profitable businesses (£5M+ revenue, 50+ employees) in sectors where people are the primary asset:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {sectors.map((sector, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#FF6B6B' }}
                >
                  <sector.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#1D2D44' }}>
                  {sector.title}
                </h3>
                <p style={{ color: '#3D5A80' }}>
                  {sector.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg font-semibold" style={{ color: '#1D2D44' }}>
              Based in Essex, working UK-wide with hybrid delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1D2D44' }}>
              Why founders trust me with their exit preparation
            </h2>

            <div className="space-y-3 text-lg">
              {[
                '17 years board-level HR experience with growing SMEs in regulated industries',
                'Masters degree in Human Resource Management',
                'Level 7 CIPD qualified (Advanced level HR Professional)',
                'Henley Business School trained and EMCC accredited- Teams & Systemic, and Executive Coaching qualifications',
                'Deep understanding of PE and strategic buyer due diligence processes',
                'Track record building leadership teams in professional services, SaaS, recruitment, and financial services',
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: '#FF6B6B' }} />
                  <span style={{ color: '#3D5A80' }}>{item}</span>
                </div>
              ))}
            </div>

            <div
              className="mt-8 p-8 rounded-2xl"
              style={{ backgroundColor: '#FFF8F3' }}
            >
              <p className="text-lg leading-relaxed" style={{ color: '#3D5A80' }}>
                But more importantly: I understand the emotional journey of exit. Letting go of something you built is hard. I help you do it with confidence, knowing you're leaving the business in capable hands - and getting the value you've earned.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#0D3B66' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Two Ways to Work Together
            </h2>
            <p className="text-xl text-white/90">
              Choose the engagement that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2" style={{ borderColor: '#FF6B6B' }}>
              <h3 className="text-2xl font-bold text-white mb-4">
                Exit Preparation Discovery Call
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                If you're 12-36 months from a planned exit and want to discuss how to position your management team for maximum value:
              </p>
              <p className="text-white/90 mb-4 font-semibold">
                Book a free 30-minute discovery call. We'll discuss:
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Your exit or investment timeline and objectives',
                  'Current state of your leadership team',
                  'What buyers in your sector will scrutinise',
                  'Whether exit preparation support makes sense',
                  'What a potential engagement could look like',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <ArrowRight className="w-5 h-5 flex-shrink-0 mt-0.5 text-white" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white/80 mb-6 italic">
                No obligation. Just clarity.
              </p>
              <a
                href="https://calendly.com/donna-donnakennedyhr/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200"
                style={{ backgroundColor: '#FF6B6B', color: 'white' }}
              >
                <span>Book Discovery Call</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2" style={{ borderColor: '#F4A261' }}>
              <h3 className="text-2xl font-bold text-white mb-4">
                Exit Readiness Audit
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Not sure if you're ready? Start with a one-time Exit Readiness Audit.
              </p>
              <div className="mb-6">
                <p className="text-white font-semibold mb-2">Investment: £5000</p>
                <p className="text-white/90">
                  <strong>Deliverable:</strong> Comprehensive assessment of your leadership team, organisational structure, and people systems from a buyer's perspective + prioritised action plan
                </p>
              </div>
              <p className="text-white/80 mb-8 italic">
                This often becomes the foundation for a longer engagement - but stands alone as a valuable planning tool.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200"
                style={{ backgroundColor: '#226174', color: 'white' }}
              >
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1D2D44' }}>
            Have Questions?
          </h2>
          <p className="text-xl mb-8 leading-relaxed" style={{ color: '#3D5A80' }}>
            Find answers to frequently asked questions about exit preparation, fractional HR services, and working with Donna Kennedy HR.
          </p>
          <Link
            to="/resources"
            onClick={() => window.scrollTo(0, 0)}
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200"
            style={{ backgroundColor: '#FF6B6B', color: 'white' }}
          >
            <span>Visit Resources & FAQs</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#226174' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Discuss Your Exit Preparation?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Let's talk about your exit timeline and how to position your management team for maximum valuation.
          </p>
          <a
            href="https://calendly.com/donna-donnakennedyhr/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-white px-10 py-5 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200 text-lg"
            style={{ backgroundColor: '#FF6B6B' }}
          >
            <span>Book Your Discovery Call</span>
            <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>
    </div>
  );
}
