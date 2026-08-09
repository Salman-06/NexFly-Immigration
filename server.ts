import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json({ limit: "25mb" }));

// In-memory store for enquiries & user sessions (demo mode)
const enquiriesStore: Array<{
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
}> = [
  {
    id: "ENQ-1001",
    patientName: "Tariq Al-Mansoor",
    email: "tariq@example.ae",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
    treatment: "Heart Bypass Surgery (CABG)",
    preferredHospital: "Apollo Hospitals, New Delhi",
    message: "Seeking urgent consultation for my father's triple vessel CAD.",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    status: "Reviewing",
    documentsCount: 2
  },
  {
    id: "ENQ-1002",
    patientName: "Elizabeth Mbatha",
    email: "e.mbatha@example.co.ke",
    phone: "+254 712 987654",
    country: "Kenya",
    treatment: "Total Knee Replacement (Bilateral)",
    preferredHospital: "Fortis Healthcare, Gurgaon",
    message: "Need estimate for bilateral knee arthroplasty with stay and visa support.",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: "Quote Sent",
    documentsCount: 3
  },
  {
    id: "ENQ-1003",
    patientName: "Dmitry Ivanov",
    email: "divanov@example.ru",
    phone: "+7 916 555 0192",
    country: "Russia",
    treatment: "Prostate CyberKnife Radiotherapy",
    preferredHospital: "Max Super Speciality, Saket",
    message: "Interested in robotic CyberKnife treatment options.",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    status: "Visa Processing",
    documentsCount: 4
  }
];

// Initialize Gemini client lazily
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}

// Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "NexFLY Medical Tourism API" });
});

// Enquiries API
app.get("/api/enquiries", (req, res) => {
  res.json({ success: true, enquiries: enquiriesStore });
});

app.post("/api/enquiries", (req, res) => {
  const { patientName, email, phone, country, treatment, preferredHospital, message, documents } = req.body;
  if (!patientName || !email || !treatment) {
    return res.status(400).json({ error: "Name, email, and treatment are required" });
  }

  const newEnquiry = {
    id: `ENQ-${1000 + enquiriesStore.length + 1}`,
    patientName,
    email,
    phone: phone || "Not provided",
    country: country || "International Patient",
    treatment,
    preferredHospital: preferredHospital || "Any Top Accredited Hospital",
    message: message || "Direct enquiry received.",
    createdAt: new Date().toISOString(),
    status: "New" as const,
    documentsCount: Array.isArray(documents) ? documents.length : 0
  };

  enquiriesStore.unshift(newEnquiry);
  res.json({ success: true, message: "Enquiry submitted successfully", enquiry: newEnquiry });
});

app.patch("/api/enquiries/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const item = enquiriesStore.find((e) => e.id === id);
  if (item && status) {
    item.status = status;
    return res.json({ success: true, enquiry: item });
  }
  res.status(404).json({ error: "Enquiry not found" });
});

// AI Medical Assistant Chatbot API Endpoint
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const ai = getGenAIClient();
  if (!ai) {
    // Fallback response if API key is not yet set
    return res.json({
      reply: `Thank you for contacting NexFLY Care! I am your AI Medical Tourism Concierge. Regarding your question on "${message}", NexFLY offers end-to-end guidance including medical record reviews by top JCI doctors, free custom treatment estimates (with up to 70% savings), M-Visa invitation letters, airport transfers, and dedicated interpreters. How can I assist you with your treatment planning today?`
    });
  }

  try {
    const systemPrompt = `You are NexFLY Care AI, a world-class medical tourism consultant and healthcare concierge representing NexFLY Immigration Consultancy.
Your purpose is to assist international patients seeking world-class medical treatments in India at top JCI/NABH accredited hospitals (such as Apollo, Fortis, Max Healthcare, Medanta, Manipal, Artemis).

Key Capabilities & Knowledge:
1. Explain medical treatments (Cardiology, Oncology, Orthopedics, Cosmetic Surgery, IVF, Organ Transplants, Neurology, Bariatric, Dental).
2. Highlight cost savings: Surgery costs in India are 60% to 80% cheaper compared to the US, UK, Europe, Australia, and GCC, maintaining high clinical success rates and zero waiting lists.
3. Patient Ecosystem Journey:
   - Free Doctor Consultation & Estimate within 24 hours.
   - Medical Visa (M-Visa) & Medical Attendant Visa guidance + Hospital Invitation Letters.
   - Airport welcome, VIP transfer, luxury hotel / service apartment accommodation.
   - Multilingual interpreters (Arabic, French, Russian, Spanish, German).
   - Post-discharge tele-followups.
4. Keep answers empathetic, clear, professional, concise, structured with bullet points where appropriate, and urge the patient to click "Get Free Quote" or upload their medical records.
5. If the user asks for pricing, offer estimates in USD, EUR, GBP, SAR, AED, or INR and explain what is included (hospital stay, surgeon fee, meals, local transport).`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7
      }
    });

    // Provide context if history exists
    const response = await chat.sendMessage({
      message: message
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.json({
      reply: `NexFLY Care Concierge: Thank you for reaching out! Regarding "${message}", our team of medical advisors can evaluate your case with top surgeons in India. Please feel free to click "Get Free Quote" to submit your medical reports, or ask me about treatment costs, medical visas, or hospital choices!`
    });
  }
});

// Vite middleware setup
async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NexFLY Medical Tourism Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
