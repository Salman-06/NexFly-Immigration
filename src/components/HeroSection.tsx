import React, { useState } from "react";
import { 
  Search, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  Users, 
  Award, 
  DollarSign, 
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  HeartPulse,
  Clock,
  Globe2
} from "lucide-react";
import { CurrencyCode, LanguageCode } from "../types";
import { UI_STRINGS } from "../data/translations";

interface HeroSectionProps {
  onSearch: (query: string) => void;
  openQuoteModal: () => void;
  setCurrentTab: (tab: string) => void;
  language: LanguageCode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearch,
  openQuoteModal,
  setCurrentTab,
  language
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const t = UI_STRINGS[language] || UI_STRINGS.en;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setCurrentTab("treatments");
    }
  };

  return (
    <section className="relative bg-slate-900 text-white overflow-hidden pt-8 pb-16 lg:pb-24">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Hero Copy Bento Box */}
          <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* Bento Pill Tag */}
              <div className="inline-flex items-center gap-2 bg-cyan-950/90 border border-cyan-500/30 text-cyan-300 text-xs font-bold px-4 py-1.5 rounded-full shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.heroSubtag || "NexFLY Immigration Consultancy • Medical Tourism Vertical"}</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] font-sans">
                {t.heroHeadline || "World-Class Medical Care in India with"}{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                  {t.heroSavingsHighlight || "Up to 70% Cost Savings"}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl">
                {t.heroSubtitle}
              </p>

              {/* Quick Search Bar Bento Block */}
              <form onSubmit={handleSearchSubmit} className="bg-slate-800/90 backdrop-blur-md p-2 rounded-2xl border border-slate-700 shadow-xl max-w-2xl">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1 flex items-center">
                    <Search className="w-5 h-5 text-cyan-400 absolute left-3.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full bg-slate-900/80 text-white placeholder-slate-400 text-xs sm:text-sm pl-11 pr-4 py-3 rounded-xl border border-slate-700 focus:outline-hidden focus:border-cyan-400 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>{t.searchButton}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Popular Quick Searches */}
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-400">
                <span className="font-semibold text-slate-300">{t.popularLabel || "Popular:"}</span>
                {[
                  "Heart Bypass (CABG)",
                  "Robotic Knee Replacement",
                  "Liver Transplant",
                  "CyberKnife",
                  "IVF Package",
                  "Rhinoplasty"
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      onSearch(term);
                      setCurrentTab("treatments");
                    }}
                    className="bg-slate-800/80 hover:bg-slate-700 text-cyan-300 hover:text-white px-3 py-1 rounded-full text-[11px] font-medium transition-colors border border-slate-700/80 cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Call to Action Buttons */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-4">
              <button
                id="hero-get-quote-btn"
                onClick={openQuoteModal}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2 hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{t.getFreeQuote}</span>
              </button>

              <button
                onClick={() => setCurrentTab("compare")}
                className="bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-2xl border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
              >
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>{t.compareCostsBtn || "Compare Costs & Savings"}</span>
              </button>

              <button
                onClick={() => setCurrentTab("ecosystem")}
                className="text-cyan-400 hover:text-cyan-300 text-xs sm:text-sm font-semibold flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
              >
                <span>{t.howEcosystemBtn || "How Patient Ecosystem Works"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Bento Grid Metrics & Trust Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Bento Main Visual Feature Card */}
            <div className="bg-slate-800/90 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/80">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-cyan-950 text-cyan-400 flex items-center justify-center border border-cyan-800 shadow-inner">
                    <HeartPulse className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{t.fullTravelCare || "Full Medical Travel Care"}</h3>
                    <p className="text-xs text-slate-400">Guaranteed JCI Clinical Standards</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
                  {t.verifiedJCI || "Verified JCI"}
                </span>
              </div>

              {/* Quick Feature Checklist */}
              <div className="py-2 space-y-3 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>{t.freeDoctorReview || "Free Doctor Review:"}</strong> {t.freeDoctorReviewSub || "Get senior surgeon opinion in 24 hrs."}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>{t.visaSupportCheck || "100% Medical Visa Support:"}</strong> {t.visaSupportCheckSub || "Official hospital invitation letter issued within 12 hours."}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>{t.airportVIPCheck || "Airport VIP Reception:"}</strong> {t.airportVIPCheckSub || "Private car, local SIM card & foreign exchange assistance."}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>{t.dedicatedTranslatorCheck || "Dedicated Translator:"}</strong> {t.dedicatedTranslatorCheckSub || "Arabic, French, Russian, Spanish & Swahili coordinators."}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {t.avgResponse || "Average response: < 2 Hours"}
                </span>
                <button
                  onClick={openQuoteModal}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  {t.requestConsultation || "Request Consultation →"}
                </button>
              </div>
            </div>

            {/* Bento Metric Cards 2x2 Grid */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-3xl flex flex-col justify-center items-center text-center hover:border-cyan-500/50 transition-colors">
                <span className="text-3xl font-black text-white block">50+</span>
                <span className="text-xs text-slate-400 font-medium mt-1">{t.statHospitals}</span>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-3xl flex flex-col justify-center items-center text-center hover:border-cyan-500/50 transition-colors">
                <span className="text-3xl font-black text-cyan-400 block">70%</span>
                <span className="text-xs text-slate-400 font-medium mt-1">{t.statSavings}</span>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-3xl flex flex-col justify-center items-center text-center hover:border-cyan-500/50 transition-colors">
                <span className="text-3xl font-black text-amber-300 block">500+</span>
                <span className="text-xs text-slate-400 font-medium mt-1">{t.statSurgeons || "Top Chief Surgeons"}</span>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 p-5 rounded-3xl flex flex-col justify-center items-center text-center hover:border-cyan-500/50 transition-colors">
                <span className="text-3xl font-black text-emerald-400 block">10k+</span>
                <span className="text-xs text-slate-400 font-medium mt-1">{t.statPatients}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
