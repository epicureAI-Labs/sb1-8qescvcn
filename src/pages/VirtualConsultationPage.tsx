import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Video, Monitor, Clock, Shield, CheckCircle, ChevronDown, ChevronRight, Wifi, MapPin, Lock, Calendar } from 'lucide-react';
import Footer from '../components/Footer';

const VirtualConsultationPage: React.FC = () => {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleBooking = () => {
    navigate('/booking', { state: { selectedDisorder: 'Virtual Consultation' } });
  };

  const faqs = [
    {
      question: "Can I talk to a thoracic surgeon before deciding on surgery?",
      answer: "Yes, absolutely. Virtual consultations are perfect for this. You can meet with me online to discuss your diagnosis, understand your surgical options, and ask questions without any commitment. I'll help you understand whether surgery is the right choice for you. These consultations give you the information you need to make confident decisions about your health."
    },
    {
      question: "How soon after diagnosis should I see a thoracic surgeon?",
      answer: "For cancer diagnoses, I recommend a consultation within two to four weeks. Virtual consultations make this easier and faster since there's no travel required. For non-urgent conditions like hyperhidrosis or pectus deformities, timing is more flexible, but earlier consultations help reduce anxiety and allow better planning. Don't wait unnecessarily when you can get answers quickly through a virtual appointment."
    },
    {
      question: "Can a thoracic surgeon see me same week for consultation?",
      answer: "Yes, I can often accommodate urgent virtual consultations within the same week, particularly for cancer diagnoses or time-sensitive surgical decisions. Virtual appointments offer more flexibility in scheduling because there's no need to coordinate travel or block out an entire day. When you contact my office, mention your urgency, and we'll prioritize your appointment accordingly."
    },
    {
      question: "What questions should I ask during a thoracic surgery consultation?",
      answer: "Ask about my experience with your specific condition, what surgical options are available including robotic and minimally invasive techniques, risks and benefits compared to alternatives, expected recovery time, and success rates. Also ask what happens if you delay or decline surgery. I encourage you to bring a written list of questions to our virtual consultation to ensure we cover everything important to you."
    },
    {
      question: "How do I know if I need a second opinion for thoracic surgery?",
      answer: "You should consider a second opinion if you have any doubts about your diagnosis or treatment plan, want to explore alternatives like robotic surgery, or simply want reassurance before a major procedure. Virtual consultations make getting a second opinion easy and convenient. I welcome second opinion requests and will provide you with a thorough, independent assessment of your case."
    },
    {
      question: "Do I need my scans for a thoracic surgery second opinion?",
      answer: "Yes, for a comprehensive evaluation I need your imaging scans (CT, MRI, X-rays), pathology reports if available, and relevant medical records. You can request these from your current provider and upload them securely through our portal before your virtual consultation. My team will guide you through the document submission process to ensure I have everything needed for your appointment."
    },
    {
      question: "What if the second opinion disagrees with my first surgeon?",
      answer: "That's perfectly normal and actually valuable. During our virtual consultation, I'll explain my assessment, why my recommendations may differ, and discuss the evidence behind each approach. You'll have two expert perspectives to consider, which helps you make a more informed decision. There's no pressure from me, only clear information to guide you toward the best choice for your health."
    },
    {
      question: "Is it rude to get a second opinion from another thoracic surgeon?",
      answer: "Not at all. Seeking a second opinion is responsible and smart, especially for major surgery. Every good surgeon understands and respects this. Virtual consultations make it even easier to get that second perspective without the awkwardness of visiting another surgeon's office. I regularly provide second opinions and believe your confidence in your treatment plan is essential for good outcomes."
    },
    {
      question: "How long does it take to get a second opinion appointment with a thoracic surgeon?",
      answer: "With virtual consultations, I can typically see you within one to two weeks, often sooner for urgent cases. Virtual appointments eliminate travel time and scheduling constraints, making it faster to connect. Once you submit your medical records, my team will arrange a consultation that fits your timeline. For cancer cases, I prioritize urgent appointments to ensure you get timely guidance."
    },
    {
      question: "Should I get a second opinion before lung cancer surgery?",
      answer: "Yes, I strongly encourage it. Lung cancer surgery is a major decision with significant implications for your health and recovery. A virtual second opinion allows you to confirm the diagnosis, explore minimally invasive or robotic surgical options, and ensure you're receiving current, evidence-based care. I specialize in advanced robotic techniques that may offer benefits you haven't discussed with your first surgeon."
    }
  ];

  const benefits = [
    {
      icon: <Clock className="h-8 w-8 text-emerald-600" />,
      title: "No Travel Required",
      description: "Consult with Dr. Habib from the comfort of your home. Save time and reduce stress by eliminating travel to appointments."
    },
    {
      icon: <Calendar className="h-8 w-8 text-emerald-600" />,
      title: "Flexible Scheduling",
      description: "Virtual consultations offer more appointment availability and can be scheduled to fit your busy life more easily than in-person visits."
    },
    {
      icon: <Shield className="h-8 w-8 text-emerald-600" />,
      title: "Expert Care Anywhere",
      description: "Access Dr. Habib's expertise regardless of your location. Perfect for patients outside Wolverhampton or with mobility concerns."
    },
    {
      icon: <Video className="h-8 w-8 text-emerald-600" />,
      title: "Same Quality Consultation",
      description: "Virtual consultations provide the same thorough evaluation, detailed explanations, and personalized treatment planning as in-person visits."
    }
  ];

  const techRequirements = [
    {
      icon: <Monitor className="h-6 w-6 text-emerald-600" />,
      title: "Device",
      description: "Computer, tablet, or smartphone with camera and microphone"
    },
    {
      icon: <Wifi className="h-6 w-6 text-emerald-600" />,
      title: "Internet",
      description: "Stable internet connection (broadband or 4G/5G mobile data)"
    },
    {
      icon: <Video className="h-6 w-6 text-emerald-600" />,
      title: "Video Platform",
      description: "Common platforms like Zoom, Microsoft Teams, or video call (instructions provided)"
    },
    {
      icon: <Lock className="h-6 w-6 text-emerald-600" />,
      title: "Privacy",
      description: "Quiet, private space for your confidential medical consultation"
    }
  ];

  const consultationTypes = [
    {
      title: "Initial Consultation",
      description: "First-time discussion about your symptoms, diagnosis, and treatment options. Perfect for exploring whether surgery is right for you.",
      duration: "30-45 minutes"
    },
    {
      title: "Second Opinion",
      description: "Independent expert review of your diagnosis and surgical recommendations from another healthcare provider.",
      duration: "30-45 minutes"
    },
    {
      title: "Pre-Surgical Planning",
      description: "Detailed discussion about upcoming surgery, what to expect, recovery timeline, and preparation steps.",
      duration: "20-30 minutes"
    },
    {
      title: "Follow-Up Consultation",
      description: "Post-surgical check-ins or monitoring of your condition if surgery has been delayed or declined.",
      duration: "15-20 minutes"
    }
  ];

  const preparationSteps = [
    "Gather all relevant medical records, imaging scans, and test results",
    "Upload documents securely to our patient portal before your appointment",
    "Write down your questions and concerns to discuss during the consultation",
    "Ensure your device camera and microphone are working properly",
    "Test your internet connection and video platform ahead of time",
    "Find a quiet, private space where you won't be interrupted",
    "Have a notepad ready to take notes during the consultation",
    "Consider having a family member join you for support if desired"
  ];

  return (
    <main className="pt-16 min-h-screen bg-white">
      <Helmet>
        <title>Virtual Consultation with Cardiothoracic Surgeon | Dr. Ahmed Habib | Online Chest Surgery Consultation UK</title>
        <meta name="description" content="Book a virtual consultation with Dr. Ahmed Habib, expert cardiothoracic and thoracic surgeon. Online video consultations for chest surgery, lung surgery, and thoracic conditions. Serving Wolverhampton and across the UK." />
        <meta name="keywords" content="virtual consultation cardiothoracic surgeon, online thoracic surgeon consultation, video consultation chest surgery, remote lung surgery consultation, telemedicine thoracic surgery, Wolverhampton cardiothoracic surgeon online" />
        <link rel="canonical" href="https://ahmedhabib.co.uk/virtual-consultation" />
        <meta property="og:title" content="Virtual Consultation with Cardiothoracic Surgeon | Dr. Ahmed Habib" />
        <meta property="og:description" content="Expert online consultations for thoracic and cardiothoracic surgery. Convenient video appointments from home." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahmedhabib.co.uk/virtual-consultation" />
      </Helmet>

      <section className="bg-gradient-to-br from-slate-50 to-emerald-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Video className="inline h-4 w-4 mr-2" />
              Now Offering Virtual Consultations
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Virtual Consultation with Cardiothoracic Surgeon
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Expert thoracic surgery consultations from the comfort of your home with Dr. Ahmed Habib
            </p>
            <button
              onClick={handleBooking}
              className="border-2 border-emerald-600 bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 hover:border-emerald-700 transition-all duration-300 text-lg"
            >
              Schedule Virtual Consultation
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
            What is a Virtual Consultation?
          </h2>
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              A virtual consultation is a secure video appointment that allows you to meet with Dr. Ahmed Habib remotely, without traveling to his office. Using video conferencing technology, you can discuss your symptoms, review your medical imaging, receive expert diagnostic assessments, and explore treatment options, all from the comfort and convenience of your own home.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              Virtual consultations are ideal for initial evaluations, second opinions, pre-surgical planning discussions, and follow-up appointments. Dr. Habib provides the same thorough, compassionate care through virtual consultations as he does in person, ensuring you receive expert guidance for your thoracic surgery needs regardless of your location.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Whether you live far from Wolverhampton, have mobility challenges, or simply prefer the convenience of online consultations, virtual appointments make it easier than ever to access world-class cardiothoracic surgical expertise.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Benefits of Virtual Consultations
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
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            What You Need for Your Virtual Consultation
          </h2>
          <p className="text-lg text-slate-600 text-center mb-10 max-w-3xl mx-auto">
            Virtual consultations are simple and accessible. Here's what you'll need:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techRequirements.map((req, index) => (
              <div key={index} className="bg-slate-50 rounded-lg p-6 text-center hover:bg-emerald-50 transition-colors">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-md">
                  {req.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{req.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{req.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-slate-600 italic">
              Don't worry if you're not tech-savvy. Our team will provide step-by-step instructions and technical support to ensure your consultation goes smoothly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Types of Virtual Consultations Available
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {consultationTypes.map((type, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-slate-800">{type.title}</h3>
                  <span className="bg-emerald-100 text-emerald-700 text-sm px-3 py-1 rounded-full font-medium whitespace-nowrap ml-4">
                    {type.duration}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Preparing for Your Virtual Consultation
          </h2>
          <div className="bg-slate-50 rounded-xl shadow-md p-8">
            <p className="text-lg text-slate-700 mb-6">
              To make the most of your virtual consultation with Dr. Habib, follow these preparation steps:
            </p>
            <ul className="space-y-4">
              {preparationSteps.map((step, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-slate-700 leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 bg-emerald-50 rounded-lg p-6 border border-emerald-200">
              <h4 className="font-semibold text-slate-800 mb-2 flex items-center">
                <Clock className="h-5 w-5 text-emerald-600 mr-2" />
                Timing Tip
              </h4>
              <p className="text-slate-700">
                Log in 5-10 minutes early to ensure your technology is working properly. This buffer time helps prevent delays and ensures we maximize your consultation time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            What to Expect During Your Virtual Consultation
          </h2>
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">Before the Appointment</h3>
                <p className="text-slate-700 leading-relaxed">
                  You'll receive a secure video link and instructions via email. Our team will contact you to confirm your appointment details and ensure you have everything you need.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">During the Consultation</h3>
                <p className="text-slate-700 leading-relaxed mb-3">
                  Dr. Habib will review your medical history, discuss your symptoms and concerns, examine any imaging or test results you've provided, and explain your diagnosis and treatment options in clear, understandable terms. You'll have ample time to ask questions.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">After the Appointment</h3>
                <p className="text-slate-700 leading-relaxed">
                  You'll receive a written summary of the consultation, including Dr. Habib's recommendations and next steps. If further in-person evaluation or surgery is recommended, our team will help coordinate scheduling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
            Virtual Consultations: Available Across the UK and Beyond
          </h2>
          <div className="bg-gradient-to-br from-emerald-50 to-slate-50 rounded-xl shadow-md p-8">
            <div className="flex items-start mb-6">
              <MapPin className="h-8 w-8 text-emerald-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">No Geographic Limits</h3>
                <p className="text-slate-700 leading-relaxed mb-4">
                  While Dr. Habib is based in Wolverhampton and performs surgeries at New Cross Hospital, virtual consultations allow patients from anywhere in the UK and internationally to access his expertise. Whether you're in London, Scotland, Wales, or overseas, you can benefit from a thorough evaluation and expert surgical guidance.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Virtual consultations are particularly valuable for patients who live far from specialized thoracic surgery centers, have mobility limitations, or want to explore their options before committing to travel for in-person evaluation or surgery.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200">
              <p className="text-slate-700">
                <strong>Note:</strong> If surgery is recommended and you choose to proceed, you'll need to visit Dr. Habib's surgical facility in Wolverhampton for the procedure and immediate follow-up care. Virtual consultations can then resume for long-term post-operative monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Your Privacy and Security
          </h2>
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-start mb-6">
              <Lock className="h-8 w-8 text-emerald-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">Secure and Confidential</h3>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Your virtual consultation is conducted using secure, encrypted video conferencing platforms that comply with UK medical privacy regulations and GDPR. All your medical information, discussions, and records are kept strictly confidential.
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">End-to-end encrypted video connections</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">GDPR-compliant data handling and storage</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">Secure document upload portal for medical records</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" />
                <span className="text-slate-700">Protected health information maintained according to medical standards</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Virtual vs In-Person Consultations
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-slate-700 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-left font-semibold">Virtual Consultation</th>
                  <th className="px-6 py-4 text-left font-semibold">In-Person Consultation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Location</td>
                  <td className="px-6 py-4 text-slate-700">From your home</td>
                  <td className="px-6 py-4 text-slate-700">Wolverhampton office</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Travel Time</td>
                  <td className="px-6 py-4 text-slate-700">None required</td>
                  <td className="px-6 py-4 text-slate-700">Depends on distance</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Best For</td>
                  <td className="px-6 py-4 text-slate-700">Initial consultations, second opinions, follow-ups</td>
                  <td className="px-6 py-4 text-slate-700">Physical examinations, pre-surgery assessments</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Consultation Quality</td>
                  <td className="px-6 py-4 text-slate-700">Same expert guidance and care</td>
                  <td className="px-6 py-4 text-slate-700">Same expert guidance and care</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Scheduling Flexibility</td>
                  <td className="px-6 py-4 text-slate-700">More appointment times available</td>
                  <td className="px-6 py-4 text-slate-700">Standard office hours</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">Physical Examination</td>
                  <td className="px-6 py-4 text-slate-700">Limited (visual only)</td>
                  <td className="px-6 py-4 text-slate-700">Full physical examination available</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 text-center mt-8 italic">
            In many cases, Dr. Habib can provide a complete assessment via virtual consultation. If a physical examination is necessary, he'll advise you to schedule an in-person visit.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Frequently Asked Questions About Virtual Consultations
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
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
                      {index < 4 ? 'Book your virtual consultation today' : 'Schedule your online consultation now'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-slate-700 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Schedule Your Virtual Consultation?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
            Get expert thoracic surgery guidance from anywhere. Book your convenient virtual consultation with Dr. Ahmed Habib today.
          </p>
          <button
            onClick={handleBooking}
            className="border-2 border-emerald-500 text-emerald-500 bg-transparent px-8 py-4 rounded-lg font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-300 text-lg"
          >
            Schedule Virtual Consultation Now
          </button>
          <p className="text-slate-300 mt-6">
            Questions about virtual consultations? <Link to="/booking" className="text-emerald-400 hover:text-emerald-300 underline">Contact us</Link> or book online.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default VirtualConsultationPage;
