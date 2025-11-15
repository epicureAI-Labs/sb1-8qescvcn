import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FileText, CheckCircle, Clock, Shield, Video, ChevronDown, ChevronRight, Users, Award } from 'lucide-react';
import Footer from '../components/Footer';

const SecondOpinionPage: React.FC = () => {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleBooking = () => {
    navigate('/booking', { state: { selectedDisorder: 'Second Opinion Consultation' } });
  };

  const faqs = [
    {
      question: "How do I know if I need a second opinion for thoracic surgery?",
      answer: "You should consider a second opinion if you have any doubts about your diagnosis, if the recommended surgery feels too aggressive or not aggressive enough, if you want to explore alternative treatment options, or if you simply want peace of mind before a major procedure. As a thoracic surgeon with over 25 years of experience, I welcome second opinion consultations. It's your health, and making an informed decision is crucial."
    },
    {
      question: "What if the second opinion disagrees with my first surgeon?",
      answer: "Disagreement between surgeons can actually be valuable. It means you have options to consider carefully. I will explain why my recommendation differs, discuss the evidence supporting my approach, and help you understand both perspectives. My role is to provide you with comprehensive information so you can make the best decision for your specific situation. There's no pressure, only clarity."
    },
    {
      question: "Do I need my scans for a thoracic surgery second opinion?",
      answer: "Yes, I need your imaging scans (CT, MRI, or X-rays), pathology reports if you've had a biopsy, and any other relevant medical records. These allow me to thoroughly review your case and provide an accurate second opinion. You can request copies from your current healthcare provider. My team will guide you on how to securely submit these documents for review."
    },
    {
      question: "How long does it take to get a second opinion appointment with a thoracic surgeon?",
      answer: "I understand that timing matters when facing a surgical decision. For second opinion consultations, I can typically see patients within one to two weeks, depending on the urgency of your case. Urgent cases involving cancer can often be accommodated sooner. Once I review your submitted medical records, my team will arrange a consultation that fits your timeline and needs."
    },
    {
      question: "Is it rude to get a second opinion from another thoracic surgeon?",
      answer: "Absolutely not. Seeking a second opinion is a sign of being an informed, responsible patient. Any competent surgeon understands and respects this. I regularly provide second opinions, and I also encourage my own patients to seek additional perspectives if they wish. Your confidence in your treatment plan is essential for the best outcomes, and a second opinion can provide that assurance."
    },
    {
      question: "Should I get a second opinion before lung cancer surgery?",
      answer: "Yes, I strongly recommend it. Lung cancer surgery is a major decision with significant implications. A second opinion can confirm the diagnosis, validate the surgical approach, explore alternative treatments like minimally invasive or robotic techniques, and ensure you're receiving the most current, evidence-based care. I specialize in robotic thoracic surgery and can discuss options you may not have considered."
    },
    {
      question: "Can I talk to a thoracic surgeon before deciding on surgery?",
      answer: "Yes, absolutely. That's exactly what a consultation is for. You can meet with me to discuss your diagnosis, understand your options, ask questions, and explore whether surgery is the right path for you. There's no obligation to proceed with surgery after our consultation. My goal is to educate you so you feel empowered to make the best decision for your health and wellbeing."
    },
    {
      question: "What questions should I ask during a thoracic surgery consultation?",
      answer: "Ask about your surgeon's experience with your specific condition, the risks and benefits of surgery versus alternatives, what the recovery process looks like, success rates, and whether newer techniques like robotic surgery are available. Ask why this particular surgery is recommended for you, what happens if you don't have surgery, and when you need to make a decision. I encourage patients to bring written questions to ensure we address all concerns."
    },
    {
      question: "How soon after diagnosis should I see a thoracic surgeon?",
      answer: "For cancer diagnoses, I recommend seeing a thoracic surgeon within two to four weeks. This allows time to gather all necessary information while moving forward promptly. For non-urgent conditions like hyperhidrosis or pectus deformities, timing is more flexible. However, earlier consultations help you plan treatment and reduce anxiety. If you've been diagnosed recently, don't delay in scheduling a consultation."
    },
    {
      question: "Can a thoracic surgeon see me same week for consultation?",
      answer: "For urgent cases, particularly cancer diagnoses, I make every effort to accommodate same-week consultations. When you contact my office, please mention the urgency of your situation. My team will prioritize your appointment accordingly. Even for second opinions, if there's a pressing timeline for making surgical decisions, we'll work to see you as quickly as possible."
    }
  ];

  const benefits = [
    {
      icon: <Award className="h-8 w-8 text-emerald-600" />,
      title: "25+ Years of Expertise",
      description: "Benefit from over two decades of specialized thoracic surgery experience and 3,000+ successful procedures."
    },
    {
      icon: <Video className="h-8 w-8 text-emerald-600" />,
      title: "Robotic Surgery Specialist",
      description: "Established the first robotic thoracic surgery centre in the West Midlands, offering cutting-edge minimally invasive options."
    },
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      title: "Patient-Centered Care",
      description: "Receive compassionate, thorough explanations of your condition and all available treatment options tailored to your needs."
    },
    {
      icon: <Shield className="h-8 w-8 text-emerald-600" />,
      title: "Comprehensive Review",
      description: "Complete evaluation of your imaging, pathology, and medical history to provide an accurate independent assessment."
    }
  ];

  const processSteps = [
    {
      icon: <FileText className="h-10 w-10 text-emerald-600" />,
      title: "Submit Your Records",
      description: "Securely upload your medical records, imaging scans (CT, MRI, X-rays), and pathology reports through our online portal."
    },
    {
      icon: <Clock className="h-10 w-10 text-emerald-600" />,
      title: "Expert Review",
      description: "Dr. Habib personally reviews your case, examining all documentation and imaging to understand your unique situation."
    },
    {
      icon: <Video className="h-10 w-10 text-emerald-600" />,
      title: "Detailed Consultation",
      description: "Meet with Dr. Habib via video or in person to discuss findings, treatment options, and answer all your questions."
    },
    {
      icon: <CheckCircle className="h-10 w-10 text-emerald-600" />,
      title: "Clear Recommendations",
      description: "Receive a comprehensive written report with diagnostic assessment, treatment recommendations, and next steps."
    }
  ];

  const conditions = [
    "Lung Cancer Surgery",
    "Pectus Excavatum Repair",
    "Hyperhidrosis Treatment",
    "Diaphragm Paralysis",
    "Collapsed Lung (Pneumothorax)",
    "Myasthenia Gravis / Thymectomy",
    "Pleural Disease (Empyema)",
    "Chest Wall Tumors",
    "Tracheal Reconstruction",
    "Lung Volume Reduction"
  ];

  return (
    <main className="pt-16 min-h-screen bg-white">
      <Helmet>
        <title>Thoracic Surgery Second Opinion Online | Dr. Ahmed Habib | Expert Chest Surgery Consultation</title>
        <meta name="description" content="Get an expert second opinion from Dr. Ahmed Habib, leading thoracic surgeon with 25+ years experience. Online consultations for lung surgery, chest surgery, and cardiothoracic procedures. Wolverhampton, UK." />
        <meta name="keywords" content="thoracic surgery second opinion, lung surgery second opinion online, chest surgery consultation, cardiothoracic surgeon second opinion, robotic surgery consultation, lung cancer second opinion, Wolverhampton thoracic surgeon" />
        <link rel="canonical" href="https://ahmedhabib.co.uk/second-opinion-online" />
        <meta property="og:title" content="Thoracic Surgery Second Opinion Online | Dr. Ahmed Habib" />
        <meta property="og:description" content="Expert second opinion consultations for thoracic and chest surgery. 25+ years experience, 3,000+ successful surgeries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahmedhabib.co.uk/second-opinion-online" />
      </Helmet>

      <section className="bg-gradient-to-br from-slate-50 to-emerald-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Thoracic Surgery Second Opinion Online
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Get expert guidance from Dr. Ahmed Habib, a leading thoracic surgeon with over 25 years of experience and 3,000+ successful surgeries
            </p>
            <button
              onClick={handleBooking}
              className="border-2 border-emerald-600 bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 hover:border-emerald-700 transition-all duration-300 text-lg"
            >
              Request Your Second Opinion
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
            Why Seek a Second Opinion for Thoracic Surgery?
          </h2>
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              Facing thoracic or chest surgery is a significant decision that impacts your health, recovery, and quality of life. A second opinion from an experienced thoracic surgeon can provide clarity, confirm your diagnosis, explore alternative treatment options, and give you confidence in your surgical plan.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              Dr. Ahmed Habib specializes in advanced robotic and minimally invasive thoracic surgery techniques. With over 25 years of experience treating conditions ranging from lung cancer to hyperhidrosis, pectus deformities, and diaphragm paralysis, Dr. Habib provides comprehensive second opinion consultations to help patients make informed decisions about their care.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Whether you're considering surgery for the first time or have already been given a recommendation, a second opinion can validate your treatment plan or introduce you to newer, less invasive surgical options you may not have known were available.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Why Choose Dr. Habib for Your Second Opinion
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            How to Get Your Second Opinion
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={handleBooking}
              className="border-2 border-emerald-600 text-emerald-600 bg-transparent px-8 py-3 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300"
            >
              Start Your Second Opinion Process
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
            Conditions We Provide Second Opinions For
          </h2>
          <p className="text-lg text-slate-600 mb-10 text-center max-w-3xl mx-auto">
            Dr. Habib provides expert second opinions for a wide range of thoracic and chest surgery procedures
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conditions.map((condition, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 flex items-center space-x-4 hover:shadow-lg transition-shadow">
                <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{condition}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-slate-600 mb-4">Don't see your condition listed?</p>
            <Link to="/procedures" className="text-emerald-600 hover:text-emerald-700 font-semibold underline">
              View All Procedures
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Frequently Asked Questions About Second Opinions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                  aria-expanded={expandedFaq === index}
                >
                  <h3 className="text-lg font-semibold text-slate-800 pr-4">{faq.question}</h3>
                  {expandedFaq === index ? (
                    <ChevronDown className="h-5 w-5 text-slate-600 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-slate-600 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 border-t border-slate-200">
                    <p className="text-slate-700 leading-relaxed mt-4 mb-6">{faq.answer}</p>
                    <button
                      onClick={handleBooking}
                      className="text-emerald-600 hover:text-emerald-700 font-semibold underline"
                    >
                      {index < 5 ? 'Schedule your online consultation now' : 'Book your in-person second opinion visit'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            What You'll Need for Your Second Opinion
          </h2>
          <div className="bg-white rounded-xl shadow-md p-8">
            <p className="text-lg text-slate-700 mb-6">
              To provide you with the most accurate and comprehensive second opinion, please prepare the following:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">
                  <strong>Imaging Studies:</strong> CT scans, MRI scans, X-rays, or PET scans on CD/DVD or digital files
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">
                  <strong>Pathology Reports:</strong> Biopsy results and laboratory test results if available
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">
                  <strong>Medical Records:</strong> Consultation notes from your current doctor or surgeon
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">
                  <strong>Treatment Plan:</strong> The surgical recommendation you've received, if applicable
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">
                  <strong>List of Questions:</strong> Any specific concerns or questions you'd like addressed during the consultation
                </span>
              </li>
            </ul>
            <p className="text-slate-600 mt-6 italic">
              Don't worry if you don't have everything listed above. Dr. Habib's team will help guide you through the process of obtaining the necessary documents from your healthcare providers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-slate-700 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Your Expert Second Opinion?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
            Take control of your health decision with confidence. Schedule your thoracic surgery second opinion consultation with Dr. Ahmed Habib today.
          </p>
          <button
            onClick={handleBooking}
            className="border-2 border-emerald-500 text-emerald-500 bg-transparent px-8 py-4 rounded-lg font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-300 text-lg"
          >
            Request Your Second Opinion Now
          </button>
          <p className="text-slate-300 mt-6">
            Questions? Call our office or <Link to="/booking" className="text-emerald-400 hover:text-emerald-300 underline">book online</Link> for fastest service.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SecondOpinionPage;
