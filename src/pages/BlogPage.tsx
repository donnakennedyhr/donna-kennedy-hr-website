import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, ClipboardCheck, Mail, FileText } from 'lucide-react';
import { useState } from 'react';

export default function BlogPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const categories = ['All', 'HR Strategy', 'Employment Law Updates', 'Leadership', 'Culture', 'FAQs'];

  const blogPosts = [
    {
      title: 'The Employment Rights Bill 2024: What SMEs Need to Know Now',
      excerpt: 'Major employment law changes are coming in 2026. From day-one rights to flexible working reforms, here\'s what you need to prepare for and when. Don\'t get caught off guard.',
      date: 'January 2026',
      category: 'Employment Law Updates',
      readTime: '8 min read',
    },
    {
      title: 'Why Your Scale-Up Needs a Fractional HR Director (Not Another Consultant)',
      excerpt: 'The difference between HR consultants and fractional HR directors is like the difference between a decorator and an interior designer. One follows instructions, the other brings strategic vision.',
      date: 'December 2025',
      category: 'HR Strategy',
      readTime: '6 min read',
    },
    {
      title: 'The Leadership Transition Nobody Talks About: From Expert to Manager',
      excerpt: 'You were promoted because you were brilliant at your job. Now you\'re struggling because managing people requires completely different skills. Here\'s how to bridge that gap.',
      date: 'December 2025',
      category: 'Leadership',
      readTime: '7 min read',
    },
    {
      title: 'Building Culture That Actually Drives Performance in Professional Services',
      excerpt: 'Culture isn\'t perks and parties. It\'s the unwritten rules about how work gets done. Here\'s how to build a culture that actually drives performance in professional services firms.',
      date: 'November 2025',
      category: 'Culture',
      readTime: '5 min read',
    },
    {
      title: 'How to Handle a Difficult Disciplinary Without Ending Up at Tribunal',
      excerpt: 'Disciplinaries are stressful for everyone involved. Follow this step-by-step guide to handle them fairly, legally, and without losing sleep. Plus common mistakes to avoid.',
      date: 'November 2025',
      category: 'Employment Law Updates',
      readTime: '10 min read',
    },
    {
      title: 'Five Strategic Conversations Every Growing Business Must Have',
      excerpt: 'From succession and exit planning to compensation philosophy, these strategic conversations separate businesses that scale smoothly from those that hit walls. Are you having them?',
      date: 'January 2026',
      category: 'HR Strategy',
      readTime: '6 min read',
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="pt-20">
      <section
        className="py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Resources & Insights
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Practical guidance on HR strategy, employment law, leadership development, and building high-performing teams. No fluff, just useful insights you can actually apply.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#FFF8F3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-200`}
                style={
                  index === 0
                    ? { backgroundColor: '#FF6B6B', color: 'white' }
                    : { backgroundColor: 'white', color: '#3D5A80' }
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <article
                    key={index}
                    className="bg-white rounded-2xl overflow-hidden border-2 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <div className="aspect-video relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #226174 0%, #1D8178 100%)' }}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-6">
                          <FileText className="w-16 h-16 mx-auto mb-2 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm mb-3" style={{ color: '#3D5A80' }}>
                        <span className="inline-flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </span>
                        <span>{post.readTime}</span>
                      </div>

                      <span
                        className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3"
                        style={{ backgroundColor: '#FF6B6B20', color: '#FF6B6B' }}
                      >
                        {post.category}
                      </span>

                      <h2 className="text-xl font-bold mb-3 leading-tight transition-colors" style={{ color: '#1D2D44' }}>
                        {post.title}
                      </h2>

                      <p className="mb-4 leading-relaxed" style={{ color: '#3D5A80' }}>{post.excerpt}</p>

                      <button className="font-semibold inline-flex items-center space-x-2 group-hover:space-x-3 transition-all" style={{ color: '#FF6B6B' }}>
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <div
                  className="rounded-2xl p-8 text-white shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #3D5A80 0%, #0D3B66 100%)'
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: '#FF6B6B' }}
                  >
                    <ClipboardCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Employment Rights Bill Quiz</h3>
                  <p className="mb-6 text-white/90 leading-relaxed">
                    Is your business ready for the 2026 changes? Take our 5-minute quiz to find out where you stand.
                  </p>
                  <Link
                    to="/quiz"
                    className="w-full text-center block text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all duration-200 flex items-center justify-center space-x-2"
                    style={{ backgroundColor: '#FF6B6B' }}
                  >
                    <span>Take the Quiz</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                <div className="bg-white rounded-2xl p-8 border-2" style={{ borderColor: '#E5E7EB' }}>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: '#226174' }}
                  >
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: '#1D2D44' }}>Subscribe to Insights</h3>
                  <p className="mb-6 leading-relaxed" style={{ color: '#3D5A80' }}>
                    Get practical HR guidance, employment law updates, and leadership tips delivered monthly.
                  </p>
                  <form className="space-y-3" onSubmit={handleSubscribe}>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 outline-none transition-all"
                      style={{
                        borderColor: '#E5E7EB'
                      }}
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border-2 focus:ring-2 outline-none transition-all"
                      style={{
                        borderColor: '#E5E7EB'
                      }}
                    />
                    <button
                      type="submit"
                      className="w-full text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200"
                      style={{ backgroundColor: '#FF6B6B' }}
                    >
                      Subscribe
                    </button>
                  </form>
                  <p className="text-xs mt-4 text-center" style={{ color: '#3D5A80' }}>
                    No spam. Unsubscribe anytime. Your data is safe with us.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 border-2" style={{ borderColor: '#E5E7EB' }}>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#1D2D44' }}>Popular Topics</h3>
                  <ul className="space-y-3">
                    {['HR Strategy', 'Employment Law', 'Leadership', 'Culture', 'Coaching'].map(
                      (topic, index) => (
                        <li key={index}>
                          <button className="transition-colors flex items-center space-x-2 group" style={{ color: '#3D5A80' }}>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" style={{ color: '#FF6B6B' }} />
                            <span>{topic}</span>
                          </button>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div
                  className="rounded-2xl p-8 text-white"
                  style={{
                    background: 'linear-gradient(135deg, #0D3B66 0%, #1D4E89 100%)'
                  }}
                >
                  <h3 className="text-xl font-bold mb-3">Need HR Support?</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">
                    Let's talk about how I can help your business grow.
                  </p>
                  <a
                    href="https://calendly.com/donna-donnakennedyhr/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center block text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all duration-200"
                    style={{ backgroundColor: '#FF6B6B' }}
                  >
                    Book Discovery Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
