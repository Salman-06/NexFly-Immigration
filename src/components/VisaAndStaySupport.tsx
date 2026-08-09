import React, { useState } from "react";
import { STAY_OPTIONS } from "../data/ecosystem";
import { CurrencyCode, LanguageCode } from "../types";
import { formatCurrency } from "../data/currencies";
import { UI_STRINGS } from "../data/translations";
import { 
  FileCheck, 
  Hotel, 
  Car, 
  Utensils, 
  Languages, 
  Coins, 
  Smartphone, 
  CheckCircle2, 
  Sparkles, 
  HelpCircle, 
  Plane,
  Building2,
  PhoneCall
} from "lucide-react";

interface VisaAndStaySupportProps {
  currency: CurrencyCode;
  openQuoteModal: (topic?: string) => void;
  language?: LanguageCode;
}

export const VisaAndStaySupport: React.FC<VisaAndStaySupportProps> = ({ currency, openQuoteModal, language = "en" }) => {
  const t = UI_STRINGS[language] || UI_STRINGS.en;
  const [activeTab, setActiveTab] = useState<"visa" | "stay">("visa");

  return (
    <section className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Top Header & Switcher */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setActiveTab("visa")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "visa"
                  ? "bg-cyan-600 text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              <FileCheck className="w-4 h-4" />
              <span>Medical Visa (M-Visa) Support</span>
            </button>

            <button
              onClick={() => setActiveTab("stay")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "stay"
                  ? "bg-cyan-600 text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Hotel className="w-4 h-4" />
              <span>Stay, Hotels & Local Support</span>
            </button>
          </div>

          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {activeTab === "visa" ? "Complete Indian Medical Visa Assistance" : "Sanitized Hotels, Apartments & Concierge"}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {activeTab === "visa" 
              ? "Back by NexFLY Immigration Consultancy expertise. We issue official hospital invitation letters and guide your e-Medical Visa application for 100% approval."
              : "Handpicked accommodation options within 1 km of top hospitals with Halal meals, airport pickups, and 24/7 dedicated language interpreters."}
          </p>
        </div>

        {/* Visa Tab Content */}
        {activeTab === "visa" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Visa Checklist Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-cyan-600" />
                  <span>Indian e-Medical Visa (M-Visa) Checklist</span>
                </h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Express 12-24 Hr Approval
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                {[
                  "Valid Passport with at least 6 months remaining validity & 2 blank pages.",
                  "Official Hospital Invitation Letter issued by Apollo, Fortis, Max, or Medanta (Provided by NexFLY).",
                  "Recent passport-size digital photograph with white background.",
                  "Local doctor recommendation letter or diagnostic reports from home country.",
                  "Medical Attendant Visa (MX-Visa) for up to 2 accompanying family members/carers."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openQuoteModal("Request Hospital Visa Invitation Letter")}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Request Official Hospital M-Visa Letter Now</span>
              </button>
            </div>

            {/* Visa FAQs Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold flex items-center gap-2 text-cyan-300">
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <span>Frequently Asked Visa Questions</span>
                </h3>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
                    <strong className="text-white block">How long is the Indian Medical Visa valid?</strong>
                    <p className="text-slate-400">e-Medical Visas are valid for 60 days with triple entry. Can be extended in India if procedure requires longer recovery.</p>
                  </div>

                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
                    <strong className="text-white block">Can my family member accompany me?</strong>
                    <p className="text-slate-400">Yes, up to two companions can obtain Medical Attendant Visas (MX-Visa) linked to your patient application.</p>
                  </div>

                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1">
                    <strong className="text-white block">Does NexFLY handle visa extensions?</strong>
                    <p className="text-slate-400">Yes, our legal team assists with FRRO registration and medical visa extension filings in India.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Stay & Local Support Content */}
        {activeTab === "stay" && (
          <div className="space-y-8">
            {/* Stay Options Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STAY_OPTIONS.map((stay) => (
                <div key={stay.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs space-y-3 p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <img src={stay.imageUrl} alt={stay.name} className="w-full h-40 object-cover rounded-xl" />
                    <span className="text-[10px] font-bold uppercase bg-cyan-100 text-cyan-800 px-2.5 py-0.5 rounded-md">
                      {stay.type}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm">{stay.name}</h3>
                    <p className="text-xs text-slate-500">{stay.distanceToHospital}</p>

                    <div className="pt-2 border-t border-slate-100 space-y-1">
                      {stay.amenities.map((a, i) => (
                        <div key={i} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                          <span>{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">Nightly Rate</span>
                      <strong className="text-base font-black text-slate-900">
                        {formatCurrency(stay.pricePerNightUSD, currency)}
                      </strong>
                    </div>

                    <button
                      onClick={() => openQuoteModal(`Book Stay: ${stay.name}`)}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                    >
                      Book Stay
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Local Ecosystem Amenities Row */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div className="p-3 space-y-1.5">
                <Car className="w-6 h-6 text-cyan-600 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Airport Chauffeur</h4>
                <p className="text-[10px] text-slate-500">24/7 VIP Pickup & Drop</p>
              </div>

              <div className="p-3 space-y-1.5">
                <Utensils className="w-6 h-6 text-cyan-600 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Halal & Custom Food</h4>
                <p className="text-[10px] text-slate-500">Dietary Care Delivered</p>
              </div>

              <div className="p-3 space-y-1.5">
                <Languages className="w-6 h-6 text-cyan-600 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Full Interpreter</h4>
                <p className="text-[10px] text-slate-500">Arabic, French, Russian</p>
              </div>

              <div className="p-3 space-y-1.5">
                <Coins className="w-6 h-6 text-cyan-600 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Currency Exchange</h4>
                <p className="text-[10px] text-slate-500">Official Desk Rates</p>
              </div>

              <div className="p-3 space-y-1.5 col-span-2 md:col-span-1">
                <Smartphone className="w-6 h-6 text-cyan-600 mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Local SIM Card</h4>
                <p className="text-[10px] text-slate-500">Unlimited Data Card</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
