import { Link } from 'react-router-dom';
import { Award, BookOpen, Heart, Lightbulb, Target, Users, ArrowRight, Shield, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const credentials = [
    {
      icon: Award,
      title: 'Masters and PG Dip in HRM',
      description: 'Advanced level 7 CIPD Strategic Human Resource Management and Level 5 Employment law qualifications',
    },
    {
      icon: BookOpen,
      title: 'Assoc CIPD',
      description: 'Member of the Chartered Institute of Personnel and Development',
    },
    {
      icon: Users,
      title: 'EMCC Accredited',
      description: 'Senior Practioner Coach accreditation',
    },
    {
      icon: Target,
      title: 'Henley Business School Trained',
      description: 'Professional Certificate in Executive Coaching and Professional Certificate in Teams and Systemic Coaching',
    },
  ];

  const experience = [
    {
      title: '17 Years in Regulated Industries',
      description: 'Deep expertise in highly regulated sectors including financial services, insurance, construction, and professional services.',
    },
    {
      title: 'Board-Level Advisory',
      description: 'Trusted advisor to leadership teams and boards on strategic people matters and organisational development.',
    },
    {
      title: '150+ Leaders Coached',
      description: 'Extensive coaching experience with senior executives, directors, and emerging leaders across multiple sectors.',
    },
    {
      title: 'M&A Support',
      description: 'Guided organisations through complex mergers, acquisitions, and restructuring with people at the center.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Human-First',
      description: "People aren't resources to be managed. They're humans with potential to be unlocked. Everything I do starts with that belief.",
    },
    {
      icon: Lightbulb,
      title: 'Commercially Savvy',
      description: "HR isn't just about being nice. It's about driving business results. I bring commercial thinking to every people decision.",
    },
    {
      icon: Target,
      title: 'Pragmatic & Real',
      description: 'Theory is great, but you need solutions that work in your business, with your team, right now. No one-size-fits-all here.',
    },
  ];

  const trustIndicators = [
    'Chartered Member CIPD',
    'EMCC Senior Practitioner Coach',
    'Professional Indemnity Insured',
    'GDPR Compliant',
    'Continued Professional Development',
    'DBS Checked',
  ];

  return (
    <div className="pt-20">
      <section
        className="py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Hi, I'm{' '}
                <span style={{ color: '#FF6B6B' }}>
                  Donna Kennedy
                </span>
              </h1>
              <div className="space-y-4 text-lg text-white/90 leading-relaxed">
                <p>
                  I started Donna Kennedy HR to help £5M+ businesses prepare for exit without the Big 4 price tag or corporate disconnect. I work with founders who want to do exit right - commercially and ethically - by building leadership teams that scale beyond them, whether for sale in 3 years or sustainable growth for the next decade. My focus is strategic HR thinking and implementation without corporate baggage or full-time cost, supporting leaders to become their best and creating workplaces where people thrive.
                </p>
                <p>
With 17+ years at board level in growing SMEs - from scale-ups to established firms - I’ve coached senior leaders, built teams from scratch, and guided organisations through acquisitions, restructures, and rapid growth. I’ve seen deals fail when businesses depend too heavily on founders, and I’ve seen valuations rise 25 - 30% when strong leadership teams and careful integration drive success.
<p>
               </p>
I work with founders 12–36 months before sale, providing fractional HR advisory and developing managers into strategic leaders that buyers compete for. I also partner with M&A and growth advisors to protect value creation post-deal. Based in Essex, I work UK-wide, specialising in professional services, recruitment, SaaS, financial services, and insurance.
</p>
                                            <p className="font-semibold text-white">
                  I'm also a working parent, fledgling sailor and holistic wellbeing enthusiast who believes business and life should work together, not against each other.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/donna-kennedy-hr-lores-28_(edited).jpg"
                  alt="Donna Kennedy - HR Professional"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-3xl opacity-20 blur-3xl" style={{ backgroundColor: '#FF6B6B' }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              Credentials & Qualifications
            </h2>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: '#3D5A80' }}>
              Qualified, experienced, and committed to ongoing professional development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {credentials.map((credential, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl hover:shadow-xl transition-all duration-300 text-center"
                style={{ backgroundColor: '#FFF8F3' }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto"
                  style={{ backgroundColor: '#FF6B6B' }}
                >
                  <credential.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#1D2D44' }}>{credential.title}</h3>
                <p className="text-sm mb-4" style={{ color: '#3D5A80' }}>{credential.description}</p>
                {credential.title === 'EMCC Accredited' && (
                  <div className="flex justify-center mt-4">
                    <img
                      src="/logos/emcc_accreditation_-_logo_-_eia_-_colour_-_clear_background_-_sp copy.png"
                      alt="EMCC Global Individual Accreditation EIA Senior Practitioner"
                      className="h-20 w-auto object-contain"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#3D5A80' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Experience That Matters
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Real-world experience supporting businesses like yours
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experience.map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <div className="flex items-start gap-4">
                  <Sparkles className="w-8 h-8 text-white flex-shrink-0" style={{ color: '#F4A261' }} />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/80 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#0D3B66' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">My Philosophy</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              The principles that guide everything I do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: '#FF6B6B' }}
                >
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-white/80 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <div
              className="p-8 sm:p-12 rounded-3xl border"
              style={{
                backgroundColor: 'rgba(244, 162, 97, 0.1)',
                borderColor: 'rgba(244, 162, 97, 0.3)'
              }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">Why I Do This</h3>
              <div className="space-y-4 text-lg text-white/90 leading-relaxed">
                <p>
                  For 17 years, I’ve helped growing businesses overcome a common challenge: founder dependency and weak leadership infrastructure. 
  </p>
                <p>
When it’s time to scale or prepare for sale, many discover their management team can’t survive due diligence - or that loyal teams need development without a clear roadmap.  
  </p>
                <p>
Founders care about two things: business value and people outcomes. Traditional HR often misses this, focusing on compliance instead of strategic leadership development and commercial value creation.
  </p>
                <p>
The truth? The best exits happen when you invest in building leadership capability within your existing team. Buyers pay 25 - 30% premiums for strong, authentic management teams.
  </p>
                <p>
And when culture integration matters as much as financials, post - deal growth follows.
  </p>
                <p>
I help £5M+ founders prepare for exit by developing leadership teams that buyers compete for. Fractional HR advisory. Strategic leadership development. Value protection post-deal.
  </p>
                <p className="font-semibold text-white">
                  If you’re planning an exit in 12–36 months and want both maximum valuation and integrity, let’s talk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              Professional Standards
            </h2>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: '#3D5A80' }}>
              You can work with me with complete confidence
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {trustIndicators.map((indicator, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-6 rounded-xl border-2"
                style={{
                  backgroundColor: '#FFF8F3',
                  borderColor: '#E5E7EB'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#FF6B6B' }}
                >
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium" style={{ color: '#1D2D44' }}>{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#226174' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's have a conversation about your business and how I can support your growth.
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
