export interface ServiceItem {
  id: string;
  category: 'ac' | 'appliance';
  title: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  commonIssues: string[];
  typesHandled: string[];
  estimatedTime: string;
}

export interface ProblemSymptom {
  id: string;
  title: string;
  appliance: 'Air Conditioner' | 'Refrigerator' | 'Washing Machine' | 'Geyser' | 'Microwave';
  symptom: string;
  possibleCauses: string[];
  ourAction: string;
  urgency: 'Immediate Attention' | 'Same Day Recommended' | 'Routine Maintenance';
}

export interface ServiceArea {
  zone: string;
  name: string;
  coverage: 'Full Coverage - Same Day' | 'Full Coverage';
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  serviceCategory: string;
  specificIssue: string;
  preferredDate: string;
  preferredTimeSlot: string;
  addressLocality: string;
  notes: string;
}
