import React from 'react';

const Footer: React.FC = () => {
  const footerLinks = ['Topics', 'FAQ', 'Contact'];

  return (
    <footer className="bg-black border-t border-yellow-400/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Logo */}
          <h3 className="text-2xl font-bold text-yellow-400 text-glow mb-6">
            Sports Prediction Help Center
          </h3>
          
          {/* Links */}
          <div className="flex justify-center space-x-8 mb-8">
            {footerLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-400 hover:text-yellow-400 font-medium transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
          
          {/* Divider */}
          <div className="w-32 h-0.5 bg-yellow-400/50 mx-auto mb-6"></div>
          
          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            Copyright © 2025 Sports Prediction Help Center
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;