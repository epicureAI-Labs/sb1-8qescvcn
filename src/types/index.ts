export interface Patient {
  id: string;
  first_name: string;
  surname: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  patient_id: string;
  consultation_type: 'online' | 'in-person';
  location: string;
  date: string;
  time: string;
  disorder?: string;
}

export interface Procedure {
  id: string;
  name: string;
  description: string;
  details: string;
}

export interface Review {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  date: string;
}