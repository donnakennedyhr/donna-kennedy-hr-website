import { Link } from 'react-router-dom';
import { ArrowRight, Users, TrendingUp, Heart, Shield, CheckCircle, Star, Sparkles, Award, Target, ClipboardCheck } from 'lucide-react';
import StickyCTA from '../components/StickyCTA';

export default function HomePage() {
  const services = [
    {
      icon: Users,
      title: 'Fractional HR Director Services',
      description: 'Strategic HR leadership without the full-time price tag. Get an experienced HR Director who understands your business challenges and drives real growth.',
      color: '#FF6B6B',
    },
    {
      icon: TrendingUp,
      title: 'Leadership Development & Coaching',
      description: 'Transform your leadership team with EMCC-accredited coaching. Build capability, confidence, and results-driven mindsets that inspire high performance.',
      color: '#F4A261',
    },
    {
      icon: Shield,
      title: 'Employment Law & Compliance',
      description: 'Stay ahead of legislation changes and protect your business. Expert guidance on complex employment law matters, from six-months unfair dismissal rights to sexual harassment prevention training.',
      color: '#E07A5F',
    },
    {
      icon: Heart,
      title: 'Exit readiness, M&A, Culture & Engagement',
      description: 'Create a workplace people actually want to be part of, and that investors buy into. Strategic culture work that drives engagement, retention, and business performance. End to end M&A support - protecting your investment and achieving your exit valuation potential.',
      color: '#3D5A80',
    },
  ];

  const testimonials = [
    {
      quote: "Donna was amazing throughout the pre and post acquisition process. She had time for everyone, was calm and efficient. She took the time to understand our concerns and to understand our culture. Because she works hard, is highly competent and a clear communicator it made it a really low stress endevour, and given that we were selling a firm we had spent 12 years building that was greatly appreciated.",
      author: 'M Davies',
      role: 'Founder',
      company: 'Recruitment Business',
    },
  {
      quote: "Donna is one of those rare people who genuinely brings out the best in others. She has such a natural ability to connect, listen, and coach in a way that helps people see things differently — and grow because of it.",
      author: 'K Rasoda',
      role: 'Director',
      company: 'Professional Services Company',
    },
    {
      quote: "Donna brought things to X4 Group that aren't that common in everyone - great energy, passion and work ethic and a very rare thing, the ability to broaden everyone's thinking and perspective on those incredibly important human, work and societal questions. Her list of advancements and progress in our business during her time with us were significant and I would suggest, unique of what she as individual could accomplish. I would wholeheartedly recommend Donna for any leader that wants to help advance their business from any people perspective.",
      author: 'P Rabey',
      role: 'CEO',
      company: 'Recruitment Business',
    },
    {
      quote: "Donna is a very experienced HR professional. She deals with complicated issues with ease and always has regard to both the commercial and human elements. She is held in high regard by people that work with her and is able to guide businesses through complex HR matters including restructuring and ER issues.",
      author: 'G Woodhouse',
      role: 'Employment Lawyer',
      company: 'Law Firm',
    },
  ];

  const benefits = [
    'Access senior HR expertise at a fraction of full-time cost',
    'Get strategic guidance that drives business growth',
    'Build a culture that attracts and retains top talent',
    'Stay compliant with ever-changing employment law',
    'Scale your team with confidence and clarity',
    'Develop leaders who inspire high performance',
    'Achieve the highest multiple possible for your business',
  ];

  const stats = [
    { number: '17+', label: 'Years HR Experience' },
    { number: '100%', label: 'Client Satisfaction' },
    { number: '25+', label: 'Businesses Supported' },
    { number: '150+', label: 'Leaders Coached' },
  ];

  return (
    <div className="pt-20">
      <StickyCTA />

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
            <div className="md:w-1/3 flex-shrink-0">
              <img
                src="/images/donna-kennedy-hr-website_lowres.jpg"
                alt="Donna Kennedy - HR Consultant & Leadership Coach"
                className="rounded-2xl shadow-xl w-full max-w-sm mx-auto"
              />
            </div>
            <div className="md:w-2/3 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
                Hi, I'm Donna Kennedy
              </h2>
              <p className="text-lg leading-relaxed mb-4" style={{ color: '#3D5A80' }}>
                I'm a Fractional People & Culture (HR) Director and EMCC-accredited leadership and team coach specialising in growth and exit preparation, and post-acquisition integration.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#3D5A80' }}>
                For over 17 years, I've helped founders build leadership teams that drive premium valuations and supported PE backed firms in de-risking deals through strategic people interventions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative py-20 lg:py-32 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 50%, #0D3B66 100%)'
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full" style={{ background: '#FF6B6B', filter: 'blur(100px)' }}></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full" style={{ background: '#F4A261', filter: 'blur(120px)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: 'rgba(255, 107, 107, 0.2)', backdropFilter: 'blur(10px)' }}>
              <Sparkles className="w-4 h-4" style={{ color: '#FF6B6B' }} />
              <span className="text-sm font-medium text-white">Launched January 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Preparing your business for sale, or integrating after acquisition?  {' '}
              <span style={{ color: '#FF6B6B' }}>
                Your leadership team determines 30% of your valuation.
              </span>
            </h1>

            <div className="max-w-7xl space-y-6">
              <p className="text-xl text-white/90 leading-relaxed">
                PE firms and strategic buyers don't just scrutinise your financials - they assess whether your business can thrive without you.
              </p>

              <p className="text-xl text-white/90 leading-relaxed">
                Can your management team scale 2x? Who's your successor? These questions determine up to 30% of deal value, yet most founders address them only months before exit. By then, the damage is done.
              </p>

              <div className="text-xl text-white/90 leading-relaxed space-y-4">
                <p>I'm Donna Kennedy, and I develop leadership teams that protect and create value across the entire deal lifecycle. </p>

                <p><strong>Founders preparing for exit</strong> – transforming existing managers into strategic leaders and setting strong people foundations in place over 12-36 months, long before you go to market. Providing full due-diligence, data room preparation and support for deal success</p>

                <p><strong>PE firms and M&A advisors</strong> – accelerating post-deal integration through systemic team coaching that surfaces the invisible dynamics blocking synergy capture</p>

                                <p><strong>Growth advisors</strong> – providing fractional HR advisory to support scale-ups and HQ flips. Leadership coaching, due-diligence, and data room preparation for businesses preparing for next round funding</p>
                
                <p>Whether you're planning an exit in 3-5 years or navigating post-close integration, book a discovery call to discuss how leadership coaching and fractional HR can de-risk your deal.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <a
                href="https://calendly.com/donna-donnakennedyhr/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                style={{ backgroundColor: '#FF6B6B' }}
              >
                <span>Book Your Discovery Call</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <Link
                to="/servicespage"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 border-2 border-white/30 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <ClipboardCheck className="w-5 h-5" />
                <span>Explore all services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              Strategic Exit Preparation and Leadership Development That Drives Growth
            </h2>
            <div className="text-xl max-w-5xl mx-auto space-y-6" style={{ color: '#3D5A80' }}>
              <p>
                As a fractional HR Director, I work with:
              </p>

              <p><strong>
                PE firms, portfolio companies, M&A advisors and corporate finance teams</strong> – to de-risk deals through people due diligence that surfaces integration challenges before they erode value, and post-close systemic team coaching that accelerates synergy capture and maintains growth 
              </p>

              <p><strong>
                Founders and leadership teams</strong> – building the strategic people foundations and leadership capability that investors look for and employees trust, whether you're preparing for next-round funding, planning an exit, or navigating post-acquisition integration
              </p>

              <p>
                I transform people risks into competitive advantages through leadership development, cultural integration, and strategic HR that meets the rigour of due diligence. 
              </p>
              
              <p><strong>Book a conversation to discuss how we might work together.</strong></p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border-t-4"
                style={{ borderTopColor: service.color }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: service.color + '20' }}
                >
                  <service.icon className="w-7 h-7" style={{ color: service.color }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#1D2D44' }}>{service.title}</h3>
                <p className="leading-relaxed" style={{ color: '#3D5A80' }}>{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center space-x-2 font-semibold hover:underline"
              style={{ color: '#FF6B6B' }}
            >
              <span>Explore all services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#226174' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Experience That Counts
            </h2>
            <p className="text-xl text-white/90">
              17 years supporting highly regulated industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/90 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Award className="w-16 h-16 text-white flex-shrink-0" />
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Qualified & Accredited
                </h3>
                <p className="text-white/90 leading-relaxed">
                  Masters in HRM, Level 7 CIPD, EMCC Accredited Senior Practitioner Coach, Henley Business School trained in Executive, Teams and Systemic Coaching. Bringing deep expertise and proven frameworks to every engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#0D3B66' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Why Fractional HR?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Growing businesses need senior HR expertise, but not necessarily a full-time hire. Get the strategic thinking and experience you need, exactly when you need it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: '#FF6B6B' }} />
                <p className="text-white/90">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services#three-phase"
              className="inline-flex items-center space-x-2 group font-semibold"
              style={{ color: '#F4A261' }}
            >
              <span>Learn more about my approach</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#1D2D44' }}>
              What Clients Say
            </h2>
            <p className="text-xl" style={{ color: '#3D5A80' }}>
              Real results from real partnerships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4"
                style={{ borderLeftColor: '#FF6B6B' }}
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#F4A261' }} />
                  ))}
                </div>
                <p className="mb-6 leading-relaxed italic" style={{ color: '#3D5A80' }}>
                  &quot;{testimonial.quote}&quot;
                </p>
                <div>
                  <p className="font-semibold" style={{ color: '#1D2D44' }}>{testimonial.author}</p>
                  <p className="text-sm" style={{ color: '#3D5A80' }}>{testimonial.role}</p>
                  <p className="text-sm" style={{ color: '#3D5A80' }}>{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{
          background: 'linear-gradient(135deg, #3D5A80 0%, #0D3B66 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-white/20">
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#FF6B6B' }}
              >
                <Target className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                  Is your leadership team scale ready?
                </h2>
                <p className="text-xl text-white/90 mb-6">
                  Book a free 30 minute discovery call to explore how leadership development could support your growth plans
                </p>
                <a
                  href="https://calendly.com/donna-donnakennedyhr/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-white px-10 py-5 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200 text-lg"
                  style={{ backgroundColor: '#FF6B6B' }}
                >
                  <span>Book a call at a time that suits you</span>
                  <ArrowRight className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#1D2D44' }}>
            Ready to transform your people strategy?
          </h2>
          <p className="text-xl mb-8" style={{ color: '#3D5A80' }}>
            Let's talk about where you are, where you want to be, and how we can get you there together.
          </p>
          <a
            href="https://calendly.com/donna-donnakennedyhr/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-white px-10 py-5 rounded-full font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-200 text-lg"
            style={{ backgroundColor: '#FF6B6B' }}
          >
            <span>Book Your Free Discovery Call</span>
            <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>
    </div>
  );
}
