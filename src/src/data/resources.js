import React from 'react';
import Head from 'next/head';

const CaseStudyLayout = ({ study }) => {
  // Structured Data for AI & Google
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle", // Use TechArticle or AnalysisNewsArticle for PE/Business insights
    "headline": study.title,
    "description": study.metaDescription,
    "image": study.image,
    "author": { "@type": "Organization", "name": "Your Brand Name" },
    "publisher": { "@type": "Organization", "name": "Your Brand Name" },
    "datePublished": study.date
  };

  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <Head>
        <title>{study.title} | Case Study</title>
        <meta name="description" content={study.metaDescription} />
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </Head>

      {/* --- Case Study Header --- */}
      <header className="mb-12 border-b border-gray-100 pb-8">
        <div className="flex items-center gap-2 text-[#FF6B6B] font-bold text-sm uppercase tracking-widest mb-4">
          <span>Case Study</span>
          <span>•</span>
          <time dateTime={study.date}>{study.formattedDate}</time>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          {study.title}
        </h1>
        <p className="text-xl text-gray-600 italic border-l-4 border-[#FF6B6B] pl-6">
          {study.summary}
        </p>
      </header>

      {/* --- Executive Summary (AI Snippet Optimized) --- */}
      <section className="bg-gray-50 p-8 rounded-2xl mb-12">
        <h2 className="text-xl font-bold mb-4">At a Glance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase">Challenge</h3>
            <p className="text-gray-900 font-medium">{study.challengeShort}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase">Solution</h3>
            <p className="text-gray-900 font-medium">{study.solutionShort}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase">Impact</h3>
            <p className="text-[#FF6B6B] font-bold text-lg">{study.impactShort}</p>
          </div>
        </div>
      </section>

      {/* --- Main Content --- */}
      <section className="prose prose-lg max-w-none text-gray-700 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">The Challenge</h2>
          <p>{study.fullChallenge}</p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">Our Strategic Approach</h2>
          <p>{study.fullSolution}</p>
        </div>

        <div className="bg-[#FF6B6B] bg-opacity-5 p-8 rounded-xl border border-[#FF6B6B]">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Result & Valuation Impact</h2>
          <p className="text-lg font-medium">{study.fullImpact}</p>
        </div>
      </section>

      {/* --- Sidebar/Footer for Related Internal Links --- */}
      <footer className="mt-16 pt-8 border-t">
        <h3 className="text-xl font-bold mb-6">Related Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/resources" className="p-4 border rounded hover:border-[#FF6B6B] transition-colors">
            ← Back to All Resources
          </a>
          <a href="/contact" className="p-4 bg-gray-900 text-white rounded text-center hover:bg-black transition-colors">
            Discuss Your Business Potential
          </a>
        </div>
      </footer>
    </article>
  );
};

export default CaseStudyLayout;