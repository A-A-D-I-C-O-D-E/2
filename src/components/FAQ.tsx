import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Is this about real-money gaming?',
      answer: 'No. This platform is purely for educational purposes and knowledge-sharing.',
    },
    {
      question: 'What kind of resources will I get?',
      answer: "You'll find notes, analysis breakdowns, player insights, and match study materials.",
    },
    {
      question: 'How do I connect directly?',
      answer: "You can submit your questions through our contact form, and we'll respond with detailed guidance.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-yellow-400 text-glow mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full glow-yellow"></div>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="casino-card rounded-lg overflow-hidden"
            >
              <button
                className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-800/50 transition-all duration-300"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg sm:text-xl font-semibold text-white">
                  {faq.question}
                </span>
                <div className="text-yellow-400 ml-4 flex-shrink-0">
                  {openIndex === index ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-yellow-400/30">
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed mt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;