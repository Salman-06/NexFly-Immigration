import React from "react";
import { Treatment, CurrencyCode } from "../types";
import { formatCurrency } from "../data/currencies";
import { Clock, ShieldCheck, ArrowRight, Sparkles, HeartPulse, Hospital as HospitalIcon } from "lucide-react";

interface TreatmentCardProps {
  treatment: Treatment;
  currency: CurrencyCode;
  onSelect: (treatment: Treatment) => void;
  openQuoteModal: (treatmentTitle: string) => void;
}

export const TreatmentCard: React.FC<TreatmentCardProps> = ({
  treatment,
  currency,
  onSelect,
  openQuoteModal
}) => {
  const convertedIndiaCost = formatCurrency(treatment.costUSD, currency);
  const convertedUSCost = formatCurrency(treatment.costHomeUS, currency);
  const savingsPct = Math.round(((treatment.costHomeUS - treatment.costUSD) / treatment.costHomeUS) * 100);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      {/* Top Banner Image & Category */}
      <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
        <img
          src={treatment.imageUrl}
          alt={treatment.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/20 to-transparent" />
        
        {/* Category Pill */}
        <div className="absolute top-3.5 left-3.5 bg-cyan-600/90 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-xs">
          {treatment.category}
        </div>

        {/* Success Rate Badge */}
        <div className="absolute top-3.5 right-3.5 bg-emerald-600/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{treatment.successRate} Success</span>
        </div>

        {/* Title over gradient */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
          <h3 className="text-lg font-bold leading-snug group-hover:text-cyan-300 transition-colors">
            {treatment.title}
          </h3>
          <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
            {treatment.shortDesc}
          </p>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        
        {/* Key Metrics Pill Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Hospital Stay</span>
            <span className="font-semibold text-slate-800">{treatment.durationInHospital}</span>
          </div>
          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Total India Trip</span>
            <span className="font-semibold text-slate-800">{treatment.totalStayInIndia}</span>
          </div>
        </div>

        {/* Price & Savings Comparison */}
        <div className="bg-cyan-50/70 p-4 rounded-2xl border border-cyan-100/90 space-y-1">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-slate-600">India Package Cost:</span>
            <span className="text-xl font-black text-cyan-700">{convertedIndiaCost}</span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1.5 border-t border-cyan-100/90">
            <span>US/UK Alternative:</span>
            <span className="line-through text-slate-400">{convertedUSCost}</span>
          </div>

          <div className="text-right pt-1">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
              Save {savingsPct}% in India
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelect(treatment)}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-2xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Overview & Symptoms</span>
          </button>

          <button
            onClick={() => openQuoteModal(treatment.title)}
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white text-xs font-bold py-3 rounded-2xl shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Get Free Quote</span>
          </button>
        </div>

      </div>
    </div>
  );
};
