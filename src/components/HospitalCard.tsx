import React from "react";
import { Hospital } from "../types";
import { 
  Building2, 
  MapPin, 
  Award, 
  BedDouble, 
  CheckCircle2, 
  Sparkles, 
  Globe2, 
  Languages, 
  Plane 
} from "lucide-react";

interface HospitalCardProps {
  hospital: Hospital;
  openQuoteModal: (hospitalName?: string) => void;
}

export const HospitalCard: React.FC<HospitalCardProps> = ({ hospital, openQuoteModal }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      {/* Hospital Banner Image */}
      <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
        <img
          src={hospital.imageUrl}
          alt={hospital.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />

        {/* Accreditations Row */}
        <div className="absolute top-3.5 left-3.5 flex gap-1.5 flex-wrap">
          {hospital.accreditation.map((acc) => (
            <span key={acc} className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md backdrop-blur-xs">
              {acc} Accredited
            </span>
          ))}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3.5 right-3.5 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-xs border border-slate-700">
          <span className="text-amber-400">★</span>
          <span>{hospital.rating}</span>
          <span className="text-slate-400 text-[10px]">({hospital.reviewCount})</span>
        </div>

        {/* Title over gradient */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
          <h3 className="text-lg font-bold leading-snug group-hover:text-cyan-300 transition-colors">
            {hospital.name}
          </h3>
          <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>{hospital.city}, {hospital.state}</span>
          </p>
        </div>
      </div>

      {/* Hospital Details Body */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        
        {/* Quick Stats Pill */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90 flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-cyan-600 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Bed Capacity</span>
              <span className="font-semibold text-slate-800">{hospital.beds} Beds</span>
            </div>
          </div>

          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90 flex items-center gap-2">
            <Plane className="w-4 h-4 text-cyan-600 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Airport Distance</span>
              <span className="font-semibold text-slate-800">{hospital.airportDistance}</span>
            </div>
          </div>
        </div>

        {/* Description snippet */}
        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
          {hospital.description}
        </p>

        {/* Specialties Tags */}
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            Key Super-Specialties
          </span>
          <div className="flex flex-wrap gap-1.5">
            {hospital.specialties.slice(0, 4).map((spec, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full">
                {spec}
              </span>
            ))}
            {hospital.specialties.length > 4 && (
              <span className="text-[10px] text-cyan-600 font-bold self-center">
                +{hospital.specialties.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Languages & Lounge feature */}
        <div className="pt-2 border-t border-slate-100/90 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Languages className="w-3.5 h-3.5 text-cyan-600" />
            <span>{hospital.languagesSpoken.slice(0, 3).join(", ")}</span>
          </span>

          {hospital.internationalLounge && (
            <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold text-[10px] border border-emerald-100">
              VIP Intl Lounge
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={() => openQuoteModal(hospital.name)}
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white text-xs font-bold py-3.5 rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Request Quote at {hospital.name.split(" ")[0]}</span>
        </button>

      </div>
    </div>
  );
};
