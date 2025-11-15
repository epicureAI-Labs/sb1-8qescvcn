import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Star, Award } from 'lucide-react';

import profileImage from '../assets/imgphoto.png';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: Award, label: 'Years Experience', value: '25+' },
    { icon: Users, label: 'Surgeries Performed', value: '3,000+' },
    { icon: Star, label: 'Verified Patient Rating', value: '5/5' },
  ];

  const handleBookConsultation = () => {
    navigate('/booking');
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: '#a58654' }}>
      {/* Blurred background overlay */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Mobile Layout */}
        <div className="block lg:hidden text-center">
        {/* Profile Image - Mobile */}
        <div className="mb-8">
          <img
            src={profileImage}
            alt="Dr. Ahmed Habib"
            className="
              w-32 h-32 rounded-full object-cover mx-auto shadow-lg border-4 border-white
              transition-transform duration-300 ease-in-out
              translate-y-2
            "
          />
        </div>

           
          {/* Content - Mobile */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">
              Dr. Ahmed Habib
            </h1>
            <h2 className="text-lg md:text-xl text-[#2C3E50] mb-6 font-semibold">
              Consultant Thoracic Surgeon<br/>
              Robotic Lead
             
            </h2>
            <p className="text-base text-slate-700 max-w-2xl mx-auto mb-8">
              
              M.D., M.S.c., M.R.C.S. & F.R.C.S.(CTh).
            </p>

            {/* Stats Grid - Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <stat.icon className="h-6 w-6 text-[#27AE60] mx-auto mb-2" />
                  <div className="text-xl font-bold text-[#2C3E50] mb-1">{stat.value}</div>
                  <div className="text-sm text-[#7F8C8D]">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Book Consultation Button - Mobile */}
            <div className="text-center">
              <button
                onClick={handleBookConsultation}
className="border-2 border-[#27AE60] bg-[#27AE60] text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-700 hover:border-slate-700 hover:text-white transition-all duration-300"


              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between">
          {/* Content - Desktop */}
          <div className="flex-1 pr-12">
            <h1 className="text-5xl xl:text-6xl font-bold text-[#2C3E50] mb-4">
              Dr. Ahmed Habib
            </h1>
            <h2 className="text-2xl text-[#2C3E50] mb-8 font-semibold">
               Consultant Thoracic Surgeon<br/>
               Robotic Lead
            </h2>
            <p className="text-lg text-slate-700 max-w-2xl mb-8">
              Expert in robotic chest surgery with 25+ years of experience. Specializing in minimally invasive procedures for faster recovery.
            </p>
            <p className="text-base text-slate-600 max-w-2xl mb-12">
              M.D., M.S.c., M.R.C.S. & F.R.C.S.(CTh)
            </p>

            {/* Stats Grid - Desktop */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <stat.icon className="h-8 w-8 text-[#27AE60] mx-auto mb-3" />
                  <div className="text-2xl font-bold text-[#2C3E50] mb-1 text-center">{stat.value}</div>
                  <div className="text-sm text-[#7F8C8D] text-center">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Book Consultation Button - Desktop */}
            <div className="text-left">
              <button
                onClick={handleBookConsultation}
className="border-2 border-[#27AE60] bg-[#27AE60] text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-700 hover:border-slate-700 hover:text-white transition-all duration-300"

              >
                Book Consultation
              </button>
            </div>
          </div>

          {/* Profile Image - Desktop */}
          <div className="flex-shrink-0">
            <img
              src={profileImage}
              alt="Dr. Ahmed Habib"
              className="w-80 h-80 rounded-full object-cover shadow-2xl border-8 border-white "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;