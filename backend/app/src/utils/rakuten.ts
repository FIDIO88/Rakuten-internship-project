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
    const url = new URL(ENDPOINT);
    url.searchParams.set("applicationId", String(process.env.RAKUTEN_APP_ID));
    url.searchParams.set("keyword", keyword);
    url.searchParams.set("format", "json");
    url.searchParams.set("formatVersion", "2");
    url.searchParams.set("elements", elements);
    url.searchParams.set("hits", String(perPage));
    url.searchParams.set("page", String(page));

    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      const ra = res.headers.get("Retry-After");
      const retryAfterSeconds = ra ? Number(ra) : undefined;
      throw new RakutenApiError(res.status, res.statusText, retryAfterSeconds);
    }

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

  const url = new URL(ENDPOINT);
  url.searchParams.set("applicationId", String(process.env.RAKUTEN_APP_ID));
  url.searchParams.set("format", "json");
  url.searchParams.set("formatVersion", "2");
  url.searchParams.set("elements", elements);
  url.searchParams.set("itemCode", itemCode);
  url.searchParams.set("hits", "1");

  const res = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    const ra = res.headers.get("Retry-After");
    const retryAfterSeconds = ra ? Number(ra) : undefined;
    throw new RakutenApiError(res.status, res.statusText, retryAfterSeconds);
  }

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
  }
  return results;
}
