import { useState } from "react";
import type { FormEvent } from "react";
import { AddTasks } from "../../services/AddTasks";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { AddTask } from "../../redux/slices/TaskSlice";
import "./InputTask.css";

function InputTask() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAddTask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a task.");
      return;
    }

    try {
      const newTask = await AddTasks(title);
        console.log("New task:", newTask);

      dispatch(AddTask(newTask));

      setTitle("");

      toast.success("Task added successfully.");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong.");
      }
    }
  };

  return (
    <form className="form-container" onSubmit={handleAddTask}>
      <input
        type="text"
        placeholder="Write Something..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="btn" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default InputTask;