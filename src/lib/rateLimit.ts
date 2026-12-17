import { chatLimits } from "@/constants/chat";

const minuteWindowMs = 60 * 1000;
const hourWindowMs = 60 * minuteWindowMs;
// TODO: ganti ke Redis/Upstash untuk produksi serverless
const requestTimesByIp = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function checkChatRateLimit(
  ip: string,
  now: number = Date.now(),
): RateLimitResult {
  for (const [storedIp, timestamps] of requestTimesByIp) {
    const recentTimestamps = timestamps.filter(
      (timestamp) => now - timestamp < hourWindowMs,
    );
    if (recentTimestamps.length === 0) requestTimesByIp.delete(storedIp);
    else requestTimesByIp.set(storedIp, recentTimestamps);
  }

  const timestamps = requestTimesByIp.get(ip) ?? [];
  const minuteTimestamps = timestamps.filter(
    (timestamp) => now - timestamp < minuteWindowMs,
  );
  const hourTimestamps = timestamps.filter(
    (timestamp) => now - timestamp < hourWindowMs,
  );
  const retryTimes: number[] = [];

  if (minuteTimestamps.length >= chatLimits.requestsPerMinute) {
    retryTimes.push(minuteTimestamps[0] + minuteWindowMs);
  }
  if (hourTimestamps.length >= chatLimits.requestsPerHour) {
    retryTimes.push(hourTimestamps[0] + hourWindowMs);
  }

  if (retryTimes.length > 0) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((Math.max(...retryTimes) - now) / 1000),
      ),
    };
  }

  timestamps.push(now);
  requestTimesByIp.set(ip, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}
