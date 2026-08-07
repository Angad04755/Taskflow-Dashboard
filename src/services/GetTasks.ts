const BASE_URL = import.meta.env.VITE_BASE_URL

export async function GetTasks() {
  const response = await fetch(`${BASE_URL}/todos?_limit=10`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tasks.");
  }

  return response.json();
}