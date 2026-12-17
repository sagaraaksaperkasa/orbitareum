import Groq from "groq-sdk";

const DEFAULT_MODEL = "openai/gpt-oss-120b"; // TODO: verifikasi nama model terbaru

let groqClient: Groq | undefined;

export function getGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GROQ_API_KEY belum dikonfigurasi.");
  }

  if (!groqClient) {
    groqClient = new Groq({ apiKey, timeout: 20_000, maxRetries: 0 });
  }
  return groqClient;
}

export function getGroqModel(): string {
  return process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
}
