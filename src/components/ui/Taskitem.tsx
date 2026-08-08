import "./TaskItem.css";
import { useNavigate } from "react-router-dom";
import type { Task } from "../../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  const navigate = useNavigate();

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
      />

      <p
        className={`task-title ${task.completed ? "completed" : ""}`}
        onClick={() => navigate(`/tasks/${task.id}`)}
      >
        {task.title}
      </p>

      <button
        className="delete-btn"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}

