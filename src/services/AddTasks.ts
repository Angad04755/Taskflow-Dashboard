const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function AddTasks(title: string) {
    const res = await fetch(`${BASE_URL}/todos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            userId: 1,
            title,
            completed: false,
        })
    })
    if (!res.ok) {
        throw new Error("something went wrong");
    }
    return res.json();
}

