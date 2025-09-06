import React from 'react';
import heroImage from '../assets/1.png'; // adjust path as per your project

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-glow">
              <span className="text-white">Sports Prediction</span>
              <br />
              <span className="text-yellow-400">Knowledge Center</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl leading-relaxed">
              Have questions about how match predictions work? Our Help Center is here to guide you with resources, FAQs, and expert-backed insights.
            </p>

            <button className="neon-btn px-8 py-4 rounded-lg text-lg sm:text-xl transition-all duration-300 hover:scale-105">
              Ask Your Question Now
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={heroImage}
              alt="Sports Prediction Illustration"
              className="w-full max-w-md lg:max-w-lg drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
