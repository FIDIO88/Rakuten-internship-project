export type RakutenItemResult = {
  name: string;
  id: string;
  price: number;
  imageUrl: string | null;
  shopName: string;
  reviewAverage: number;
  reviewCount: number;
  url: string;
  tags: string[];
};

export class RakutenApiError extends Error {
  status: number;
  retryAfterSeconds?: number;
  constructor(status: number, statusText: string, retryAfterSeconds?: number) {
    super(`Rakuten API error: ${status} ${statusText}`);
    this.name = "RakutenApiError";
    this.status = status;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

// アプリケーションIDの管理
class RakutenAppIdManager {
  private appIds: string[];
  private currentIndex: number = 0;
  private lastUsed: Map<string, number> = new Map();
  private readonly cooldownMs = 1000; // 1秒のクールダウン

  constructor() {
    const envIds =
      process.env.RAKUTEN_APP_IDS || process.env.RAKUTEN_APP_ID || "";
    this.appIds = envIds
      .split(",")
      .map((id) => id.trim())
      .filter((id) => id.length > 0);

    if (this.appIds.length === 0) {
      throw new Error(
        "RAKUTEN_APP_IDS or RAKUTEN_APP_ID environment variable is required",
      );
    }

    console.log(`Initialized with ${this.appIds.length} Rakuten App IDs`);
  }

  getNextAppId(): string {
    const now = Date.now();

    // 使用可能なIDを探す（クールダウン期間を過ぎているもの）
    for (let i = 0; i < this.appIds.length; i++) {
      const index = (this.currentIndex + i) % this.appIds.length;
      const appId = this.appIds[index];
      const lastUsedTime = this.lastUsed.get(appId) || 0;

      if (now - lastUsedTime >= this.cooldownMs) {
        this.currentIndex = (index + 1) % this.appIds.length;
        this.lastUsed.set(appId, now);
        console.log(`Using App ID ${index + 1}/${this.appIds.length}`);
        return appId;
      }
    }

    // すべてのIDがクールダウン中の場合、最も古いものを使用
    const oldestEntry = Array.from(this.lastUsed.entries()).sort(
      (a, b) => a[1] - b[1],
    )[0];

    if (oldestEntry) {
      const [appId] = oldestEntry;
      this.lastUsed.set(appId, now);
      console.log(`All IDs in cooldown, using oldest: ${appId}`);
      return appId;
    }

    // フォールバック
    const appId = this.appIds[this.currentIndex];
    this.currentIndex = (this.currentIndex + 1) % this.appIds.length;
    this.lastUsed.set(appId, now);
    return appId;
  }
}

// シングルトンインスタンス
const appIdManager = new RakutenAppIdManager();

// 遅延関数
const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

// リトライ機能付きFetch
async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  maxRetries: number = 3,
  baseDelayMs: number = 1000,
): Promise<Response> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      if (attempt > 0) {
        console.log(`Fetch attempt ${attempt + 1}/${maxRetries + 1}: ${url}`);
      }

      const response = await fetch(url, {
        ...options,
        headers: {
          Accept: "application/json",
          ...options.headers,
        },
      });

      if (response.ok) {
        return response;
      }

      // レート制限エラーの場合
      if (response.status === 429) {
        const retryAfter = response.headers.get("Retry-After");
        const retryAfterSeconds = retryAfter ? Number(retryAfter) : undefined;

        if (attempt < maxRetries) {
          const delayMs = retryAfterSeconds
            ? retryAfterSeconds * 1000
            : baseDelayMs * Math.pow(2, attempt);
          console.log(`Rate limited. Retrying after ${delayMs}ms...`);
          await delay(delayMs);
          continue;
        }

        throw new RakutenApiError(
          response.status,
          response.statusText,
          retryAfterSeconds,
        );
      }

      // その他のHTTPエラー
      if (attempt < maxRetries) {
        const delayMs = baseDelayMs * Math.pow(2, attempt);
        console.log(
          `HTTP error ${response.status}. Retrying after ${delayMs}ms...`,
        );
        await delay(delayMs);
        continue;
      }

      throw new RakutenApiError(response.status, response.statusText);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (error instanceof RakutenApiError) {
        throw error; // RakutenApiErrorはそのまま再スロー
      }

      if (attempt < maxRetries) {
        const delayMs = baseDelayMs * Math.pow(2, attempt);
        console.log(
          `Network error: ${lastError.message}. Retrying after ${delayMs}ms...`,
        );
        await delay(delayMs);
        continue;
      }
    }
  }

  throw lastError || new Error("Unknown error occurred");
}

type V2Item = {
  itemName: string;
  itemCode: string;
  itemPrice: number | string;
  mediumImageUrls?: Array<string | { imageUrl: string }>;
  shopName: string;
  reviewAverage?: number | string;
  reviewCount?: number | string;
  itemUrl: string;
  catchcopy?: string;
};
type V2Response = {
  pageCount?: number;
  Items: V2Item[];
};

function getFirstMediumImageUrl(
  arr?: Array<string | { imageUrl: string }>,
): string | null {
  if (!arr || arr.length === 0) return null;
  const head = arr[0];
  return typeof head === "string" ? head : (head?.imageUrl ?? null);
}

function truncateUnicode(str: string, maxLen: number): string {
  const arr = Array.from(str);
  return arr.length <= maxLen ? str : arr.slice(0, maxLen).join("");
}

function extractTagsFromCatchcopy(catchcopy?: string): string[] {
  if (!catchcopy) return [];
  const EXCLUDES = new Set(["あす楽", "ASURAKU", "asuraku"]);

  const normalized = catchcopy
    .replace(/[【】]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];

  const parts = normalized.split(
    /[ \t\n\r、。・/／\|｜,，:：;；\[\]\(\)（）｛｝{}「」『』<>＜＞]/g,
  );

  const cleaned: string[] = [];
  for (let p of parts) {
    p = p
      .replace(
        /^[^0-9A-Za-z\u00C0-\uFFFF一-龥ぁ-んァ-ンー]+|[^0-9A-Za-z\u00C0-\uFFFF一-龥ぁ-んァ-ンー]+$/g,
        "",
      )
      .trim();
    if (!p) continue;
    if (/^[0-9]+$/.test(p)) continue;
    if (Array.from(p).length < 2) continue;
    if (Array.from(p).length > 6) continue;

    const t = truncateUnicode(p, 7);
    if (EXCLUDES.has(t)) continue;
    cleaned.push(t);
  }

  const seen = new Set<string>();
  const result: string[] = [];
  for (const t of cleaned) {
    if (!seen.has(t)) {
      seen.add(t);
      result.push(t);
    }
  }
  return result;
}

const ENDPOINT =
  "https://app.rakuten.co.jp/services/api/IchibaItem/Search/20220601";

export async function searchRakutenItemsV2(
  keyword: string,
  limit: number,
): Promise<RakutenItemResult[]> {
  const results: RakutenItemResult[] = [];
  const perPage = Math.min(30, limit);
  let page = 1;

  const elements = [
    "itemName",
    "itemCode",
    "itemPrice",
    "mediumImageUrls",
    "shopName",
    "reviewAverage",
    "reviewCount",
    "itemUrl",
    "catchcopy",
  ].join(",");

  while (results.length < limit) {
    const appId = appIdManager.getNextAppId();

    const url = new URL(ENDPOINT);
    url.searchParams.set("applicationId", appId);
    url.searchParams.set("keyword", keyword);
    url.searchParams.set("format", "json");
    url.searchParams.set("formatVersion", "2");
    url.searchParams.set("elements", elements);
    url.searchParams.set("hits", String(perPage));
    url.searchParams.set("page", String(page));

    const res = await fetchWithRetry(url.toString());
    const data: V2Response = await res.json();
    const items = data.Items ?? [];
    if (items.length === 0) break;

    for (const it of items) {
      if (results.length >= limit) break;

      results.push({
        name: it.itemName,
        id: it.itemCode,
        price: Number(it.itemPrice),
        imageUrl: getFirstMediumImageUrl(it.mediumImageUrls),
        shopName: it.shopName,
        reviewAverage: Number(it.reviewAverage ?? 0),
        reviewCount: Number(it.reviewCount ?? 0),
        url: it.itemUrl,
        tags: extractTagsFromCatchcopy(it.catchcopy),
      });
    }

    page += 1;
    if (data.pageCount && page > data.pageCount) break;

    // ページ間の遅延（レート制限対策）
    if (results.length < limit && page <= (data.pageCount || 1)) {
      await delay(200); // 200ms遅延
    }
  }

  return results;
}

/**
 * Fetch a single item by itemCode (shopCode:itemCode) using the same v2 API.
 * Returns undefined when the item is not found.
 */
export async function getRakutenItemByCodeV2(
  itemCode: string,
): Promise<RakutenItemResult | undefined> {
  const elements = [
    "itemName",
    "itemCode",
    "itemPrice",
    "mediumImageUrls",
    "shopName",
    "reviewAverage",
    "reviewCount",
    "itemUrl",
    "catchcopy",
  ].join(",");

  const appId = appIdManager.getNextAppId();

  const url = new URL(ENDPOINT);
  url.searchParams.set("applicationId", appId);
  url.searchParams.set("format", "json");
  url.searchParams.set("formatVersion", "2");
  url.searchParams.set("elements", elements);
  url.searchParams.set("itemCode", itemCode);
  url.searchParams.set("hits", "1");

  const res = await fetchWithRetry(url.toString());
  const data: V2Response = await res.json();
  const it = (data.Items ?? [])[0];
  if (!it) return undefined;

  return {
    name: it.itemName,
    id: it.itemCode,
    price: Number(it.itemPrice),
    imageUrl: getFirstMediumImageUrl(it.mediumImageUrls),
    shopName: it.shopName,
    reviewAverage: Number(it.reviewAverage ?? 0),
    reviewCount: Number(it.reviewCount ?? 0),
    url: it.itemUrl,
    tags: extractTagsFromCatchcopy(it.catchcopy),
  };
}

/**
 * Fetch multiple items by itemCode. Missing ones are skipped.
 */
export async function getRakutenItemsByCodesV2(
  itemCodes: string[],
): Promise<RakutenItemResult[]> {
  const results: RakutenItemResult[] = [];
  for (const code of itemCodes) {
    const item = await getRakutenItemByCodeV2(code);
    if (item) results.push(item);

    // アイテム間の遅延（レート制限対策）
    if (itemCodes.indexOf(code) < itemCodes.length - 1) {
      await delay(150); // 150ms遅延
    }
  }
  return results;
}
