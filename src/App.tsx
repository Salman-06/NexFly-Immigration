import React, { useState } from "react";
import { CurrencyCode, LanguageCode, Treatment } from "./types";
import { CURRENCIES } from "./data/currencies";
import { LANGUAGES, UI_STRINGS } from "./data/translations";
import { TREATMENTS } from "./data/treatments";
import { HOSPITALS } from "./data/hospitals";
import { DOCTORS } from "./data/doctors";
import { TESTIMONIALS, BLOGS } from "./data/ecosystem";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { TreatmentCard } from "./components/TreatmentCard";
import { TreatmentModal } from "./components/TreatmentModal";
import { HospitalCard } from "./components/HospitalCard";
import { DoctorCard } from "./components/DoctorCard";
import { ComparePricingCalculator } from "./components/ComparePricingCalculator";
import { PatientEcosystemTracker } from "./components/PatientEcosystemTracker";
import { VisaAndStaySupport } from "./components/VisaAndStaySupport";
import { PatientPortalModal } from "./components/PatientPortalModal";
import { AdminPortalModal } from "./components/AdminPortalModal";
import { QuoteModal } from "./components/QuoteModal";
import { ChatbotWidget } from "./components/ChatbotWidget";

import { 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Users, 
  HeartPulse, 
  PhoneCall, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  MapPin, 
  Mail, 
  Phone,
  Search,
  Filter,
  Star,
  Globe
} from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [language, setLanguage] = useState<LanguageCode>("en");

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedCity, setSelectedCity] = useState("ALL");

  // Modal States
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalTopic, setQuoteModalTopic] = useState<string | undefined>(undefined);
  const [patientPortalOpen, setPatientPortalOpen] = useState(false);
  const [adminPortalOpen, setAdminPortalOpen] = useState(false);

  const t = UI_STRINGS[language] || UI_STRINGS.en;
  const isRtl = LANGUAGES[language]?.dir === "rtl";

  const openQuoteModal = (topic?: string) => {
    setQuoteModalTopic(topic);
    setQuoteModalOpen(true);
  };

  // Filtered Lists
  const filteredTreatments = TREATMENTS.filter((item) => {
    const matchesCategory = selectedCategory === "ALL" || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredHospitals = HOSPITALS.filter((h) => {
    const matchesCity = selectedCity === "ALL" || h.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchesSearch = 
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCity && matchesSearch;
  });

  const categories = ["ALL", "Cardiology", "Orthopedics", "Organ Transplants", "Oncology", "IVF & Reproductive", "Cosmetic & Plastic", "Dental Care", "Bariatric Surgery"];

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
      
      {/* Top Header Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currency={currency}
        setCurrency={setCurrency}
        language={language}
        setLanguage={setLanguage}
        openQuoteModal={openQuoteModal}
        openPatientPortal={() => setPatientPortalOpen(true)}
        openAdminPortal={() => setAdminPortalOpen(true)}
      />

      {/* Main View Router */}
      <main>
        
        {/* VIEW 1: HOME */}
        {currentTab === "home" && (
          <div className="space-y-16">
            
            {/* Hero Section */}
            <HeroSection
              onSearch={(query) => {
                setSearchQuery(query);
                setCurrentTab("treatments");
              }}
              openQuoteModal={openQuoteModal}
              setCurrentTab={setCurrentTab}
              language={language}
            />

            {/* Quick Specialties Row */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{t.featuredSpecialtiesTitle}</h2>
                  <p className="text-xs text-slate-500">{t.featuredSpecialtiesSubtitle}</p>
                </div>
                <button
                  onClick={() => setCurrentTab("treatments")}
                  className="text-xs font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.viewAllTreatments}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {TREATMENTS.slice(0, 4).map((treatment) => (
                  <TreatmentCard
                    key={treatment.id}
                    treatment={treatment}
                    currency={currency}
                    onSelect={(t) => setSelectedTreatment(t)}
                    openQuoteModal={openQuoteModal}
                  />
                ))}
              </div>
            </section>

            {/* Compare Pricing Teaser Section */}
            <ComparePricingCalculator
              currency={currency}
              openQuoteModal={openQuoteModal}
              language={language}
            />

            {/* Patient Ecosystem Journey */}
            <PatientEcosystemTracker openQuoteModal={openQuoteModal} language={language} />

            {/* Featured Hospitals Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{t.accreditedHospitalsTitle}</h2>
                  <p className="text-xs text-slate-500">{t.accreditedHospitalsSubtitle}</p>
                </div>
                <button
                  onClick={() => setCurrentTab("hospitals")}
                  className="text-xs font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.viewAllHospitals}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {HOSPITALS.slice(0, 3).map((hospital) => (
                  <HospitalCard
                    key={hospital.id}
                    hospital={hospital}
                    openQuoteModal={openQuoteModal}
                  />
                ))}
              </div>
            </section>

            {/* Testimonials Bento Cards Section */}
            <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto space-y-10">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950 px-3.5 py-1.5 rounded-full border border-cyan-800">
                    {t.patientStoriesTag || "Patient Success Stories"}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black">{t.patientStoriesTitle || "Trusted by 10,000+ Overseas Patients"}</h2>
                  <p className="text-xs text-slate-400">{t.patientStoriesSubtitle || "Read verified reviews from patients across UAE, Kenya, USA, UK, and Russia."}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((tItem) => (
                    <div key={tItem.id} className="bg-slate-800/90 p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-xl space-y-4 flex flex-col justify-between hover:border-cyan-500/40 transition-colors">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-700">
                            <span>{tItem.countryFlag}</span>
                            <span>{tItem.country}</span>
                          </span>
                          <span className="text-amber-400 text-xs font-bold">
                            {"★".repeat(tItem.rating)}
                          </span>
                        </div>

                        <h3 className="font-bold text-base text-white">{tItem.patientName}</h3>
                        <p className="text-[11px] text-cyan-300 font-semibold">{tItem.treatmentName} • {tItem.hospitalName}</p>
                        <p className="text-xs text-slate-300 italic leading-relaxed">"{tItem.comment}"</p>
                      </div>

                      <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{tItem.date}</span>
                        <span className="bg-emerald-950/90 text-emerald-300 font-extrabold px-3 py-1 rounded-full border border-emerald-800">
                          {t.savedPct || "Saved"} {tItem.savingsPercentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: ABOUT US */}
        {currentTab === "about" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider bg-cyan-100 px-3 py-1 rounded-full">
                Company Profile
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
                {t.aboutPageTitle}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.aboutPageSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <Award className="w-8 h-8 text-cyan-600" />
                <h3 className="font-bold text-base text-slate-900">{t.missionTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.missionDesc}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <ShieldCheck className="w-8 h-8 text-cyan-600" />
                <h3 className="font-bold text-base text-slate-900">{t.whyChooseUsTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.whyChooseUsDesc}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <Globe className="w-8 h-8 text-cyan-600" />
                <h3 className="font-bold text-base text-slate-900">{t.globalDesksTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.globalDesksDesc}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: TREATMENTS */}
        {currentTab === "treatments" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl font-black text-slate-900">{t.treatmentsDirectoryTitle}</h1>
              <p className="text-sm text-slate-600">
                {t.treatmentsDirectorySubtitle}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-cyan-600 text-white shadow-xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL" ? (t.allCategories || "ALL") : cat}
                </button>
              ))}
            </div>

            {/* Treatments Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTreatments.map((treatment) => (
                <TreatmentCard
                  key={treatment.id}
                  treatment={treatment}
                  currency={currency}
                  onSelect={(tr) => setSelectedTreatment(tr)}
                  openQuoteModal={openQuoteModal}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: HOSPITALS */}
        {currentTab === "hospitals" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl font-black text-slate-900">{t.hospitalsDirectoryTitle}</h1>
              <p className="text-sm text-slate-600">
                {t.hospitalsDirectorySubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOSPITALS.map((hospital) => (
                <HospitalCard
                  key={hospital.id}
                  hospital={hospital}
                  openQuoteModal={openQuoteModal}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 5: COMPARE PRICING */}
        {currentTab === "compare" && (
          <ComparePricingCalculator
            currency={currency}
            openQuoteModal={openQuoteModal}
            language={language}
          />
        )}

        {/* VIEW 6: PATIENT ECOSYSTEM */}
        {currentTab === "ecosystem" && (
          <PatientEcosystemTracker openQuoteModal={openQuoteModal} language={language} />
        )}

        {/* VIEW 7 & 8: VISA & STAY */}
        {(currentTab === "visa" || currentTab === "stay") && (
          <VisaAndStaySupport
            currency={currency}
            openQuoteModal={openQuoteModal}
            language={language}
          />
        )}

        {/* VIEW 9: CONTACT */}
        {currentTab === "contact" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl font-black text-slate-900">{t.contactTitle}</h1>
              <p className="text-sm text-slate-600">
                {t.contactSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
                <h3 className="text-lg font-bold text-slate-900">{t.sendMessageTitle}</h3>
                <form onSubmit={(e) => { e.preventDefault(); openQuoteModal(); }} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">{t.fullNameLabel}</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">{t.emailPhoneLabel}</label>
                    <input type="text" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">{t.messageLabel}</label>
                    <textarea rows={3} placeholder="How can we assist you today?" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3" />
                  </div>
                  <button type="submit" className="w-full bg-cyan-600 text-white font-bold py-3 rounded-xl cursor-pointer">
                    {t.submitContactMsg}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-6 space-y-4 text-xs text-slate-700">
                <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4">
                  <h3 className="text-base font-bold text-cyan-300">{t.globalOfficesTitle}</h3>
                  <div className="space-y-3">
                    <p>{t.indiaHQ}</p>
                    <p>{t.uaeDesk}</p>
                    <p>{t.whatsappSupport}</p>
                    <p>{t.emailLabel}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Global Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        openQuoteModal={openQuoteModal}
        language={language}
      />

      {/* Floating AI Chatbot Assistant */}
      <ChatbotWidget openQuoteModal={openQuoteModal} />

      {/* Modals */}
      {selectedTreatment && (
        <TreatmentModal
          treatment={selectedTreatment}
          currency={currency}
          onClose={() => setSelectedTreatment(null)}
          openQuoteModal={openQuoteModal}
        />
      )}

      {quoteModalOpen && (
        <QuoteModal
          initialTreatment={quoteModalTopic}
          onClose={() => setQuoteModalOpen(false)}
        />
      )}

      {patientPortalOpen && (
        <PatientPortalModal
          currency={currency}
          onClose={() => setPatientPortalOpen(false)}
        />
      )}

      {adminPortalOpen && (
        <AdminPortalModal
          onClose={() => setAdminPortalOpen(false)}
        />
      )}

    </div>
  );
}
