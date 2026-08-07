import "./TaskItem.css";
import { useNavigate } from "react-router-dom";
import type { Task } from "../../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  const navigate = useNavigate();

  return (
    <div
      className="task-item"
      onClick={() => navigate(`/tasks/${task.id}`)}
    >
      <input
        type="checkbox"
        checked={task.completed === true}
        onClick={(e) => e.stopPropagation()}
        onChange={() => onToggle(task.id)}
      />

      <p
        className={`task-title ${
          task.completed ? "completed" : ""
        }`}
      >
        {task.title}
      </p>

      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
      >
        Delete
      </button>
    </div>
  );
}