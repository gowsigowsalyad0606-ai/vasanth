import React, { useState, useEffect } from 'react';
import { ExternalLink, Mail } from 'lucide-react';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = ['Graphic Designer', 'Video Editor', '2D Animator'];
  const resumePhoto = "https://customer-assets.emergentagent.com/job_07f0a896-3545-4fc0-ab8c-aa9337182863/artifacts/9fxtx3tn_WhatsApp%20Image%202025-12-18%20at%2010.01.31%20PM.jpeg";
  
  useEffect(() => {
    const currentText = roles[currentRole];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, roles]);

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center md:text-left animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Hi, I'm Vasantha Kumar
            </h1>
            <div className="text-2xl md:text-3xl text-gray-300 mb-6 h-10">
              <span>I'm a </span>
              <span className="gradient-text font-semibold">{displayText}</span>
              <span className="animate-pulse">|</span>
            </div>
            <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto md:mx-0">
              Transforming ideas into compelling visual stories
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
              <button
                onClick={() => handleNavClick('#projects')}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <ExternalLink size={18} />
                View Projects
              </button>
              <button
                onClick={() => handleNavClick('#contact')}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Mail size={18} />
                Get In Touch
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex justify-center animate-slide-up">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-accent shadow-2xl shadow-accent/20">
                <img
                  src={resumePhoto}
                  alt="Vasantha Kumar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-secondary flex items-center justify-center" style={{ display: 'none' }}>
                  <div className="text-center">
                    <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-primary">VK</span>
                    </div>
                    <p className="text-gray-400">Professional Photo</p>
                  </div>
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-accent/30 animate-pulse-slow scale-110"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
