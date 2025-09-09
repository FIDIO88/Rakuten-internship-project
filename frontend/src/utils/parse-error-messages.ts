// Extracts human-readable error messages from various API error shapes.
// Supports:
// - { success: false, message: string }
// - { success: false, error: Array<{ message?: string, ... }> }
// - Plain text responses
// Returns a list of messages (deduplicated, order preserved).

export function extractErrorMessagesFromData(data: unknown): string[] {
  const messages: string[] = [];

  const push = (v: unknown) => {
    if (typeof v === "string" && v.trim()) messages.push(v.trim());
  };

  if (typeof data === "string") {
    push(data);
    return dedupe(messages);
  }

  if (data && typeof data === "object") {
    const anyData = data as {
      success?: unknown;
      message?: unknown;
      error?: unknown;
      errors?: unknown;
    };

    // Prefer explicit API contract: { success:false, message:string }
    if (anyData.success === false && typeof anyData.message === "string") {
      push(anyData.message);
    }

    // Validation arrays: error | errors
    const collections = [anyData.error, anyData.errors];
    for (const col of collections) {
      if (Array.isArray(col)) {
        for (const item of col) {
          if (item && typeof item === "object" && "message" in item) {
            const m = (item as { message?: unknown }).message;
            push(m);
          }
        }
      }
    }

    // Fallback: top-level message if not covered above
    if (typeof anyData.message === "string") {
      push(anyData.message);
    }

    return dedupe(messages);
  }

  return [];
}

export async function parseErrorMessages(res: Response): Promise<string[]> {
  // Try JSON first
  try {
    const json = await res.clone().json();
    const msgs = extractErrorMessagesFromData(json);
    if (msgs.length) return msgs;
  } catch {}

  // Fallback to text
  try {
    const text = await res.clone().text();
    const msgs = extractErrorMessagesFromData(text);
    if (msgs.length) return msgs;
  } catch {}

  return [];
}

function dedupe(arr: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of arr) {
    if (!seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  }
  return out;
}
