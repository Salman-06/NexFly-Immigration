import React, { useState } from "react";
import { DEMO_PATIENT_PROFILE } from "../data/ecosystem";
import { CurrencyCode } from "../types";
import { formatCurrency } from "../data/currencies";
import { 
  X, 
  User, 
  FileText, 
  Plane, 
  Hotel, 
  CreditCard, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  MessageSquare,
  UploadCloud,
  Clock,
  Send
} from "lucide-react";

interface PatientPortalModalProps {
  currency: CurrencyCode;
  onClose: () => void;
}

export const PatientPortalModal: React.FC<PatientPortalModalProps> = ({ currency, onClose }) => {
  const [activeTab, setActiveTab] = useState<"treatment" | "documents" | "travel" | "invoices" | "messages">("treatment");
  const [messages, setMessages] = useState<Array<{ sender: "Doctor" | "Patient"; text: string; time: string }>>([
    { sender: "Doctor", text: "Hello Tariq! I have reviewed your coronary angiogram. CABG is recommended with off-pump beating heart technique. Your arrival is scheduled for Aug 15.", time: "Yesterday, 10:30 AM" },
    { sender: "Patient", text: "Thank you Dr. Trehan! My M-Visa is approved. Will the airport car pick us up at 2:30 PM?", time: "Today, 09:15 AM" }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages([...messages, { sender: "Patient", text: newMessage, time: "Just now" }]);
      setNewMessage("");
    }
  };

  const patient = DEMO_PATIENT_PROFILE;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col my-auto">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 rounded-t-3xl flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-cyan-600 flex items-center justify-center text-white font-black text-lg">
              {patient.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">{patient.fullName}</h2>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-500/30">
                  {patient.treatmentPlan.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Patient ID: {patient.id} • Passport: {patient.passportNumber} ({patient.nationality})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-100 border-b border-slate-200 px-6 pt-3 flex gap-2 overflow-x-auto shrink-0">
          {[
            { id: "treatment", label: "Treatment Plan" },
            { id: "documents", label: "Medical Vault" },
            { id: "travel", label: "Visa & Travel" },
            { id: "invoices", label: "Invoices & Payment" },
            { id: "messages", label: "Messages" }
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
          
          {/* Treatment Plan Tab */}
          {activeTab === "treatment" && (
            <div className="space-y-6">
              <div className="bg-cyan-50 p-5 rounded-2xl border border-cyan-200 space-y-3">
                <span className="text-[10px] font-black uppercase text-cyan-800 tracking-wider">
                  Confirmed Medical Procedure
                </span>
                <h3 className="text-xl font-black text-slate-900">{patient.treatmentPlan.recommendedProcedure}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 pt-2 border-t border-cyan-200">
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Surgeon</span>
                    <strong className="text-slate-900">{patient.treatmentPlan.doctorName}</strong>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Hospital</span>
                    <strong className="text-slate-900">{patient.treatmentPlan.hospitalName}</strong>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Est. Package Cost</span>
                    <strong className="text-cyan-700 text-sm">
                      {formatCurrency(patient.treatmentPlan.estimatedCostUSD, currency)}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase">Diagnosis Summary</h4>
                <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {patient.medicalHistory}
                </p>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === "documents" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Medical Vault & Reports</h3>
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer">
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload New Report</span>
                </button>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { name: "Coronary_Angiography_Report.pdf", date: "2026-07-28", size: "2.4 MB" },
                  { name: "Echocardiogram_Color_Doppler.pdf", date: "2026-07-25", size: "1.8 MB" },
                  { name: "Blood_Panel_PreOp_Fitness.pdf", date: "2026-08-02", size: "950 KB" }
                ].map((doc, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-600" />
                      <span className="font-semibold text-slate-800">{doc.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <span>{doc.date}</span>
                      <button className="text-cyan-600 hover:underline font-bold flex items-center gap-1 cursor-pointer">
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Travel Tab */}
          {activeTab === "travel" && (
            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Visa Status: {patient.visaStatus}</span>
                </div>
                <p className="text-slate-600">e-Medical Visa (M-Visa) granted. Official Invitation letter issued by Medanta Hospital.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Plane className="w-4 h-4 text-cyan-600" />
                    <span>Flight Details</span>
                  </div>
                  <p className="text-slate-600">{patient.flightDetails}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Hotel className="w-4 h-4 text-cyan-600" />
                    <span>Accommodation</span>
                  </div>
                  <p className="text-slate-600">{patient.hotelBooking}</p>
                </div>
              </div>
            </div>
          )}

          {/* Invoices Tab */}
          {activeTab === "invoices" && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-slate-900">Billing Ledger</h3>
              <div className="space-y-2">
                {patient.invoices.map((inv) => (
                  <div key={inv.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <strong className="text-slate-900 block">{inv.description}</strong>
                      <span className="text-slate-400 text-[10px]">{inv.id} • {inv.date}</span>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-slate-900 block">
                        {formatCurrency(inv.amountUSD, currency)}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        inv.paid ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                      }`}>
                        {inv.paid ? "Paid" : "Due Upon Admission"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === "messages" && (
            <div className="space-y-4 flex flex-col h-64">
              <div className="flex-1 bg-slate-50 rounded-xl p-4 overflow-y-auto space-y-3 border border-slate-200">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex flex-col ${m.sender === "Patient" ? "items-end" : "items-start"}`}>
                    <div className={`max-w-md p-3 rounded-2xl text-xs ${
                      m.sender === "Patient" ? "bg-cyan-600 text-white" : "bg-white text-slate-800 border border-slate-200 shadow-xs"
                    }`}>
                      <p>{m.text}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">{m.sender} • {m.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type message to doctor or coordinator..."
                  className="flex-1 text-xs bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-hidden focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
