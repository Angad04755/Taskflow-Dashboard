const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function getTaskById(id: string) {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch task.");
  }

  return response.json();
}