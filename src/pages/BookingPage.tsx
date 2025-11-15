import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, MapPin, Clock, User, Phone, Mail, MessageSquare, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { supabase } from '../config/supabase';

import { useNavigate } from 'react-router-dom';

const BookingPage: React.FC = () => {
  const location = useLocation();
  const selectedDisorder = location.state?.selectedDisorder || '';
  const expandDisorderId = location.state?.expandDisorderId || null;
   
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); 

  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    phone: '',
    consultationType: 'online' as 'online' | 'in-person',
    consultationDuration: 'first' as 'first' | 'follow-up',
    location: '',
    selectedDate: '',
    selectedTime: '',
    disorder: selectedDisorder,
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(new Set());
  const [isLoadingSlots, setIsLoadingSlots] = useState(true);
  const [expandedDisorder, setExpandedDisorder] = useState<string | null>(null);

  // Helper function to generate slot key
  const generateSlotKey = (date: string, time: string, consultationType: string, location?: string) => {
    return `${date}-${time}-${consultationType}${location ? `-${location}` : ''}`;
  };

  // Fetch existing bookings from Supabase
  const fetchBookings = async () => {
    try {
      setIsLoadingSlots(true);
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select(`
          *,
          patients (
            first_name,
            surname,
            email
          )
        `)
        .eq('status', 'pending'); // Only fetch active bookings

      if (error) throw error;

      // Convert bookings to slot keys
      const slots = new Set<string>();
      bookings?.forEach(booking => {
        const slotKey = generateSlotKey(
          booking.date,
          booking.time,
          booking.consultation_type,
          booking.consultation_type === 'in-person' ? booking.location : undefined
        );
        slots.add(slotKey);
      });

      setBookedSlots(slots);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setIsLoadingSlots(false);
    }
  };

  // Load bookings on component mount
  useEffect(() => {
    fetchBookings();
    
    // Auto-expand disorder if coming from home page
    if (selectedDisorder) {
      if (expandDisorderId) {
        setExpandedDisorder(expandDisorderId);
      }
    }
  }, [selectedDisorder, expandDisorderId]);

  const disorders = [
{
  id: 'pectus-and-brace',
  name: 'Pectus',
  title: 'Pectus Deformities',
  description: 'Pectus deformities are chest wall abnormalities affecting ribcage shape and function, often identified in childhood.',
  details: [
    'Includes various types such as pectus excavatum (sunken chest) and pectus carinatum (pigeon chest)',
    'Symptoms range from cosmetic concerns to impaired heart and lung function',
    'Treatment options include both surgical (Nuss and Ravitch procedures) and non-surgical therapies',
    'Surgery involves correction of chest shape with metal bars or reconstruction techniques',
    'Recovery requires pain management and activity restrictions, with good long-term outcomes'
  ],
  procedures: ['Nuss Procedure', 'Ravitch Procedure', 'Physiotherapy and Bracing']
},

{
  id: 'hyperhidrosis',
  name: 'Hyperhidrosis',
  title: 'Excessive Sweating Treatment',
  description: 'Hyperhidrosis causes uncontrollable sweating in areas like the palms and underarms, impacting daily life and confidence.',
  details: [
    'Primary hyperhidrosis affects specific regions such as palms, armpits, and face',
    'Robotic Selective Dorsal Sympathectomy (rSDS) is a minimally invasive surgical option targeting nerves causing excessive sweating',
    'rSDS offers high success rates with fewer side effects compared to traditional surgery',
    'Non-surgical treatments include antiperspirants, Botox, and iontophoresis but may have limited effectiveness',
    'Recovery from rSDS is typically quick with most patients resuming normal activities within a week'
  ],
  procedures: ['Robotic Selective Dorsal Sympathectomy (rSDS)', 'Botox Injections', 'Iontophoresis']
},
  {
  id: 'lung-volume-reduction-surgery',
  name: 'COPD',
  title: 'Chronic Obstructive Pulmonary Disease and Lung Volume Reduction Surgery',
  description: 'COPD is a progressive lung disease causing breathing difficulties due to airway obstruction and lung tissue damage.',
  details: [
    'COPD includes emphysema and chronic bronchitis, commonly linked to smoking or environmental exposures',
    'Lung Volume Reduction Surgery (LVRS) removes diseased, overinflated lung parts to improve breathing and lung function',
    'LVRS is usually performed via minimally invasive keyhole surgery (VATS), with an alternative bronchoscopic valve placement',
    'Surgery and valve treatments improve symptoms such as breathlessness and exercise capacity in carefully selected patients',
    'Recovery can take weeks with common post-op symptoms like cough and chest discomfort',
    'Risks include air leaks, exacerbations, and in rare cases, severe complications; mortality rate is approximately 5%',
    'Usual COPD care remains essential, including smoking cessation, medications, pulmonary rehab, and oxygen as needed'
  ],
  procedures: ['Lung Volume Reduction Surgery (LVRS)', 'Bronchoscopic Lung Volume Reduction (Zephyr Valves)', 'Lung Transplant Evaluation']
},
 {
  id: 'thymectomy',
  name: 'Myasthenia Gravis',
  title: 'Thymectomy and Myasthenia Gravis Treatment',
  description: 'Thymectomy is a surgical procedure to remove the thymus gland, often used to treat thymus tumors or improve symptoms of Myasthenia Gravis (MG).',
  details: [
    'Thymectomy removes the thymus gland and surrounding tissue to treat thymoma or reduce MG symptoms',
    'Robotic Thymectomy is the preferred minimally invasive method using small keyhole incisions',
    'Improvement in MG symptoms varies: about half of patients improve significantly, some stop medication, while a minority see no change',
    'Recovery usually takes around 2 weeks, with driving and strenuous activities restricted initially',
    'Risks include possible MG symptom flare-ups post-surgery, respiratory weakness requiring ventilatory support, and rare but serious complications',
    'Alternatives include chemotherapy, radiotherapy, or palliative care for thymus tumors, with patient choice and second opinions supported'
  ],
  procedures: ['Thymectomy', 'Robotic Thymectomy', 'Video-Assisted Thoracic Surgery (VATS)']
},

  {
  id: 'diaphragm-paralysis',
  name: 'Diaphragm Paralysis',
  title: 'Diaphragm Paralysis Repair',
  description: 'Diaphragm paralysis occurs due to phrenic nerve damage, leading to impaired breathing function and reduced lung capacity.',
  details: [
    'Can affect one side (unilateral) or both sides (bilateral) of the diaphragm',
    'Causes symptoms such as shortness of breath, especially when lying flat, fatigue, and recurrent chest infections',
    'Central Tendon Fixation (CTF) is a minimally invasive robotic surgery that fixes the diaphragm tendon to the ribs, improving breathing by optimizing function',
    'Other surgical options include phrenic nerve repair, diaphragm plication, and diaphragm pacing',
    'CTF offers quicker recovery, less pain, and long-term improvements in lung function and quality of life',
    'Risks include fluid accumulation, irregular heart rhythms, and rare complications typically minimized with expert surgeons'
  ],
  procedures: ['Central Tendon Fixation (CTF)', 'Phrenic Nerve Repair', 'Diaphragm Plication', 'Diaphragm Pacing']
}

  ];

  const toggleDisorder = (disorderId: string) => {
    setExpandedDisorder(expandedDisorder === disorderId ? null : disorderId);
  };
    // Inside your functional component:
const navigate = useNavigate();
const handleLearnMore = (procedureId: string) => {
console.log("Navigating to Procedures with ID:", procedureId);
navigate('/procedures', { state: { selectedProcedureId: procedureId } });
};

  const locations = [
    'The Harborne Hospital',
    'New cross Hospital',

  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  // Generate time slots based on consultation duration
  const generateTimeSlots = (startTime: string, endTime: string, duration: number) => {
    const slots = [];
    const start = new Date(`2000-01-01 ${startTime}`);
    const end = new Date(`2000-01-01 ${endTime}`);
    
    let current = new Date(start);
    while (current < end) {
      const timeString = current.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      });
      slots.push(timeString);
      current.setMinutes(current.getMinutes() + duration);
    }
    
    return slots;
  };

  const getOnlineTimeSlots = () => {
    const duration = formData.consultationDuration === 'first' ? 45 : 20;
    
    return {
      saturday: generateTimeSlots('09:00 AM', '12:00 PM', duration),
      friday: generateTimeSlots('02:30 PM', '06:00 PM', duration)
    };
  };

  const getInPersonTimeSlots = () => {
    const duration = formData.consultationDuration === 'first' ? 45 : 20;
    
    if (formData.location === 'The Harborne Hospital') {
      const selectedDate = new Date(formData.selectedDate);
      const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 1 = Monday, 2 = Tuesday, 4 = Thursday
      
      if (dayOfWeek === 1) { // Monday
        return generateTimeSlots('06:00 PM', '08:00 PM', duration);
      } else if (dayOfWeek === 2) { // Tuesday
        return generateTimeSlots('06:00 PM', '08:00 PM', duration);
      } else if (dayOfWeek === 4) { // Thursday
        return generateTimeSlots('04:00 PM', '08:00 PM', duration);
      } else {
        return []; // No slots available for other days
      }
    } else if (formData.location === 'New cross Hospital') {
      const selectedDate = new Date(formData.selectedDate);
      const dayOfWeek = selectedDate.getDay(); // 4 = Thursday
      
      if (dayOfWeek === 4) { // Thursday
        return generateTimeSlots('12:00 PM', '01:00 PM', duration);
      } else {
        return []; // No slots available for other days
      }
    }
    
    return []; // No location selected
  };

  const getAvailableTimeSlots = () => {
    if (formData.consultationType === 'online') {
      const onlineTimeSlots = getOnlineTimeSlots();
      const selectedDate = new Date(formData.selectedDate);
      const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 5 = Friday, 6 = Saturday
      
      if (dayOfWeek === 6) { // Saturday
        return onlineTimeSlots.saturday.filter(time => {
          const slotKey = generateSlotKey(formData.selectedDate, time, formData.consultationType);
          return !bookedSlots.has(slotKey);
        });
      } else if (dayOfWeek === 5) { // Friday
        return onlineTimeSlots.friday.filter(time => {
          const slotKey = generateSlotKey(formData.selectedDate, time, formData.consultationType);
          return !bookedSlots.has(slotKey);
        });
      } else {
        return []; // No slots available for other days
      }
    }
    
    // Filter booked slots for in-person consultations
    return getInPersonTimeSlots().filter(time => {
      const slotKey = generateSlotKey(formData.selectedDate, time, formData.consultationType, formData.location);
      return !bookedSlots.has(slotKey);
    });
  };

  const isDateAvailable = (date: string) => {
    if (formData.consultationType === 'online') {
      const selectedDate = new Date(date);
      const dayOfWeek = selectedDate.getDay();
      return dayOfWeek === 5 || dayOfWeek === 6; // Only Friday (5) and Saturday (6)
    }
    
    // For in-person consultations, check location-specific availability
    if (formData.consultationType === 'in-person') {
      const selectedDate = new Date(date);
      const dayOfWeek = selectedDate.getDay();
      
      if (formData.location === 'The Harborne Hospital') {
        return dayOfWeek === 1 || dayOfWeek === 2 || dayOfWeek === 4; // Monday, Tuesday, Thursday
      } else if (formData.location === 'New cross Hospital') {
        return dayOfWeek === 4; // Thursday only
      }
    }
    
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Reset time when date changes for online consultations
    if (name === 'selectedDate' && formData.consultationType === 'online') {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        selectedTime: '' // Reset time when date changes
      }));
      return;
    }
    
    // Reset date and time when consultation type changes
    if (name === 'consultationType') {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        selectedDate: '',
        selectedTime: ''
      }));
      return;
    }
    
    // Reset date and time when location changes
    if (name === 'location') {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        selectedDate: '',
        selectedTime: ''
      }));
      return;
    }
    
    // Reset time when consultation duration changes
    if (name === 'consultationDuration') {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        selectedTime: ''
      }));
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);

    try {
      // Generate slot key for the booking
      const slotKey = generateSlotKey(
        formData.selectedDate, 
        formData.selectedTime, 
        formData.consultationType, 
        formData.consultationType === 'in-person' ? formData.location : undefined
      );
      
      // Check if slot is already booked
      if (bookedSlots.has(slotKey)) {
        alert('This time slot has already been booked. Please select a different time.');
        setIsSubmitting(false);
        return;
      }

      // Insert patient data
      const { data: patientData, error: patientError } = await supabase
        .from('patients')
        .insert([
          {
            first_name: formData.firstName,
            surname: formData.surname,
            email: formData.email,
            phone: formData.phone,
          }
        ])
        .select()
        .single();

      if (patientError) throw patientError;

      // Insert booking data
      const { error: bookingError } = await supabase
        .from('bookings')
        .insert([
          {
            patient_id: patientData.id,
            consultation_type: formData.consultationType,
            location: formData.location,
            date: formData.selectedDate,
            time: formData.selectedTime,
            disorder: formData.disorder,
            notes: formData.notes,
          }
        ]);

      if (bookingError) throw bookingError;

      // Refresh bookings to update available slots
      await fetchBookings();

      // Send confirmation emails
      try {
        const emailResponse = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-booking-emails`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            bookingData: {
              patientName: `${formData.firstName} ${formData.surname}`,
              patientEmail: formData.email,
              consultationType: formData.consultationType,
              location: formData.location,
              date: formData.selectedDate,
              time: formData.selectedTime,
              disorder: formData.disorder,
              notes: formData.notes,
            }
          }),
        });

        if (!emailResponse.ok) {
          console.error('Failed to send confirmation emails');
        }
      } catch (emailError) {
        console.error('Error sending confirmation emails:', emailError);
        // Don't fail the booking if email sending fails
      }

      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('There was an error submitting your booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center bg-white rounded-xl shadow-lg p-8">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="h-8 w-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Booking Confirmed!</h2>
          <p className="text-slate-600 mb-6">
            Thank you for your consultation request. We'll contact you within 24 hours to confirm your appointment.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="border-2 border-[#27AE60] text-[#27AE60] bg-transparent px-6 py-3 rounded-lg hover:bg-[#27AE60] hover:text-white transition-all duration-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    ); 
  }

  return (
    <main className="pt-16 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Book a Thoracic Surgery Consultation
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Schedule your consultation with Dr. Ahmed Habib for expert thoracic care
          </p>
        </header>

        {/* Disorder Information Section */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-8" aria-labelledby="treatments-info-heading">
          <div className="text-center mb-8">
            <h2 id="treatments-info-heading" className="text-3xl font-bold text-slate-800 mb-4">
              Specialized Treatments
            </h2>
            <p className="text-lg text-slate-600">
              Learn more about our specialized thoracic treatments before booking your consultation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {disorders.map((disorder) => (
              <button
                key={disorder.id}
                onClick={() => toggleDisorder(disorder.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-300 text-center ${
                  expandedDisorder === disorder.id
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-600'
                }`}
                aria-expanded={expandedDisorder === disorder.id}
                aria-controls={`disorder-details-${disorder.id}`}
              >
                <div className="font-semibold text-sm">{disorder.name}</div>
                <div className="mt-2">
                  {expandedDisorder === disorder.id ? (
                    <ChevronUp className="h-4 w-4 mx-auto" />
                  ) : (
                    <ChevronDown className="h-4 w-4 mx-auto" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Expanded Disorder Details */}
          {expandedDisorder && (
            <div 
              id={`disorder-details-${expandedDisorder}`}
              className="bg-slate-50 rounded-xl p-6 animate-in slide-in-from-top duration-300"
              role="region"
              aria-labelledby={`disorder-title-${expandedDisorder}`}
            >
              {disorders
                .filter(disorder => disorder.id === expandedDisorder)
                .map(disorder => (
                  <div key={disorder.id}>
                    <h3 id={`disorder-title-${disorder.id}`} className="text-2xl font-bold text-slate-800 mb-4">
                      {disorder.title}
                    </h3>
                    <p className="text-lg text-slate-700 mb-6">
                      {disorder.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-3">
                          Key Information
                        </h4>
                        <ul className="space-y-2">
                          {disorder.details.map((detail, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-slate-700">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800 mb-3">
                          Available Procedures
                        </h4>
                        <ul className="space-y-2">
                          {disorder.procedures.map((procedure, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-slate-700">{procedure}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button
                        onClick={() => handleLearnMore(disorder.id)}
                        className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-300"
                      >
                        Learn More
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8" aria-labelledby="booking-form-heading">
          <h2 id="booking-form-heading" className="sr-only">Consultation Booking Form</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <fieldset>
              <legend className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                <User className="h-6 w-6 mr-2 text-emerald-600" />
                Personal Information
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Surname *
                  </label>
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            </fieldset>

            {/* Consultation Type */}
            <fieldset>
              <legend className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                <MessageSquare className="h-6 w-6 mr-2 text-emerald-600" />
                Consultation Type
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="consultationType"
                    value="online"
                    checked={formData.consultationType === 'online'}
                    onChange={handleInputChange}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium text-slate-800">Online Consultation</div>
                    <div className="text-sm text-slate-600">Video call consultation</div>
                  </div>
                </label>
                <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="consultationType"
                    value="in-person"
                    checked={formData.consultationType === 'in-person'}
                    onChange={handleInputChange}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium text-slate-800">In-Person Consultation</div>
                    <div className="text-sm text-slate-600">Face-to-face consultation</div>
                  </div>
                </label>
              </div>
            </fieldset>

            {/* Consultation Duration */}
            <fieldset>
              <legend className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                <Clock className="h-6 w-6 mr-2 text-emerald-600" />
                Consultation Duration
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="consultationDuration"
                    value="first"
                    checked={formData.consultationDuration === 'first'}
                    onChange={handleInputChange}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium text-slate-800">First Consultation</div>
                    <div className="text-sm text-slate-600">45 minutes duration</div>
                  </div>
                </label>
                <label className="flex items-center p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="consultationDuration"
                    value="follow-up"
                    checked={formData.consultationDuration === 'follow-up'}
                    onChange={handleInputChange}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium text-slate-800">Follow-up Consultation</div>
                    <div className="text-sm text-slate-600">20 minutes duration</div>
                  </div>
                </label>
              </div>
            </fieldset>

            {/* Location */}
            {formData.consultationType === 'in-person' && (
              <fieldset>
                <legend className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                  <MapPin className="h-6 w-6 mr-2 text-emerald-600" />
                  Location
                </legend>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select a location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </fieldset>
            )}

            {/* Date and Time */}
            <fieldset>
              <legend className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                <Calendar className="h-6 w-6 mr-2 text-emerald-600" />
                Date & Time
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Preferred Date *
                  </label>
                  {formData.consultationType === 'online' && (
                    <p className="text-sm text-slate-600 mb-2">
                      Online consultations are available on Fridays and Saturdays only
                    </p>
                  )}
                  <input
                    type="date"
                    name="selectedDate"
                    value={formData.selectedDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                  {formData.consultationType === 'online' && formData.selectedDate && !isDateAvailable(formData.selectedDate) && (
                    <p className="text-sm text-red-600 mt-1">
                      Please select a Friday or Saturday for online consultations
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Preferred Time *
                    {isLoadingSlots && (
                      <span className="text-sm text-blue-600 ml-2">(Loading available slots...)</span>
                    )}
                  </label>
                  {formData.consultationType === 'online' && (
                    <p className="text-sm text-slate-600 mb-2">
                      Friday: 2:30 PM - 6:00 PM | Saturday: 9:00 AM - 12:00 PM 
                      ({formData.consultationDuration === 'first' ? '45' : '20'} min slots)
                    </p>
                  )}
                  {formData.consultationType === 'in-person' && (
                    <p className="text-sm text-slate-600 mb-2">
                      {formData.location === 'The Harborne Hospital' && 'Mon/Tue: 6:00 PM - 8:00 PM | Thu: 4:00 PM - 8:00 PM'}
                      {formData.location === 'New cross Hospital' && 'Thu: 12:00 PM - 1:00 PM'}
                      {!formData.location && 'Please select a location first'}
                      {' '}
                      ({formData.consultationDuration === 'first' ? '45' : '20'} min slots)
                    </p>
                  )}
                  <select
                    name="selectedTime"
                    value={formData.selectedTime}
                    onChange={handleInputChange}
                    required
                    disabled={isLoadingSlots}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">{isLoadingSlots ? 'Loading...' : 'Select a time'}</option>
                    {getAvailableTimeSlots().map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  {formData.consultationType === 'online' && formData.selectedDate && getAvailableTimeSlots().length === 0 && (
                    <p className="text-sm text-red-600 mt-1">
                      No time slots available for the selected date. Please choose Friday or Saturday.
                    </p>
                  )}
                  {formData.consultationType === 'in-person' && formData.selectedDate && formData.location && getAvailableTimeSlots().length === 0 && (
                    <p className="text-sm text-red-600 mt-1">
                      No time slots available for the selected date and location. 
                      {formData.location === 'The Harborne Hospital' && ' Please choose Monday, Tuesday, or Thursday.'}
                      {formData.location === 'New cross Hospital' && ' Please choose Thursday.'}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Disorder/Condition */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Condition/Disorder
              </label>
              <select
                name="disorder"
                value={formData.disorder}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="">Select a condition</option>
                <option value="Pectus Deformities">Pectus Deformities</option>
                <option value="Hyperhidrosis">Hyperhidrosis</option>
                <option value="Lung Disorders">Lung Disorders</option>
                <option value="Chest Wall Tumors">Chest Wall Tumors</option>
                <option value="Myasthenia Gravis">Myasthenia Gravis</option>
                <option value="Empyema">Empyema</option>
                <option value="Bronchoscopy">Bronchoscopy</option>
                <option value="Lung Biopsy">Lung Biopsy</option>
                <option value="Tracheal Reconstruction">Tracheal Reconstruction</option>
                <option value="Thymectomy (and Myasthenia)">Thymectomy (and Myasthenia)</option>
                <option value="Sleeve Resection">Sleeve Resection</option>
                <option value="Pneumonectomy">Pneumonectomy</option>
                <option value="Pleural Biopsy">Pleural Biopsy</option>
                <option value="Pectus + Brace">Pectus + Brace</option>
                <option value="Metastasectomy">Metastasectomy</option>
                <option value="Lung Volume Reduction Surgery">Lung Volume Reduction Surgery</option>
                <option value="Lung Wedge Resection">Lung Wedge Resection</option>
                <option value="Lobectomy and Segmentectomy">Lobectomy and Segmentectomy</option>
                <option value="Hyperhidrosis Treatment">Hyperhidrosis Treatment</option>
                <option value="Empyema (Decortication)">Empyema (Decortication)</option>
                <option value="Collapsed Lung Treatment">Collapsed Lung Treatment</option>
                <option value="Chest Wall Surgery">Chest Wall Surgery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Additional Notes
              </label>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                placeholder="Any additional information or questions..."
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="border-2 border-[#27AE60] text-[#27AE60] bg-transparent px-8 py-4 rounded-lg font-semibold hover:bg-[#27AE60] hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Book Consultation'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default BookingPage;