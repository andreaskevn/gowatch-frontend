import { apiFetch } from "@/lib/api";
import { Product } from "@/types/product";

export async function getMovies(): Promise<Product[]> {
  try {
    const data = await apiFetch<Product[]>("/movies", {
      method: "GET",
    });
    console.log("Fetched movies:", data);
  
    return data;
  } catch (e){
    console.log("Error API Movies", e)
    return [];
  }
}


// export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
//   const token = Cookie.("token"); // pastikan waktu login disimpan
//   const res = await fetch(`http://localhost:8080/api${endpoint}`, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     },
//     credentials: "include", // kalau pakai cookie
//   });

//   if (!res.ok) {
//     throw new Error(`API error ${res.status}`);
//   }

//   return res.json();
// }
