import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../redux/store";
import {
  SetTask,
  DeleteTask,
  UpdateTask,
} from "../../redux/slices/TaskSlice";

import { GetTasks } from "../../services/GetTasks";
import { DeleteTask as DeleteTaskApi } from "../../services/DeleteTask";
import { toggleTask } from "../../services/UpdateTask";

import TaskItem from "../ui/Taskitem";
import InputTask from "./InputTask";

import "./TaskList.css";

export default function TaskList() {
  const dispatch = useDispatch<AppDispatch>();

  const tasks = useSelector(
    (state: RootState) => state.task.items
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const completedTasks = tasks.filter((item) => item.completed === true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await GetTasks();

        dispatch(SetTask(data));
      } catch (error) {
        console.error(error);
        setError("Failed to fetch tasks.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [dispatch]);

  const handleToggle = async (id: number) => {
    try {
      const task = tasks.find((item) => item.id === id);

      if (!task) return;

      await toggleTask(id, !task.completed);

      dispatch(UpdateTask(id));
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await DeleteTaskApi(id);

      dispatch(DeleteTask(id));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>{error}</p>

        <button
          className="retry-btn"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty">
        No Tasks Found
      </div>
    );
  }

  return (
    <div className="task-page">
      <InputTask />
    <span className="task-count">Completed Tasks: {completedTasks.length}</span>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}