import React from 'react';
import { Stethoscope, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-700 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left side - Logo and name */}
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Stethoscope className="h-6 w-6 text-emerald-400" />
            <span className="text-lg font-semibold">Dr. Ahmed Habib</span>
          </div>

          {/* Center - Copyright */}
          <div className="text-center mb-4 md:mb-0">
            <p className="text-slate-300">© 2022 Ahmed Habib. All Rights Reserved.</p>
          </div>

          {/* Right side - Social links */}
          <div className="flex items-center space-x-4">
            <a
              href="http://www.linkedin.com/in/dr-habib-robotics"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-emerald-400 transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://www.youtube.com/channel/UCT7plfCYt3fbQbmohhVkChw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-emerald-400 transition-colors duration-300"
              aria-label="YouTube Channel"
            >
              <Youtube className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;