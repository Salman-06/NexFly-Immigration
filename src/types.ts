export type CurrencyCode = "USD" | "INR" | "EUR" | "SAR" | "AED" | "GBP" | "RUB" | "PLN";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateToUSD: number; // relative to USD base = 1
  flag: string;
}

export type LanguageCode = "en" | "ar" | "fr" | "es" | "nl" | "de" | "ru" | "pl";

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export interface Treatment {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullOverview: string;
  symptoms: string[];
  procedureSteps: string[];
  recoveryDays: number;
  risks: string[];
  costUSD: number; // base cost in USD
  costHomeUS: number; // comparison cost in US
  costHomeUK: number; // comparison cost in UK
  costHomeUAE: number; // comparison cost in UAE
  featuredHospitalIds: string[];
  featuredDoctorIds: string[];
  iconName: string;
  imageUrl: string;
  durationInHospital: string;
  totalStayInIndia: string;
  successRate: string;
}

export interface Hospital {
  id: string;
  name: string;
  city: string;
  state: string;
  accreditation: string[]; // e.g. ["JCI", "NABH", "NABL"]
  beds: number;
  established: number;
  rating: number;
  reviewCount: number;
  description: string;
  specialties: string[];
  facilities: string[];
  imageUrl: string;
  airportDistance: string;
  internationalLounge: boolean;
  languagesSpoken: string[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experienceYears: number;
  surgeriesCount: number;
  hospitalId: string;
  hospitalName: string;
  rating: number;
  imageUrl: string;
  languages: string[];
  bio: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  country: string;
  countryFlag: string;
  treatmentName: string;
  hospitalName: string;
  rating: number;
  comment: string;
  type: "written" | "video";
  videoUrl?: string;
  date: string;
  savingsPercentage: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: "Health Articles" | "Treatment Guides" | "Patient Stories" | "Travel Tips";
  author: string;
  readTime: string;
  publishedDate: string;
  snippet: string;
  content: string;
  imageUrl: string;
}

export interface EcosystemStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  timelineDays: string;
  actionButtonLabel?: string;
}

export interface StayOption {
  id: string;
  type: "Hotels" | "Service Apartments" | "Guest Houses";
  name: string;
  distanceToHospital: string;
  pricePerNightUSD: number;
  amenities: string[];
  rating: number;
  imageUrl: string;
}

export interface EnquiryFormState {
  patientName: string;
  email: string;
  phone: string;
  country: string;
  treatment: string;
  preferredHospital: string;
  message: string;
  documents: File[];
}

export interface PatientProfile {
  id: string;
  fullName: string;
  passportNumber: string;
  nationality: string;
  emergencyContact: string;
  medicalHistory: string;
  treatmentPlan: {
    diagnosis: string;
    recommendedProcedure: string;
    doctorName: string;
    hospitalName: string;
    estimatedCostUSD: number;
    arrivalDate: string;
    stayDuration: string;
    status: "Reviewing" | "Confirmed" | "In Progress" | "Completed";
  };
  visaStatus: "Invitation Letter Issued" | "Visa Applied" | "Visa Approved" | "In Travel";
  flightDetails: string;
  hotelBooking: string;
  invoices: Array<{ id: string; date: string; amountUSD: number; description: string; paid: boolean }>;
}
