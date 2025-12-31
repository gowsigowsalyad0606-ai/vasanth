import React from 'react';
import { Mail, ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary border-t border-accent/20 py-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 flex items-center gap-2">
              <span>&copy; {currentYear} Vasantha Kumar</span>
              <Heart size={16} className="text-accent" />
              <span>All rights reserved.</span>
            </p>
          </div>

          {/* Tagline */}
          <div className="text-center">
            <p className="gradient-text font-medium">
              Transforming ideas into compelling visual stories
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6">
            <a
              href="mailto:vasanthakumar3300@gmail.com"
              className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2"
            >
              <Mail size={16} />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a
              href="https://www.behance.net/vasanthakumarvijay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2"
            >
              <ExternalLink size={16} />
              <span className="hidden sm:inline">Behance</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
