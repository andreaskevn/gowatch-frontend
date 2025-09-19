export async function apiFetch<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const res = await fetch(`http://localhost:8080/api${url}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      console.log(res);
      throw new Error(await res.text());
    }

    const data = await res.json();
    console.log("API Response:", data);
    return data;
  } catch (error) {
    console.error("Error fetching API:", error);
    throw error;
  }
}

// export async function getMovies() {
//   return apiFetch<any[]>("/movies", {
//     method: "GET",
//   });
// }
