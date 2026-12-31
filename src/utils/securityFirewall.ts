export interface FirewallCheckResult {
  allowed: boolean;
  reason?: string;
}

const SUSPICIOUS_PATTERNS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /<\s*script\b/i, label: 'Script tag blocked' },
  { pattern: /javascript\s*:/i, label: 'Unsafe URI scheme blocked' },
  { pattern: /vbscript\s*:/i, label: 'Unsafe URI scheme blocked' },
  { pattern: /data\s*:\s*text\/html/i, label: 'HTML data URI blocked' },
  { pattern: /\bon(error|load|click|mouseover|focus)\s*=/i, label: 'Inline event handler blocked' },
  { pattern: /\b(document\.cookie|window\.location|eval\s*\()\b/i, label: 'Unsafe script expression blocked' },
  { pattern: /('|\b)\s*(union\s+select|drop\s+table|insert\s+into|delete\s+from)\b/i, label: 'SQL-style injection pattern blocked' },
  { pattern: /(\.\.\/|\.\.\\){2,}/, label: 'Path traversal pattern blocked' },
];

export function inspectInputPayload(value: string): FirewallCheckResult {
  for (const rule of SUSPICIOUS_PATTERNS) {
    if (rule.pattern.test(value)) {
      return {
        allowed: false,
        reason: 'Unsafe characters or script-like patterns are not allowed in this field.',
      };
    }
  }
  return { allowed: true };
}

export function isValidHttpUrl(value: string): boolean {
  if (!value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function checkSubmissionRateLimit(
  storageKey: string,
  maxAttempts = 3,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  try {
    const raw = sessionStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const timestamps = Array.isArray(parsed)
      ? parsed.filter((t): t is number => typeof t === 'number' && now - t < windowMs)
      : [];

    if (timestamps.length >= maxAttempts) {
      const oldest = timestamps[0];
      const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
      return { allowed: false, retryAfterSeconds };
    }

    return { allowed: true, retryAfterSeconds: 0 };
  } catch {
    return { allowed: true, retryAfterSeconds: 0 };
  }
}

export function recordSubmissionAttempt(
  storageKey: string,
  windowMs = 10 * 60 * 1000
): void {
  const now = Date.now();
  try {
    const raw = sessionStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const timestamps = Array.isArray(parsed)
      ? parsed.filter((t): t is number => typeof t === 'number' && now - t < windowMs)
      : [];
    timestamps.push(now);
    sessionStorage.setItem(storageKey, JSON.stringify(timestamps));
  } catch {
    // Ignore storage access errors
  }
}
