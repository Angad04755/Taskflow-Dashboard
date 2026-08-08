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
import { SyncLoader } from "react-spinners";
import TaskItem from "../ui/Taskitem";
import InputTask from "./InputTask";

import "./TaskList.css";
import { toast } from "sonner";

export default function TaskList() {
  const dispatch = useDispatch<AppDispatch>();

  const tasks = useSelector(
    (state: RootState) => state.task.items
  );

  const [loading, setLoading] = useState(true);
  const completedTasks = tasks.filter((item) => item.completed === true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);

        const data = await GetTasks();

        dispatch(SetTask(data));
      } catch (error: any) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleToggle = async (id: number) => {
    try {
      const task = tasks.find((item) => item.id === id);

      if (!task) return;

      await toggleTask(id, !task.completed);

      dispatch(UpdateTask(id));
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await DeleteTaskApi(id);

      dispatch(DeleteTask(id));
      toast.success("Task Deleted")
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div className="loading"><SyncLoader/></div>;
  }

  if (!tasks) {
    return (
      <div className="error">
        <p>Couldn't Load Tasks Currently</p>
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
            onToggle={() => handleToggle(task.id)}
            onDelete={() => handleDelete(task.id)}
          />
        ))}
      </div>
    </div>
  );
}