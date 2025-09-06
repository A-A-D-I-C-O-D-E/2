import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-yellow-400 text-glow mb-6">
            Your Trusted Sports Analysis Support
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
              Understanding sports predictions can feel complicated. From player form to pitch reports, many factors affect the outcome. Our Help Center is designed to provide answers to common queries, offer learning resources, and connect you with a community of enthusiasts who share the same passion.
            </p>
          </div>
        </div>
        
        {/* Stats/Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="casino-card p-8 rounded-lg text-center">
            <div className="text-4xl mb-4"></div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Player Performance Queries</h3>
            <p className="text-gray-400">How to analyze batting/bowling stats.</p>
          </div>
          
          <div className="casino-card p-8 rounded-lg text-center">
            <div className="text-4xl mb-4"></div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Conditions & Impact</h3>
            <p className="text-gray-400">Understanding pitch and weather.</p>
          </div>
          
          <div className="casino-card p-8 rounded-lg text-center">
            <div className="text-4xl mb-4"></div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Learning Resources</h3>
            <p className="text-gray-400">Guides, notes, and FAQs on prediction methods.</p>
          </div>
          
          <div className="casino-card p-8 rounded-lg text-center">
            <div className="text-4xl mb-4"></div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Ask the Community</h3>
            <p className="text-gray-400">Get answers from experts and fellow learners.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;