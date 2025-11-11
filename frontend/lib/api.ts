const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function normalizeHeaders(headers?: HeadersInit): Record<string, string> {
  if (!headers) return {};
  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }
  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }
  return headers;
}

async function fetchApi<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      Accept: "application/json",
      ...normalizeHeaders(init?.headers),
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export type TasteProfile = {
  id: number;
  liked_notes: string[];
  disliked_notes: string[];
  liked_fragrances: string[];
  disliked_fragrances: string[];
};

export type User = {
  id: number;
  name: string;
  email: string;
  bio?: string | null;
  profile_picture?: string | null;
  taste_profile?: TasteProfile | null;
};

export type Fragrance = {
  id: number;
  name: string;
  brand: string;
  notes: string[];
  accords: string[];
  performance?: string | null;
  sillage?: string | null;
  season?: string | null;
  description?: string | null;
  images: string[];
  price_range?: string | null;
  retailer_links: string[];
};

export type Review = {
  id: number;
  user_id: number;
  fragrance_id: number;
  rating: number;
  review_text: string;
  created_at: string;
};

export type Store = {
  id: number;
  fragrance_id: number;
  name: string;
  address?: string | null;
  country?: string | null;
  supported_brands: string[];
};

export type Recommendation = {
  fragrance_id: number;
  name: string;
  brand: string;
  reason: string;
};

export function fetchRecommendations(userId: number) {
  return fetchApi<Recommendation[]>(`/recommendations/${userId}`);
}

export function fetchFragrances() {
  return fetchApi<Fragrance[]>("/fragrances");
}

export function fetchFragrance(id: string) {
  return fetchApi<Fragrance>(`/fragrance/${id}`);
}

export function fetchReviews(fragranceId: string) {
  return fetchApi<Review[]>(`/reviews/${fragranceId}`);
}

export function fetchRetailers(fragranceId: string) {
  return fetchApi<Store[]>(`/retailers/${fragranceId}`);
}

export function fetchUser(userId: number) {
  return fetchApi<User>(`/user/${userId}`);
}
