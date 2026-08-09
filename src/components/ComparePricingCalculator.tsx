import React, { useState } from "react";
import { CurrencyCode, LanguageCode } from "../types";
import { TREATMENTS } from "../data/treatments";
import { HOSPITALS } from "../data/hospitals";
import { formatCurrency } from "../data/currencies";
import { UI_STRINGS } from "../data/translations";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from "recharts";
import { 
  Calculator, 
  DollarSign, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Printer, 
  Download, 
  Building2, 
  Plane, 
  HeartHandshake,
  ArrowRight
} from "lucide-react";

interface ComparePricingCalculatorProps {
  currency: CurrencyCode;
  openQuoteModal: (treatmentTitle: string) => void;
  language?: LanguageCode;
}

export const ComparePricingCalculator: React.FC<ComparePricingCalculatorProps> = ({
  currency,
  openQuoteModal,
  language = "en"
}) => {
  const t = UI_STRINGS[language] || UI_STRINGS.en;
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [selectedHomeCountry, setSelectedHomeCountry] = useState<"US" | "UK" | "UAE">("US");

  const treatment = TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0];

  const homeCostUSD = selectedHomeCountry === "US" 
    ? treatment.costHomeUS 
    : selectedHomeCountry === "UK" 
      ? treatment.costHomeUK 
      : treatment.costHomeUAE;

  const indiaCostUSD = treatment.costUSD;
  const estimatedFlightStayUSD = 1200; // estimated travel + hotel cost
  const totalIndiaTripCostUSD = indiaCostUSD + estimatedFlightStayUSD;

  const netSavingsUSD = homeCostUSD - totalIndiaTripCostUSD;
  const savingsPct = Math.round((netSavingsUSD / homeCostUSD) * 100);

  const homeCostFormatted = formatCurrency(homeCostUSD, currency);
  const indiaCostFormatted = formatCurrency(indiaCostUSD, currency);
  const flightStayFormatted = formatCurrency(estimatedFlightStayUSD, currency);
  const totalTripFormatted = formatCurrency(totalIndiaTripCostUSD, currency);
  const netSavingsFormatted = formatCurrency(netSavingsUSD, currency);

  // Data for Recharts Bar Chart
  const chartData = [
    {
      name: `${selectedHomeCountry} Private Cost`,
      Cost: homeCostUSD,
      fill: "#f43f5e"
    },
    {
      name: "India Package Cost",
      Cost: indiaCostUSD,
      fill: "#0891b2"
    },
    {
      name: "Flight + Hotel Stay",
      Cost: estimatedFlightStayUSD,
      fill: "#0284c7"
    },
    {
      name: "Total India Trip",
      Cost: totalIndiaTripCostUSD,
      fill: "#10b981"
    }
  ];

  const handlePrintQuote = () => {
    window.print();
  };

  return (
    <section className="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-800 text-xs font-bold px-3.5 py-1.5 rounded-full">
            <Calculator className="w-4 h-4 text-cyan-600" />
            <span>{t.calcTag || "Interactive Cost & Savings Calculator"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.calcTitle || "Compare Treatment Costs & Calculate Savings"}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.calcSubtitle || "See how much you save on world-class medical care in India compared to Western and Gulf countries. Price includes hospital stay, chief surgeon fee, nursing, and implants."}
          </p>
        </div>

        {/* Calculator Control Panel */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-200">
            {/* Treatment Selector */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                1. Select Medical Treatment / Procedure
              </label>
              <select
                value={selectedTreatmentId}
                onChange={(e) => setSelectedTreatmentId(e.target.value)}
                className="w-full text-sm font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:outline-hidden focus:border-cyan-500"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Home Country Selector */}
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                2. Select Your Home Country / Region
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { code: "US", label: "🇺🇸 USA / Canada" },
                  { code: "UK", label: "🇬🇧 UK / Europe" },
                  { code: "UAE", label: "🇦🇪 UAE / GCC" }
                ].map((country) => (
                  <button
                    key={country.code}
                    onClick={() => setSelectedHomeCountry(country.code as any)}
                    className={`py-3 px-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      selectedHomeCountry === country.code
                        ? "bg-cyan-600 text-white border-cyan-600 shadow-md"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {country.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Recharts Visualizer */}
            <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Cost Comparison Visualizer ({currency})</span>
                </h3>
                <span className="text-[11px] text-slate-400 font-medium">All figures converted</span>
              </div>

              {/* Bar Chart */}
              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} tickFormatter={(v) => `$${v}`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", fontSize: "12px", color: "#fff" }}
                      formatter={(val: any) => [formatCurrency(val, currency), "Cost"]}
                    />
                    <Bar dataKey="Cost" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-[11px] text-slate-400 text-center italic">
                *Includes hospital package, surgeon fee, nursing, implants, flight & local stay.
              </p>
            </div>

            {/* Right: Savings Summary Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-emerald-500 to-teal-700 text-white rounded-2xl p-6 shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-100 bg-emerald-900/60 px-3 py-1 rounded-full">
                  Estimated Net Savings
                </span>

                <div className="pt-2">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight">{netSavingsFormatted}</span>
                  <p className="text-xs text-emerald-100 font-bold mt-1">
                    Save ~{savingsPct}% by choosing India with NexFLY Care
                  </p>
                </div>
              </div>

              {/* Breakdown List */}
              <div className="bg-emerald-950/40 backdrop-blur-xs p-4 rounded-xl space-y-2 text-xs border border-emerald-400/30">
                <div className="flex justify-between text-emerald-100">
                  <span>Home Country Cost:</span>
                  <span className="font-bold line-through opacity-80">{homeCostFormatted}</span>
                </div>
                <div className="flex justify-between text-emerald-100">
                  <span>India Hospital Package:</span>
                  <span className="font-bold">{indiaCostFormatted}</span>
                </div>
                <div className="flex justify-between text-emerald-100">
                  <span>Flight & Service Apartment:</span>
                  <span className="font-bold">{flightStayFormatted}</span>
                </div>
                <div className="flex justify-between text-white font-extrabold pt-2 border-t border-emerald-400/30 text-sm">
                  <span>Total Medical Trip:</span>
                  <span className="text-amber-300">{totalTripFormatted}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => openQuoteModal(treatment.title)}
                className="w-full bg-white hover:bg-slate-100 text-emerald-900 font-black text-xs py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Lock In Guaranteed Quote for {treatment.title}</span>
              </button>
            </div>

          </div>

          {/* Side-by-Side Hospital Matrix */}
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-cyan-600" />
              <span>Hospital Cost & Facility Comparison Matrix</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="p-3 rounded-tl-xl">Hospital Name</th>
                    <th className="p-3">Accreditation</th>
                    <th className="p-3">Bed Count</th>
                    <th className="p-3">Est. Procedure Package</th>
                    <th className="p-3">Airport Distance</th>
                    <th className="p-3 rounded-tr-xl">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {HOSPITALS.slice(0, 4).map((h) => (
                    <tr key={h.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-bold text-slate-900">{h.name}</td>
                      <td className="p-3">
                        <span className="bg-amber-100 text-amber-800 font-bold text-[10px] px-2 py-0.5 rounded-md">
                          {h.accreditation.join(" • ")}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600">{h.beds} Beds</td>
                      <td className="p-3 font-extrabold text-cyan-700">{indiaCostFormatted}</td>
                      <td className="p-3 text-slate-500">{h.airportDistance}</td>
                      <td className="p-3">
                        <button
                          onClick={() => openQuoteModal(`${treatment.title} at ${h.name}`)}
                          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] cursor-pointer"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
