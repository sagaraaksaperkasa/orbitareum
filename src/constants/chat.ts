export const chatCopy = {
  launcherLabel: "Buka chat Orbitareum",
  tooltip: "Ada yang bisa kami bantu?",
  assistantName: "Asisten Orbitareum",
  assistantStatus: "Biasanya membalas langsung",
  suggestionsHeading: "Pertanyaan cepat:",
  welcome:
    "Halo! Saya asisten virtual Orbitareum. Ceritakan kebutuhan IT Anda, atau pilih pertanyaan di bawah.",
  placeholder: "Tulis pertanyaan Anda...",
  sendLabel: "Kirim pesan",
  closeLabel: "Tutup chat",
  newConversationLabel: "Percakapan baru",
  handoffLabel: "Lanjut ke WhatsApp",
  footerNote:
    "Dijawab oleh AI. Untuk penawaran penting, hubungi tim kami.",
  unavailable: "Chat sedang tidak tersedia",
  genericError:
    "Layanan chat sedang sibuk, coba lagi sebentar atau hubungi kami lewat WhatsApp.",
  retryLabel: "Coba lagi",
  stopLabel: "Berhenti",
} as const;

export const chatSuggestions = [
  "Layanan apa saja yang tersedia?",
  "Bagaimana cara kerja Orbitareum?",
  "Berapa estimasi biaya pembuatan website?",
] as const;

export const chatLimits = {
  maxMessages: 12,
  maxMessageLength: 800,
  maxBodyBytes: 16 * 1024,
  requestsPerMinute: 10,
  requestsPerHour: 60,
} as const;

// TODO: Tambahkan fakta resmi setelah dikonfirmasi.
export const PLACEHOLDER_FACTS: string[] = [];
