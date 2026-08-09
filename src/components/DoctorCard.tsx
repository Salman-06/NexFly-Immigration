import React from "react";
import { Doctor } from "../types";
import { 
  Award, 
  Building2, 
  Video, 
  Sparkles, 
  Languages, 
  CheckCircle2, 
  BriefcaseMedical 
} from "lucide-react";

interface DoctorCardProps {
  doctor: Doctor;
  openQuoteModal: (doctorInfo?: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, openQuoteModal }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        {/* Top Header Row with Photo & Core Qualification */}
        <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
          <div className="relative shrink-0">
            <img
              src={doctor.imageUrl}
              alt={doctor.name}
              className="w-20 h-20 rounded-2xl object-cover shadow-sm border-2 border-slate-100 group-hover:border-cyan-400 transition-colors"
            />
            <div className="absolute -bottom-1 -right-1 bg-cyan-600 text-white rounded-full p-1 shadow-xs">
              <Award className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="space-y-1 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                {doctor.name}
              </h3>
              <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                ★ {doctor.rating}
              </span>
            </div>

            <p className="text-xs font-bold text-cyan-700">{doctor.specialty}</p>

            <p className="text-[11px] text-slate-500 line-clamp-1">
              {doctor.qualification}
            </p>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 gap-2 my-4 text-xs">
          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Experience</span>
            <span className="font-extrabold text-slate-800">{doctor.experienceYears}+ Years</span>
          </div>

          <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Surgeries Done</span>
            <span className="font-extrabold text-cyan-700">{doctor.surgeriesCount.toLocaleString()}+</span>
          </div>
        </div>

        {/* Hospital Affiliation */}
        <div className="flex items-center gap-2 text-xs text-slate-700 mb-3 bg-slate-50/80 p-3 rounded-2xl border border-slate-100/90">
          <Building2 className="w-4 h-4 text-cyan-600 shrink-0" />
          <span className="font-semibold truncate">{doctor.hospitalName}</span>
        </div>

        {/* Doctor Bio */}
        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-3">
          {doctor.bio}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <button
          onClick={() => openQuoteModal(`Video Consultation with ${doctor.name}`)}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-2xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Video className="w-4 h-4 text-cyan-600" />
          <span>Book Video Consultation</span>
        </button>

        <button
          onClick={() => openQuoteModal(`Medical Opinion from ${doctor.name}`)}
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white text-xs font-bold py-3 rounded-2xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Ask Doctor's Opinion & Quote</span>
        </button>
      </div>
    </div>
  );
};
