import {
  APIConnectionTimeoutError,
  APIError,
  APIUserAbortError,
  RateLimitError,
} from "groq-sdk";
import { chatLimits } from "@/constants/chat";
import { SITE_URL } from "@/constants/site";
import { getGroqClient, getGroqModel } from "@/lib/groq";
import {
  CHAT_COMPLETION_PARAMS,
  SYSTEM_PROMPT,
} from "@/lib/chatPrompt";
import { validateChatRequest } from "@/lib/chatValidation";
import type { ChatRequestMessage } from "@/lib/chatValidation";
import { checkChatRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

class RequestBodyTooLargeError extends Error {}

function jsonResponse(
  message: string,
  status: number,
  headers?: Record<string, string>,
): Response {
  return Response.json(
    { error: message },
    { status, headers: { ...responseHeaders, ...headers } },
  );
}

async function readRequestBody(request: Request): Promise<string> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > chatLimits.maxBodyBytes) {
    throw new RequestBodyTooLargeError();
  }

  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > chatLimits.maxBodyBytes) {
        await reader.cancel();
        throw new RequestBodyTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  const allowedHosts = new Set<string>();
  try {
    allowedHosts.add(new URL(SITE_URL).host.toLowerCase());
  } catch {
    // SITE_URL is expected to be valid; the request host remains a safe fallback.
  }

  try {
    allowedHosts.add(new URL(request.url).host.toLowerCase());
  } catch {
    return false;
  }

  const requestHost = request.headers.get("host");
  if (requestHost) allowedHosts.add(requestHost.toLowerCase());
  if (allowedHosts.has(originUrl.host.toLowerCase())) return true;

  const isLocalhost =
    originUrl.hostname === "localhost" ||
    originUrl.hostname === "127.0.0.1" ||
    originUrl.hostname === "::1";
  return process.env.NODE_ENV === "development" && isLocalhost;
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIp = forwardedFor?.split(",")[0]?.trim();
  return forwardedIp || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function getSafeProviderError(error: unknown, timedOut: boolean): string {
  if (timedOut || error instanceof APIConnectionTimeoutError) {
    return "Layanan chat membutuhkan waktu terlalu lama. Coba lagi atau hubungi kami lewat WhatsApp.";
  }
  if (error instanceof RateLimitError) {
    return "Layanan chat sedang sibuk, coba lagi sebentar atau hubungi kami lewat WhatsApp.";
  }
  if (error instanceof APIError && (error.status === 401 || error.status === 403)) {
    return "Chat sedang tidak tersedia. Silakan hubungi kami lewat WhatsApp.";
  }
  if (error instanceof APIUserAbortError) {
    return "Respons dihentikan.";
  }
  return "Layanan chat sedang sibuk, coba lagi sebentar atau hubungi kami lewat WhatsApp.";
}

function logProviderError(error: unknown): void {
  if (error instanceof APIError) {
    console.error("Chat provider request failed", { status: error.status });
    return;
  }
  console.error("Chat provider request failed", {
    name: error instanceof Error ? error.name : "UnknownError",
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return jsonResponse("Permintaan tidak diizinkan.", 403);
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "application/json") {
    return jsonResponse("Gunakan format application/json.", 415);
  }

  let body: string;
  try {
    body = await readRequestBody(request);
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) {
      return jsonResponse("Ukuran pesan melebihi batas.", 400);
    }
    return jsonResponse("Permintaan tidak dapat dibaca.", 400);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(body);
  } catch {
    return jsonResponse("Format percakapan tidak valid.", 400);
  }

  const validation = validateChatRequest(parsedBody);
  if (!validation.success) return jsonResponse(validation.error, 400);

  const rateLimit = checkChatRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      "Terlalu banyak permintaan. Silakan coba lagi sebentar.",
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  if (!process.env.GROQ_API_KEY?.trim()) {
    return jsonResponse("Chat sedang tidak tersedia", 503);
  }

  const abortController = new AbortController();
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    abortController.abort();
  }, 20_000);
  const abortForRequest = () => abortController.abort(request.signal.reason);
  if (request.signal.aborted) abortForRequest();
  else request.signal.addEventListener("abort", abortForRequest, { once: true });

  let completionStream: AsyncIterable<{
    choices: Array<{ delta: { content?: string | null } }>;
  }>;
  try {
    const messages: Array<
      | { role: "system"; content: string }
      | ChatRequestMessage
    > = [{ role: "system", content: SYSTEM_PROMPT }, ...validation.messages];
    completionStream = await getGroqClient().chat.completions.create(
      {
        messages,
        model: getGroqModel(),
        stream: true,
        ...CHAT_COMPLETION_PARAMS,
      },
      { signal: abortController.signal },
    );
  } catch (error) {
    clearTimeout(timeout);
    request.signal.removeEventListener("abort", abortForRequest);
    if (request.signal.aborted) return new Response(null, { status: 499 });
    logProviderError(error);
    return jsonResponse(
      error instanceof Error && error.message === "GROQ_API_KEY belum dikonfigurasi."
        ? "Chat sedang tidak tersedia"
        : getSafeProviderError(error, timedOut),
      error instanceof Error && error.message === "GROQ_API_KEY belum dikonfigurasi."
        ? 503
        : 502,
    );
  }

  const encoder = new TextEncoder();
  const responseStream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of completionStream) {
          const content = chunk.choices[0]?.delta.content;
          if (typeof content === "string" && content.length > 0) {
            controller.enqueue(encoder.encode(content));
          }
        }
        controller.close();
      } catch (error) {
        if (!request.signal.aborted) {
          logProviderError(error);
          controller.error(new Error(getSafeProviderError(error, timedOut)));
        }
      } finally {
        clearTimeout(timeout);
        request.signal.removeEventListener("abort", abortForRequest);
      }
    },
    cancel() {
      abortController.abort();
      clearTimeout(timeout);
      request.signal.removeEventListener("abort", abortForRequest);
    },
  });

  return new Response(responseStream, {
    headers: {
      ...responseHeaders,
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
