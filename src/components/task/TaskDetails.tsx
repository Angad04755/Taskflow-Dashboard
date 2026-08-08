import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Task } from "../../types/Task";
import { getTaskById } from "../../services/GetTaskById";
import { DeleteTask } from "../../services/DeleteTask";
import "./TaskDetails.css";
import { toast } from "sonner";
import { SyncLoader } from "react-spinners";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        setError("");

        if (!id) return;

        const data = await getTaskById(id);
        setTask(data);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch task.");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  const handleDelete = async () => {
    if (!task) return;

    try {
      await DeleteTask(task.id);
      toast.success("Task Deleted");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return <div className="details-loading"><SyncLoader/></div>;
  }

  if (error) {
    return <div className="details-error">{error}</div>;
  }

  if (!task) {
    return <div className="details-error">Task not found.</div>;
  }

  return (
    <div className="details-container">
      <div className="details-card">
        <h1>Task Details</h1>

        <div className="details-row">
          <span>Task ID</span>
          <p>{task.id}</p>
        </div>

        <div className="details-row">
          <span>User ID</span>
          <p>{task.userId}</p>
        </div>

        <div className="details-row">
          <span>Title</span>
          <p>{task.title}</p>
        </div>

        <div className="details-row">
          <span>Status</span>
          <p>{task.completed ? "Completed" : "Pending"}</p>
        </div>

        <div className="description">
          <h3>Description</h3>

          <p>
            This is a placeholder description for the selected task.
            The JSONPlaceholder API does not provide a description
            field, so this text is displayed as required by the
            assignment.
          </p>
        </div>

        <div className="actions">
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            Back
          </button>

          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}