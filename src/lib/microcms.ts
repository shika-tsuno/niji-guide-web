import { createClient } from "microcms-js-sdk";

const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = process.env.MICROCMS_API_KEY;

if (!serviceDomain || !apiKey) {
  throw new Error("MICROCMS_SERVICE_DOMAIN and MICROCMS_API_KEY must be set");
}

export const client = createClient({ serviceDomain, apiKey });

export type Guideline = {
  id: string;
  title: string;
  cover?: { url: string; height: number; width: number };
  category?: string[];
  source?: string;
  company?: string;
  aliases?: string;
  summary?: string;
  lastCheckedAt?: string;
  publishedAt: string;
  revisedAt: string;
};

const LIST_FIELDS =
  "id,title,category,source,company,aliases,summary,lastCheckedAt,publishedAt,revisedAt";

export async function getAllGuidelines(): Promise<Guideline[]> {
  return client.getAllContents<Guideline>({
    endpoint: "guidelines",
    queries: {
      fields: LIST_FIELDS,
      orders: "-publishedAt",
    },
  });
}

export async function getGuidelines(params?: {
  q?: string;
  category?: string;
  limit?: number;
  offset?: number;
}) {
  const filters: string[] = [];
  if (params?.category) {
    filters.push(`category[contains]${params.category}`);
  }

  return client.get<{ contents: Guideline[]; totalCount: number }>({
    endpoint: "guidelines",
    queries: {
      fields: LIST_FIELDS,
      limit: params?.limit ?? 100,
      offset: params?.offset ?? 0,
      q: params?.q,
      filters: filters.length ? filters.join("[and]") : undefined,
      orders: "-publishedAt",
    },
  });
}

export async function getGuideline(id: string) {
  return client.get<Guideline>({
    endpoint: "guidelines",
    contentId: id,
  });
}

export const CATEGORIES = [
  "雑誌",
  "出版社",
  "アニメ",
  "マンガ",
  "VTuber",
  "ゲーム",
] as const;
