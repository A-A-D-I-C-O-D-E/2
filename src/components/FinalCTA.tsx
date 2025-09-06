import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-t from-black to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="casino-card p-12 rounded-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-yellow-400 text-glow mb-6">
            Need Personalized Help?
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
            Our support team and knowledge community are here to help you understand match prediction science better. Submit your question and start learning today.
          </p>
          
          <button className="neon-btn px-12 py-5 rounded-lg text-xl sm:text-2xl font-bold transition-all duration-300 hover:scale-105">
            Submit Your Query
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;