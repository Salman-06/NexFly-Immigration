import React, { useState } from "react";
import { ECOSYSTEM_STEPS } from "../data/ecosystem";
import { LanguageCode } from "../types";
import { UI_STRINGS } from "../data/translations";
import { 
  FileUp, 
  Stethoscope, 
  Calculator, 
  Video, 
  FileCheck, 
  PlaneTakeoff, 
  Car, 
  Building2, 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  UploadCloud,
  CheckCircle2
} from "lucide-react";

interface PatientEcosystemTrackerProps {
  openQuoteModal: (stepTitle?: string) => void;
  language?: LanguageCode;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  FileUp: <FileUp className="w-5 h-5 text-cyan-600" />,
  Stethoscope: <Stethoscope className="w-5 h-5 text-cyan-600" />,
  Calculator: <Calculator className="w-5 h-5 text-cyan-600" />,
  Video: <Video className="w-5 h-5 text-cyan-600" />,
  FileCheck: <FileCheck className="w-5 h-5 text-cyan-600" />,
  PlaneTakeoff: <PlaneTakeoff className="w-5 h-5 text-cyan-600" />,
  Car: <Car className="w-5 h-5 text-cyan-600" />,
  Building2: <Building2 className="w-5 h-5 text-cyan-600" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-cyan-600" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-cyan-600" />
};

export const PatientEcosystemTracker: React.FC<PatientEcosystemTrackerProps> = ({ openQuoteModal, language = "en" }) => {
  const t = UI_STRINGS[language] || UI_STRINGS.en;
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const activeStepObj = ECOSYSTEM_STEPS.find((s) => s.stepNumber === selectedStep) || ECOSYSTEM_STEPS[0];

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-800 text-xs font-bold px-3.5 py-1.5 rounded-full">
            <HeartHandshake className="w-4 h-4 text-cyan-600" />
            <span>{t.ecosystemTag || "End-to-End Patient Journey"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.ecosystemTitle || "Patient Ecosystem Support Workflow"}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.ecosystemSubtitle || "From your initial report upload to post-discharge care at home, NexFLY Care manages every medical, legal, travel, and personal requirement seamlessly."}
          </p>
        </div>

        {/* 10-Step Interactive Horizontal Stepper */}
        <div className="bg-slate-50 p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-xs overflow-x-auto">
          <div className="flex items-center min-w-[800px] justify-between relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-200 -translate-y-1/2 z-0" />

            {ECOSYSTEM_STEPS.map((step) => {
              const isActive = selectedStep === step.stepNumber;
              const isPast = selectedStep > step.stepNumber;

              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setSelectedStep(step.stepNumber)}
                  className="relative z-10 flex flex-col items-center group cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 rounded-full font-black text-xs flex items-center justify-center transition-all duration-300 shadow-md ${
                      isActive
                        ? "bg-cyan-600 text-white ring-4 ring-cyan-100 scale-110"
                        : isPast
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-slate-600 border border-slate-300 hover:border-cyan-500"
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                  </div>
                  <span className={`text-[10px] font-bold mt-2 whitespace-nowrap ${isActive ? "text-cyan-700 font-extrabold" : "text-slate-500"}`}>
                    {step.timelineDays}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Feature Box */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-700 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-cyan-950 text-cyan-300 text-xs font-bold px-3 py-1 rounded-full border border-cyan-800">
              <span>{activeStepObj.timelineDays}</span>
              <span>•</span>
              <span>Step {activeStepObj.stepNumber} of 10</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black flex items-center gap-3">
              <span className="p-2 bg-slate-800 rounded-xl border border-slate-700">
                {ICON_MAP[activeStepObj.iconName]}
              </span>
              <span>{activeStepObj.title}</span>
            </h3>

            <p className="text-cyan-300 font-semibold text-sm">
              {activeStepObj.subtitle}
            </p>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
              {activeStepObj.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => openQuoteModal(activeStepObj.title)}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Initiate Step {activeStepObj.stepNumber} Request</span>
              </button>

              <button
                onClick={() => setSelectedStep((prev) => (prev < 10 ? prev + 1 : 1))}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-3 rounded-xl border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Step ({activeStepObj.stepNumber < 10 ? activeStepObj.stepNumber + 1 : 1})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mini Interactive Upload Box Preview */}
          <div className="lg:col-span-4 bg-slate-800/80 p-6 rounded-2xl border border-slate-700 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-cyan-950 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-800">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white">Upload Medical Records</h4>
            <p className="text-xs text-slate-400">
              PDFs, MRI, CT Scans, X-Rays or doctor discharge letters.
            </p>
            <button
              onClick={() => openQuoteModal("Upload Medical Records")}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              Upload & Get Free Doctor Review
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
