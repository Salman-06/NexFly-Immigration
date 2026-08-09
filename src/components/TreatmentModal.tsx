import React, { useState } from "react";
import { Treatment, CurrencyCode, Hospital, Doctor } from "../types";
import { formatCurrency } from "../data/currencies";
import { HOSPITALS } from "../data/hospitals";
import { DOCTORS } from "../data/doctors";
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Building2, 
  UserCheck, 
  Sparkles, 
  DollarSign, 
  FileText,
  ShieldCheck,
  Send
} from "lucide-react";

interface TreatmentModalProps {
  treatment: Treatment | null;
  currency: CurrencyCode;
  onClose: () => void;
  openQuoteModal: (treatmentTitle: string) => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({
  treatment,
  currency,
  onClose,
  openQuoteModal
}) => {
  if (!treatment) return null;

  const [activeTab, setActiveTab] = useState<"overview" | "symptoms" | "procedure" | "hospitals" | "doctors">("overview");

  const featuredHospitals = HOSPITALS.filter((h) => treatment.featuredHospitalIds.includes(h.id));
  const featuredDoctors = DOCTORS.filter((d) => treatment.featuredDoctorIds.includes(d.id));

  const indiaCost = formatCurrency(treatment.costUSD, currency);
  const usCost = formatCurrency(treatment.costHomeUS, currency);
  const ukCost = formatCurrency(treatment.costHomeUK, currency);
  const uaeCost = formatCurrency(treatment.costHomeUAE, currency);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col my-auto">
        
        {/* Header Hero Banner */}
        <div className="relative h-56 bg-slate-900 text-white p-6 flex flex-col justify-end shrink-0 overflow-hidden">
          <img
            src={treatment.imageUrl}
            alt={treatment.title}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 backdrop-blur-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 space-y-2">
            <span className="bg-cyan-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              {treatment.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">{treatment.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">{treatment.shortDesc}</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-100 border-b border-slate-200 px-6 pt-3 flex gap-2 overflow-x-auto shrink-0">
          {[
            { id: "overview", label: "Overview & Pricing" },
            { id: "symptoms", label: "Symptoms & Recovery" },
            { id: "procedure", label: "Procedure Steps" },
            { id: "hospitals", label: `Best Hospitals (${featuredHospitals.length})` },
            { id: "doctors", label: `Best Doctors (${featuredDoctors.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-white text-cyan-700 border-t-2 border-cyan-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Detailed Clinical Overview</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{treatment.fullOverview}</p>
              </div>

              {/* Price Breakdown Matrix */}
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-5 rounded-2xl border border-cyan-200/80 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-cyan-600" />
                    <span>Global Cost Comparison Package</span>
                  </h4>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                    Includes Hospital, Surgeon & Stay
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-white p-3 rounded-xl border border-cyan-300 shadow-sm">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">India (NexFLY)</span>
                    <span className="text-lg font-black text-cyan-700 block">{indiaCost}</span>
                    <span className="text-[10px] text-emerald-600 font-bold">Best Value</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">United States</span>
                    <span className="text-base font-bold text-slate-600 block line-through">{usCost}</span>
                    <span className="text-[10px] text-rose-500 font-bold">~80% More Expensive</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">United Kingdom</span>
                    <span className="text-base font-bold text-slate-600 block line-through">{ukCost}</span>
                    <span className="text-[10px] text-slate-500 font-bold">Long Waiting List</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">UAE / GCC</span>
                    <span className="text-base font-bold text-slate-600 block line-through">{uaeCost}</span>
                    <span className="text-[10px] text-slate-500 font-bold">High Private Cost</span>
                  </div>
                </div>
              </div>

              {/* Stay Duration Quick Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Hospital Stay</span>
                  <span className="text-sm font-extrabold text-slate-800">{treatment.durationInHospital}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Total India Trip</span>
                  <span className="text-sm font-extrabold text-slate-800">{treatment.totalStayInIndia}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold block uppercase text-[10px]">Clinical Success Rate</span>
                  <span className="text-sm font-extrabold text-emerald-600">{treatment.successRate}</span>
                </div>
              </div>
            </div>
          )}

          {/* Symptoms & Recovery Tab */}
          {activeTab === "symptoms" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Common Indication Symptoms</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {treatment.symptoms.map((symptom, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Recovery Expectations & Potential Risks</h3>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-2 text-xs text-amber-900">
                  <div className="flex items-center gap-2 font-bold text-amber-800">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Informed Risk Factors:</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1">
                    {treatment.risks.map((risk, idx) => (
                      <li key={idx}>{risk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Procedure Steps Tab */}
          {activeTab === "procedure" && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Step-by-Step Treatment Journey</h3>
              <div className="space-y-3">
                {treatment.procedureSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <span className="w-6 h-6 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hospitals Tab */}
          {activeTab === "hospitals" && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Top JCI Accredited Hospitals for {treatment.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredHospitals.map((hospital) => (
                  <div key={hospital.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex gap-3">
                    <img src={hospital.imageUrl} alt={hospital.name} className="w-20 h-20 rounded-lg object-cover shrink-0" />
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-slate-900">{hospital.name}</h4>
                      <p className="text-slate-500">{hospital.city}, {hospital.state}</p>
                      <div className="flex items-center gap-1.5 pt-1">
                        {hospital.accreditation.map((acc) => (
                          <span key={acc} className="bg-cyan-100 text-cyan-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                            {acc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Doctors Tab */}
          {activeTab === "doctors" && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Chief Surgeons & Specialists</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredDoctors.map((doc) => (
                  <div key={doc.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex gap-3">
                    <img src={doc.imageUrl} alt={doc.name} className="w-16 h-16 rounded-full object-cover shrink-0" />
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-slate-900">{doc.name}</h4>
                      <p className="text-cyan-700 font-semibold">{doc.specialty}</p>
                      <p className="text-slate-500">{doc.experienceYears} Years Exp • {doc.surgeriesCount.toLocaleString()}+ Surgeries</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 rounded-b-3xl">
          <div className="text-xs text-slate-600">
            <span>Estimated Package: </span>
            <strong className="text-slate-900 text-sm">{indiaCost}</strong>
            <span className="text-slate-400 text-[10px] ml-1">(No upfront booking fee)</span>
          </div>

          <button
            onClick={() => {
              onClose();
              openQuoteModal(treatment.title);
            }}
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Get Official Hospital Quote for {treatment.title}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
