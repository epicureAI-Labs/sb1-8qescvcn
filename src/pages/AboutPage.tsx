import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Users, Globe } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

import profileImage from '../assets/imgphoto.png';
import qualificationImg from '../assets/IMG_3404.jpg';
import specializationImg from '../assets/IMG_webrob1.png';
import extraImg from '../assets/IMG_webtro.jpg';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-16 min-h-screen bg-white">
      <Helmet>
        <title>About Dr. Ahmed Habib | Leading Thoracic Surgeon Wolverhampton</title>
        <meta name="description" content="Meet Dr. Ahmed Habib, consultant thoracic surgeon specializing in robotic chest surgery, hyperhidrosis treatment, and pectus repair. 25+ years experience, 3000+ successful surgeries." />
        <meta name="keywords" content="thoracic surgeon, robotic surgery, chest surgery, hyperhidrosis, pectus excavatum, Wolverhampton" />
      </Helmet>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            About Dr. Ahmed Habib
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Leading thoracic surgeon providing exceptional chest surgery care with advanced robotic techniques and compassionate patient support.
          </p>
        </header>

        {/* Main Content */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16" aria-labelledby="biography-heading">
          {/* Profile Image and Bio */}
          <div>
            <div className="bg-slate-700 rounded-xl p-8 mb-8 text-white">
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
                <img
                  src={profileImage}
                  alt="Dr. Ahmed Habib, Consultant Thoracic Surgeon"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h2 id="biography-heading" className="text-2xl font-bold text-center mb-4">Dr. Ahmed Habib</h2>
              <p className="text-center text-emerald-100">Consultant Thoracic Surgeon</p>
            </div>

            <article className="prose prose-slate max-w-none">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Expert Thoracic Surgeon</h3>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Dr Ahmed Habib is a distinguished consultant thoracic surgeon based in Wolverhampton. He specializes in advanced robotic chest surgery techniques.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                His expertise includes treating hyperhidrosis (excessive sweating), pectus excavatum (sunken chest), diaphragm paralysis, and myasthenia gravis. Dr Habib sees private patients at New Cross Hospital and leads NHS care at Royal Wolverhampton NHS Trust.
              </p>

              <h4 className="text-xl font-semibold text-slate-800 mb-3">Medical Education and Training</h4>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Dr Habib graduated with honours from Ain Shams University. He was selected for the highly competitive field of cardio-thoracic surgery.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                His qualifications include MBBCh, MSc in General Surgery, MD, MRCS, and FRCS. He completed advanced fellowships in Cairo and at leading NHS centres in London, Birmingham, and Hull.
              </p>

              <h4 className="text-xl font-semibold text-slate-800 mb-3">Pioneering Robotic Surgery Innovation</h4>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                In 2019, Dr Habib established the West Midlands' first Robotic Thoracic Surgery Centre at New Cross Hospital. This centre gained international recognition for innovative robotic procedures.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                The centre continued to perform life-saving surgeries even during the pandemic, demonstrating exceptional commitment to patient care.
              </p>

              <h4 className="text-xl font-semibold text-slate-800 mb-3">Clinical Research and Innovation</h4>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Dr Habib leads the nationwide RESPECT Trial for pectus excavatum treatment. His work helped New Cross Hospital become one of only nine UK centres selected for this specialized surgery.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                He has developed novel robotic techniques for phrenic nerve injuries. These innovations have earned national recognition and publication in leading medical journals.
              </p>

              <h4 className="text-xl font-semibold text-slate-800 mb-3">Patient-Centered Care Philosophy</h4>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                Dr Habib focuses on surgical innovation and patient well-being. He continuously improves thoracic care standards. His patients experience faster recovery, less pain, and quicker return to normal activities.
              </p>
            </article>
          </div>

          {/* Images with descriptions stacked vertically */}
          <div className="space-y-12 flex flex-col items-center">
            <div className="text-center">
              <img
                src={qualificationImg}
                alt="Dr. Ahmed Habib at ESTS 2025 medical conference"
                className="max-w-xs rounded-xl shadow-lg mx-auto"
              />
              <p className="mt-4 text-slate-700 text-base  italic">
                {'ESTS 2025'}
              </p>
            </div>

            <div className="text-center">
              <img
                src={specializationImg}
                alt="Dr. Ahmed Habib with robotic surgery equipment at thoracic surgery center"
                className="max-w-xs rounded-xl shadow-lg mx-auto"
              />
              <p className="mt-4 text-slate-700 text-base italic max-w-xs">
                {'Dr. Habib established the First Thoracic Robotic Centre in the West Midlands in 2019'}
              </p>
            </div>

            <div className="text-center">
              <img
                src={extraImg}
                alt="Dr. Ahmed Habib medical publication and surgical technique demonstration"
                className="max-w-xs h-80 rounded-xl shadow-lg mx-auto"
              />
              <p className="mt-4 text-slate-700 text-base italic">
                {'MMCTS Video Publication of the novel technique'}
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" aria-labelledby="statistics-heading">
          <h2 id="statistics-heading" className="sr-only">Dr. Ahmed Habib's Medical Practice Statistics</h2>
          <div className="text-center bg-emerald-50 rounded-xl p-8">
            <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-2">3,000+</div>
            <div className="text-slate-600">Successful Surgeries</div>
          </div>

          <div className="text-center bg-emerald-50 rounded-xl p-8">
            <Globe className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-2">25+</div>
            <div className="text-slate-600">Years Experience</div>
          </div>

          <div className="text-center bg-emerald-50 rounded-xl p-8">
            <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <div className="text-3xl font-bold text-slate-800 mb-2">5/5</div>
            <div className="text-slate-600">Verified Patient Review</div>
          </div>
        </section>

        {/* Call to Action */}
        <section
          className="text-center rounded-xl p-12 text-white bg-slate-700" 
          aria-labelledby="cta-heading"
        >
          <h2 id="cta-heading" className="text-3xl font-bold mb-4">Ready to Schedule Your Consultation?</h2>
          <p className="text-xl mb-8 text-emerald-100">
            Take the first step towards better health with expert thoracic care
          </p>
          <Link to="/booking">
            <button className="border-2 border-[#27AE60] text-[#27AE60] bg-transparent px-6 py-3 rounded-lg font-semibold hover:bg-[#27AE60] hover:text-white transition-all duration-300">
              Book Now
            </button>
          </Link> 
        </section>
      </div>
    </main>
    
  );
};

export default AboutPage;
