import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Droplets, Settings, Snowflake, Zap, Users } from 'lucide-react';
import lungIcon from '../assets/lungicon3.png';
import copdIcon from '../assets/files_2893488-1753349500464-lungCOPD.png';
// Make sure Animate.css is imported for fade animations
import 'animate.css/animate.min.css';

const DisorderGrid = () => {
  const navigate = useNavigate();
  const gridRef = useRef(null);

  const disorders = [
    { icon: Zap, title: 'Pectus', color: 'from-amber-500 to-orange-600' },
    { icon: Droplets, title: 'Hyperhidrosis', color: 'from-blue-500 to-cyan-600' },
    { icon: Heart, title: 'COPD', color: 'from-emerald-500 to-teal-600' },
    { icon: Snowflake, title: 'Myasthenia Gravis', color: 'from-purple-500 to-indigo-600' },
    { icon: Users, title: 'Diaphragm Paralysis', color: 'from-rose-500 to-pink-600' },
    { icon: Settings, title: 'Other Procedures', color: 'from-red-500 to-rose-600' }, // fixed typo
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -10% 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target;
        if (entry.isIntersecting) {
          element.classList.remove('animate__fadeOut', 'opacity-0');
          element.classList.add('animate__animated', 'animate__fadeIn', 'opacity-100');
        } else {
          element.classList.remove('animate__fadeIn', 'opacity-100');
          element.classList.add('animate__animated', 'animate__fadeOut', 'opacity-0');
        }
      });
    }, observerOptions);

    if (gridRef.current) {
      const gridItems = gridRef.current.querySelectorAll('.disorder-item');
      gridItems.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  const handleDisorderClick = (disorder) => {
    if (disorder === 'Other Procedures') {
      navigate('/procedures');
    } else {
      // Map disorder names to their corresponding IDs in the booking page
      const disorderMap = {
        'Pectus': 'pectus-and-brace',
        'Hyperhidrosis': 'hyperhidrosis',
        'COPD': 'lung-volume-reduction-surgery',
        'Myasthenia Gravis': 'thymectomy',
        'Diaphragm Paralysis': 'diaphragm-paralysis'
      };
      const disorderId = disorderMap[disorder];
      navigate('/booking', { 
        state: { 
          selectedDisorder: disorder,
          expandDisorderId: disorderId
        } 
      });
    }
  };

  return (
    <section className="py-20 bg-white" aria-labelledby="treatments-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="treatments-heading" className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Specialized Thoracic Surgery Treatments</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We provide expert care for chest and lung conditions. Our treatments use the latest robotic surgical techniques for better outcomes.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {disorders.map(({ icon: Icon, title, color }, index) => (
            <div
              key={index}
              onClick={() => handleDisorderClick(title)}
              className="disorder-item group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden hover:scale-105 opacity-0"
              style={{ willChange: 'opacity, transform' }}
              role="button"
              tabIndex={0}
              aria-label={`Learn more about ${title} treatment`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              <div className="p-6">
                {title === 'Pectus' ? (
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6">
                    <img src={lungIcon} alt="Pectus deformity treatment icon" className="w-13 h-13 object-contain" />
                  </div>
                ) : title === 'COPD' ? (
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6">
                    <img src={copdIcon} alt="COPD lung volume reduction surgery icon" className="w-13 h-13 object-contain" /> 
                  </div>
                ) : (
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${color} mb-6`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                )}

                <h3 className="text-xl font-semibold text-slate-800 mb-3 group-hover:text-emerald-600 transition-colors">
                  {title}
                </h3>

                {/* If description is used, add it to disorders or remove this paragraph */}
                {/* <p className="text-slate-600 mb-4">{description}</p> */}

                <div className="text-emerald-600 font-medium group-hover:text-emerald-700 transition-colors">
                  Learn More & Book →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DisorderGrid;
