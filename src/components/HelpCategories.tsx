import React from 'react';

const HelpCategories: React.FC = () => {
  const categories = [
    {
      
      title: 'Player Performance Queries',
      description: 'How to analyze batting/bowling stats.',
    },
    {
      
      title: 'Conditions & Impact',
      description: 'Understanding pitch and weather.',
    },
    {
      
      title: 'Learning Resources',
      description: 'Guides, notes, and FAQs on prediction methods.',
    },
    {
      
      title: 'Ask the Community',
      description: 'Get answers from experts and fellow learners.',
    },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-yellow-400 text-glow mb-6">
            Explore Popular Topics
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full glow-yellow"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="casino-card p-6 rounded-lg text-center cursor-pointer group"
            >
              <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {category.emoji}
              </div>
              <h3 className="text-xl font-bold text-yellow-400 mb-4 group-hover:text-glow transition-all duration-300">
                {category.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HelpCategories;