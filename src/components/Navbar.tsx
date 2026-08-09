import React, { useState } from "react";
import { 
  Building2, 
  Stethoscope, 
  Globe, 
  DollarSign, 
  Menu, 
  X, 
  PhoneCall, 
  MessageSquare, 
  User, 
  ShieldAlert, 
  Sparkles,
  ChevronDown,
  CheckCircle2
} from "lucide-react";
import { CurrencyCode, LanguageCode } from "../types";
import { CURRENCIES } from "../data/currencies";
import { LANGUAGES, UI_STRINGS } from "../data/translations";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  openQuoteModal: (treatmentName?: string) => void;
  openPatientPortal: () => void;
  openAdminPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  currency,
  setCurrency,
  language,
  setLanguage,
  openQuoteModal,
  openPatientPortal,
  openAdminPortal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = UI_STRINGS[language] || UI_STRINGS.en;
  const isRtl = LANGUAGES[language]?.dir === "rtl";

  const navItems = [
    { id: "home", label: t.navHome },
    { id: "about", label: t.navAbout },
    { id: "treatments", label: t.navTreatments },
    { id: "hospitals", label: t.navHospitals },
    { id: "compare", label: t.navCompare },
    { id: "ecosystem", label: t.navEcosystem },
    { id: "visa", label: t.navVisa },
    { id: "stay", label: t.navStay },
    { id: "contact", label: t.navContact }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs" dir={isRtl ? "rtl" : "ltr"}>
      {/* Top Banner Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap text-slate-300">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <strong className="text-white">NexFLY Immigration Consultancy</strong> — Healthcare Gateway to India
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-cyan-400" /> +91 98765 43210 / +971 4 123 4567
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Login links */}
            <button
              id="nav-patient-login-btn"
              onClick={openPatientPortal}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{t.navPatientPortal}</span>
            </button>

            <span className="text-slate-700">|</span>

            <button
              id="nav-admin-portal-btn"
              onClick={openAdminPortal}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 text-xs font-medium text-amber-300 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{t.navAdminPortal}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setCurrentTab("home")}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-slate-900 font-sans">
                  Nex<span className="text-cyan-600">FLY</span>
                </span>
                <span className="text-xs bg-cyan-100 text-cyan-800 font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                  Care
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wide">
                Medical Tourism & Immigration
              </p>
            </div>
          </div>

          {/* Right Side Navigation & Controls */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {/* Desktop Navigation Links */}
            <nav className="flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => setCurrentTab(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-cyan-50 text-cyan-700 font-bold shadow-2xs"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Currency + Language Controls & CTA */}
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              {/* Currency Selector */}
              <div className="relative">
                <button
                  id="currency-selector-btn"
                  onClick={() => {
                    setCurrencyDropdownOpen(!currencyDropdownOpen);
                    setLangDropdownOpen(false);
                  }}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-2.5 py-2 rounded-lg transition-colors border border-slate-200 cursor-pointer"
                >
                  <span>{CURRENCIES[currency].flag}</span>
                  <span>{CURRENCIES[currency].code}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {currencyDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Select Currency
                    </div>
                    {Object.values(CURRENCIES).map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code);
                          setCurrencyDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-cyan-50 transition-colors ${
                          currency === c.code ? "bg-cyan-50/80 font-bold text-cyan-700" : "text-slate-700"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span>{c.code} ({c.symbol.trim()})</span>
                        </span>
                        {currency === c.code && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Language Selector */}
              <div className="relative">
                <button
                  id="language-selector-btn"
                  onClick={() => {
                    setLangDropdownOpen(!langDropdownOpen);
                    setCurrencyDropdownOpen(false);
                  }}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-2.5 py-2 rounded-lg transition-colors border border-slate-200 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-cyan-600" />
                  <span>{LANGUAGES[language].flag}</span>
                  <span className="uppercase">{language}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Select Language
                    </div>
                    {Object.values(LANGUAGES).map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-cyan-50 transition-colors ${
                          language === l.code ? "bg-cyan-50/80 font-bold text-cyan-700" : "text-slate-700"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{l.flag}</span>
                          <span>{l.nativeName}</span>
                        </span>
                        {language === l.code && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Free Quote Button */}
              <button
                id="get-free-quote-btn-header"
                onClick={() => openQuoteModal()}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-md shadow-cyan-500/20 transition-all flex items-center gap-1.5 hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.getFreeQuote}</span>
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => openQuoteModal()}
              className="bg-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            {/* Currency Select */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full text-xs font-bold bg-slate-100 border border-slate-200 rounded-lg p-2 mt-1"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} ({c.symbol.trim()})
                  </option>
                ))}
              </select>
            </div>

            {/* Language Select */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="w-full text-xs font-bold bg-slate-100 border border-slate-200 rounded-lg p-2 mt-1"
              >
                {Object.values(LANGUAGES).map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 text-xs font-semibold rounded-lg ${
                  currentTab === item.id ? "bg-cyan-50 text-cyan-700 font-bold" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                openPatientPortal();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-slate-100 text-slate-800 text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4 text-cyan-600" />
              <span>{t.navPatientPortal}</span>
            </button>

            <button
              onClick={() => {
                openQuoteModal();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.getFreeQuote}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
