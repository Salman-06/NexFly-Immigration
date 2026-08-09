import React from "react";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Globe2, 
  Award, 
  Heart,
  ArrowRight
} from "lucide-react";
import { LanguageCode } from "../types";
import { UI_STRINGS } from "../data/translations";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openQuoteModal: () => void;
  language: LanguageCode;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, openQuoteModal, language }) => {
  const t = UI_STRINGS[language] || UI_STRINGS.en;

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-2xl font-black text-white">
                  Nex<span className="text-cyan-400">FLY</span>
                </span>
                <span className="ml-1.5 text-xs bg-cyan-900/80 text-cyan-300 font-bold px-1.5 py-0.5 rounded-md uppercase">
                  Care
                </span>
                <p className="text-xs text-slate-400">NexFLY Immigration Consultancy Vertical</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footerTagline}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/50">
                <Award className="w-4 h-4" />
                <span>{t.footerPartnerNetworks}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold bg-cyan-950/60 px-3 py-1.5 rounded-lg border border-cyan-800/50">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.footerVisaApproval}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footerNavTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: "home", label: t.navHome },
                { id: "about", label: t.navAbout },
                { id: "treatments", label: t.navTreatments },
                { id: "hospitals", label: t.navHospitals },
                { id: "compare", label: t.navCompare },
                { id: "ecosystem", label: t.navEcosystem }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setCurrentTab(item.id)}
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer text-slate-400"
                  >
                    <ArrowRight className="w-3 h-3 text-cyan-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Support Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footerServicesTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: "visa", label: t.navVisa },
                { id: "stay", label: t.navStay },
                { id: "ecosystem", label: t.navEcosystem },
                { id: "contact", label: t.navContact }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setCurrentTab(item.id)}
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer text-slate-400"
                  >
                    <ArrowRight className="w-3 h-3 text-cyan-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Contact Offices */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footerDesksTitle}
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{t.indiaHQ}</strong>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{t.uaeDesk}</strong>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{t.whatsappSupport}</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{t.emailLabel}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footerRights}</p>
          
          <div className="flex items-center gap-4 flex-wrap">
            <button onClick={() => setCurrentTab("contact")} className="hover:text-slate-300">{t.privacyPolicy}</button>
            <span>•</span>
            <button onClick={() => setCurrentTab("contact")} className="hover:text-slate-300">{t.termsOfService}</button>
            <span>•</span>
            <button onClick={() => setCurrentTab("contact")} className="hover:text-slate-300">{t.medicalDisclaimer}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
