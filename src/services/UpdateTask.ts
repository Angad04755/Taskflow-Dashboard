const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function toggleTask(id: number, completed: boolean) {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      completed,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update task.");
  }

  return response.json();
}