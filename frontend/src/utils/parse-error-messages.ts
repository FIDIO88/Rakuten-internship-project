// Extracts human-readable error messages from various API error shapes.
// Supports:
// - { success: false, message: string }
// - { success: false, error: Array<{ message?: string, ... }> }
// - Plain text responses
// Returns a list of messages (deduplicated, order preserved).

import { toaster } from "@/components/ui/toaster";

export function extractErrorMessagesFromData(data: unknown): string[] {
  const messages: string[] = [];

  const push = (v: unknown) => {
    if (typeof v === "string" && v.trim()) messages.push(v.trim());
  };

  // 型ガード: 任意のオブジェクト
  const isRecord = (v: unknown): v is Record<string, unknown> =>
    !!v && typeof v === "object";

  type PathSeg = { type?: unknown; key?: unknown } | string | number | null;

  // バリデーションエラー項目を「param: message」に整形
  const formatValidationItem = (item: unknown): string | null => {
    if (!isRecord(item)) return null;
    const msg = typeof item.message === "string" ? item.message : null;
    if (!msg) return null;

    // path からフィールド名を推定
    let param: string | undefined;
    const path = item.path as unknown;
    if (Array.isArray(path)) {
      // 最後に現れる object セグメントの key を優先
      for (let i = path.length - 1; i >= 0; i--) {
        const seg = path[i] as PathSeg;
        if (isRecord(seg) && typeof seg.key === "string" && seg.key) {
          param = seg.key;
          break;
        }
      }
    } else if (typeof path === "string" && path) {
      param = path;
    }

    return param ? `${param}: ${msg}` : msg;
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
          const formatted = formatValidationItem(item);
          if (formatted) push(formatted);
          else if (item && typeof item === "object" && "message" in item) {
            push((item as { message?: unknown }).message);
          }
        }
      } else if (col && typeof col === "object") {
        const formatted = formatValidationItem(col);
        if (formatted) push(formatted);
      }
    }

    // Top-level validation object
    if (
      isRecord(anyData) &&
      (anyData as { kind?: unknown }).kind === "validation" &&
      typeof (anyData as { message?: unknown }).message === "string"
    ) {
      const formatted = formatValidationItem(anyData);
      if (formatted) push(formatted);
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

/**
 * 認証エラーをトーストで表示する
 */
export function showAuthErrorToast(title: string, messages: string[]): void {
  const description =
    messages.length > 0 ? messages.join("\n") : "認証に失敗しました";

  toaster.error({
    title,
    description,
    duration: 5000,
  });
}

/**
 * 認証成功をトーストで表示する
 */
export function showAuthSuccessToast(
  title: string,
  description?: string
): void {
  toaster.success({
    title,
    description: description || "操作が完了しました",
    duration: 3000,
  });
}
