import { EcosystemStep, StayOption, BlogArticle, Testimonial, PatientProfile } from "../types";

export const ECOSYSTEM_STEPS: EcosystemStep[] = [
  {
    stepNumber: 1,
    title: "1. Medical Query & Document Upload",
    subtitle: "Share your condition & medical records",
    description: "Submit your medical history, MRI/CT scans, blood tests, and doctor notes securely via our encrypted portal or WhatsApp. Our medical team logs your file immediately.",
    iconName: "FileUp",
    timelineDays: "Day 1"
  },
  {
    stepNumber: 2,
    title: "2. Free Doctor Review & Opinion",
    subtitle: "Top JCI Chief Surgeons evaluate your case",
    description: "Senior department heads at Apollo, Fortis, Max, or Medanta review your reports and provide an expert opinion along with recommended surgical/non-surgical treatment options.",
    iconName: "Stethoscope",
    timelineDays: "Day 1 - 2"
  },
  {
    stepNumber: 3,
    title: "3. Transparent Cost Estimate & Itinerary",
    subtitle: "No hidden costs, detailed package breakdown",
    description: "Receive a comprehensive written estimate in your preferred currency covering hospital stay, surgeon fees, implants, room category, nursing, medications, and local stay options.",
    iconName: "Calculator",
    timelineDays: "Day 2"
  },
  {
    stepNumber: 4,
    title: "4. Tele-Consultation / Video Call",
    subtitle: "Speak directly with your treating doctor",
    description: "We schedule a direct video consultation with your primary chief surgeon to discuss your diagnosis, surgical approach, expectations, and answer all family questions.",
    iconName: "Video",
    timelineDays: "Day 3"
  },
  {
    stepNumber: 5,
    title: "5. Visa Assistance & Invitation Letter",
    subtitle: "Official hospital M-Visa invitation letter",
    description: "NexFLY Care issues the official Hospital Visa Invitation Letter required for Indian e-Medical Visa / M-Visa processing, ensuring express embassy/e-Visa approval.",
    iconName: "FileCheck",
    timelineDays: "Day 4 - 6"
  },
  {
    stepNumber: 6,
    title: "6. Travel & Accommodation Booking",
    subtitle: "Flights, guest houses, & hotel reservations",
    description: "Our travel coordinators help select convenient flight tickets, arrange wheelchair travel if needed, and book sanitized, comfortable hotels or guest houses near your hospital.",
    iconName: "PlaneTakeoff",
    timelineDays: "Day 6 - 8"
  },
  {
    stepNumber: 7,
    title: "7. Airport Welcome & VIP Reception",
    subtitle: "Personal coordinator, local SIM & currency",
    description: "Upon arrival at the airport (Delhi, Mumbai, Bangalore), your dedicated NexFLY language coordinator welcomes you with a private luxury car, local SIM card, and local currency.",
    iconName: "Car",
    timelineDays: "Arrival Day"
  },
  {
    stepNumber: 8,
    title: "8. Hospital Admission & Procedure",
    subtitle: "Priority check-in & world-class surgery",
    description: "Skip long lines with direct VIP admission to the hospital's International Patient Suite. Pre-op diagnostics are completed smoothly followed by surgery by your chief specialist.",
    iconName: "Building2",
    timelineDays: "Treatment Phase"
  },
  {
    stepNumber: 9,
    title: "9. Post-Op Recovery & Language Support",
    subtitle: "24/7 Interpreter, custom meals & care",
    description: "During your hospital and hotel recovery, your language coordinator (Arabic/French/Russian/Spanish) remains at your side. Custom Halal/ethnic dietary needs are fully arranged.",
    iconName: "HeartHandshake",
    timelineDays: "Recovery Phase"
  },
  {
    stepNumber: 10,
    title: "10. Discharge, Fit-to-Fly & Follow-Up",
    subtitle: "Continuous care after you return home",
    description: "Receive full discharge summaries, translated medical records, fit-to-fly clearance, and ongoing post-op tele-consultations with your doctor after you return home.",
    iconName: "ShieldCheck",
    timelineDays: "Post-Return Care"
  }
];

export const STAY_OPTIONS: StayOption[] = [
  {
    id: "stay-taj-city",
    type: "Hotels",
    name: "Taj City Centre / Courtyard Marriott",
    distanceToHospital: "1.2 km from FMRI & Medanta Gurgaon",
    pricePerNightUSD: 95,
    amenities: ["5-Star Luxury", "Free High-Speed Wi-Fi", "International Buffet & Halal Options", "Wheelchair Accessible", "Doctor-on-Call Service"],
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "stay-fortis-suites",
    type: "Service Apartments",
    name: "NexFLY Executive Care Apartments",
    distanceToHospital: "0.5 km (Walking distance to Fortis & Max)",
    pricePerNightUSD: 45,
    amenities: ["Fully Equipped Kitchenette", "Private Washer/Dryer", "24/7 Security & Housekeeping", "Dedicated Butler", "Arabic TV Channels & High-Speed Wi-Fi"],
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "stay-medanta-guesthouse",
    type: "Guest Houses",
    name: "Medanta Green Leaf International Residency",
    distanceToHospital: "0.8 km from Medanta Medicity",
    pricePerNightUSD: 28,
    amenities: ["Budget-Friendly Clean Rooms", "In-house Chef for Soft Diets", "Free Airport Shuttle", "24/7 Nurse Visit Option", "Quiet Residential Environment"],
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    patientName: "Ahmed Al-Mansoori",
    country: "United Arab Emirates",
    countryFlag: "🇦🇪",
    treatmentName: "Heart Bypass Surgery (CABG)",
    hospitalName: "Medanta - The Medicity",
    rating: 5,
    comment: "My father needed urgent heart surgery. NexFLY Care handled our M-Visa in 24 hours and had an Arabic-speaking coordinator waiting at Delhi airport. Dr. Naresh Trehan performed a flawless surgery. We saved over $80,000 compared to Dubai private prices!",
    type: "written",
    date: "June 2026",
    savingsPercentage: 75
  },
  {
    id: "test-2",
    patientName: "Grace Wanjiku",
    country: "Kenya",
    countryFlag: "🇰🇪",
    treatmentName: "Bilateral Knee Replacement",
    hospitalName: "Fortis Healthcare, Gurgaon",
    rating: 5,
    comment: "I could barely walk due to severe osteoarthritis. NexFLY Care arranged my robotic knee surgery at Fortis. The physio was remarkable—I stood on day 2! The service apartment was right next to the hospital. Forever grateful to NexFLY!",
    type: "written",
    date: "May 2026",
    savingsPercentage: 68
  },
  {
    id: "test-3",
    patientName: "Mikhail Volkov",
    country: "Russia",
    countryFlag: "🇷🇺",
    treatmentName: "CyberKnife Radiotherapy",
    hospitalName: "Max Super Speciality, Saket",
    rating: 5,
    comment: "NexFLY provided a full Russian translator, smooth hospital admission, and top oncology care at Max Saket. CyberKnife was completely non-invasive and painless. Excellent organization!",
    type: "written",
    date: "April 2026",
    savingsPercentage: 72
  }
];

export const BLOGS: BlogArticle[] = [
  {
    id: "blog-1",
    title: "Complete Guide to Indian Medical Visa (M-Visa) Requirements in 2026",
    category: "Treatment Guides",
    author: "NexFLY Immigration Legal Desk",
    readTime: "5 min read",
    publishedDate: "July 28, 2026",
    snippet: "Everything international patients need to know about Indian e-Medical Visas, M-Visa extension rules, hospital invitation letters, and medical attendant visas.",
    content: "Traveling to India for medical care is streamlined through the official Indian e-Medical Visa portal. An M-Visa is typically valid for 60 days with triple entries, allowing patients to complete treatment and follow-ups. NexFLY Immigration Consultancy assists with issuing official hospital invitation letters from JCI-accredited institutions within 12 hours.",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "blog-2",
    title: "Why India is the #1 Destination for Organ Transplants & Cardiac Care",
    category: "Health Articles",
    author: "Dr. Medical Advisory Team",
    readTime: "6 min read",
    publishedDate: "July 15, 2026",
    snippet: "Analyzing clinical outcome metrics, JCI accreditation standards, zero waiting list times, and up to 80% cost advantages in top Indian hospitals.",
    content: "Indian surgeons perform over 30,000 cardiac procedures and thousands of liver and kidney transplants annually with success rates matching or surpassing Western institutions (98%+). Combined with state-of-the-art robotic suites, ICUs, and affordable package pricing, India remains the global choice for complex surgeries.",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "blog-3",
    title: "Patient Story: How Tariq Saved $95,000 on Robotic Knee Surgery in India",
    category: "Patient Stories",
    author: "NexFLY Patient Stories Desk",
    readTime: "4 min read",
    publishedDate: "June 30, 2026",
    snippet: "Read Tariq's journey from Dubai to Gurgaon for robotic knee replacement, including airport assistance, service apartment stay, and full recovery.",
    content: "Faced with exorbitant quotes in the UAE for bilateral robotic knee arthroplasty, Tariq connected with NexFLY Care. Within 10 days, his consultation, visa, flight, procedure at Max Hospital, and 2 weeks of rehab were completed for a fraction of the cost.",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
  }
];

export const DEMO_PATIENT_PROFILE: PatientProfile = {
  id: "PAT-98421",
  fullName: "Tariq Al-Mansoor",
  passportNumber: "N7849201A",
  nationality: "United Arab Emirates",
  emergencyContact: "+971 50 987 6543 (Brother: Rashid)",
  medicalHistory: "Diagnosed with severe Triple Vessel Coronary Artery Disease. Non-smoker, mild hypertension controlled on medication.",
  treatmentPlan: {
    diagnosis: "Severe Coronary Artery Blockage (CAD)",
    recommendedProcedure: "Off-Pump Coronary Artery Bypass (CABG)",
    doctorName: "Dr. Naresh Trehan",
    hospitalName: "Medanta - The Medicity, Gurgaon",
    estimatedCostUSD: 5500,
    arrivalDate: "2026-08-15",
    stayDuration: "12 Days",
    status: "Confirmed"
  },
  visaStatus: "Visa Approved",
  flightDetails: "Emirates EK 512 (Dubai DXB -> Delhi DEL) Arriving 14:30 IST",
  hotelBooking: "Courtyard Marriott Gurgaon (5 Mins to Medanta Hospital)",
  invoices: [
    { id: "INV-2026-01", date: "2026-08-01", amountUSD: 500, description: "Hospital Booking Deposit & Visa Processing", paid: true },
    { id: "INV-2026-02", date: "2026-08-05", amountUSD: 5000, description: "CABG Surgical Package (Includes ICU, Surgeon, Implants, 5-day Stay)", paid: false }
  ]
};
