const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  if (response.status === 204) return null;

  if (!response.ok) {
    // TAMBAHKAN LOG INI:
    const errorBody = await response.text();
    console.error(`API Error on ${url}:`, errorBody);

    throw new Error(errorBody || `Error ${response.status}`);
  }

  return await response.json();
}
