import React, { useState, useEffect } from "react";
import { 
  X, 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Mail, 
  Phone, 
  Globe, 
  Building2, 
  Send,
  Download
} from "lucide-react";

interface AdminPortalModalProps {
  onClose: () => void;
}

interface EnquiryLead {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  country: string;
  treatment: string;
  preferredHospital?: string;
  message?: string;
  createdAt: string;
  status: "New" | "Reviewing" | "Quote Sent" | "Visa Processing" | "Completed";
  documentsCount: number;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({ onClose }) => {
  const [enquiries, setEnquiries] = useState<EnquiryLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchEnquiries = async () => {
    try {
      const res = await fetch("/api/enquiries");
      const data = await res.json();
      if (data.success && data.enquiries) {
        setEnquiries(data.enquiries);
      }
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setEnquiries(enquiries.map((e) => (e.id === id ? { ...e, status: newStatus as any } : e)));
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesFilter = filterStatus === "ALL" || e.status === filterStatus;
    const matchesSearch = 
      e.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.treatment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col my-auto">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 rounded-t-3xl flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">NexFLY Care Admin CRM Portal</h2>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-2 py-0.5 rounded-md border border-cyan-500/30">
                  {enquiries.length} Active Leads
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Patient Enquiry Workflow & International Medical Travel Management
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

        {/* Filter Controls Bar */}
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads by name, email, country..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-slate-800 focus:outline-hidden focus:border-cyan-500"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
            {["ALL", "New", "Reviewing", "Quote Sent", "Visa Processing", "Completed"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg font-bold text-[11px] whitespace-nowrap cursor-pointer ${
                  filterStatus === st ? "bg-slate-900 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Lead Table */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {loading ? (
            <div className="text-center py-12 text-slate-400 text-xs font-bold">
              Loading Patient Leads...
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No enquiry leads match your search criteria.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEnquiries.map((lead) => (
                <div key={lead.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-cyan-700 text-xs">{lead.id}</span>
                      <h3 className="font-bold text-slate-900 text-sm">{lead.patientName}</h3>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        {lead.country}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-semibold">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                      
                      {/* Status Dropdown */}
                      <select
                        value={lead.status}
                        onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border cursor-pointer ${
                          lead.status === "New"
                            ? "bg-rose-50 text-rose-700 border-rose-200"
                            : lead.status === "Reviewing"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : lead.status === "Quote Sent"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : lead.status === "Visa Processing"
                            ? "bg-purple-50 text-purple-700 border-purple-200"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Reviewing">Reviewing</option>
                        <option value="Quote Sent">Quote Sent</option>
                        <option value="Visa Processing">Visa Processing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                    <div>
                      <strong className="text-slate-900 block font-bold">Requested Treatment:</strong>
                      <span className="text-cyan-800 font-semibold">{lead.treatment}</span>
                    </div>

                    <div>
                      <strong className="text-slate-900 block font-bold">Preferred Hospital:</strong>
                      <span>{lead.preferredHospital || "Any Top Hospital"}</span>
                    </div>

                    <div>
                      <strong className="text-slate-900 block font-bold">Contact Info:</strong>
                      <span>{lead.email} • {lead.phone}</span>
                    </div>
                  </div>

                  {lead.message && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                      "{lead.message}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
