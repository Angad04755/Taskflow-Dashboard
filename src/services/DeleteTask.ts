const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function DeleteTask(id: number) {

    const res = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    })
    if (!res.ok) {
        throw new Error("Something went wrong");
    }

}
