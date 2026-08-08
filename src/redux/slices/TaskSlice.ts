import { createSlice } from "@reduxjs/toolkit";
import type { Task } from "../../types/Task";

interface TaskStateProps {
    items: Task[],
}

const initialState: TaskStateProps = {
    items: [],
}

const TaskSlice = createSlice({
    name: "task",
    initialState,

    reducers: {
        SetTask: (state, action) => {
            state.items = action.payload
        },
        AddTask: (state, action) => {
            state.items = [action.payload, ...state.items]
        },
        DeleteTask: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload)
        },
        UpdateTask: (state, action) => {
            const task = state.items.find((item) => item.id === action.payload);

            if (task) {
                task.completed = !task.completed;
            }
        }
    }
})

export const { SetTask, AddTask, DeleteTask, UpdateTask } = TaskSlice.actions;
export default TaskSlice.reducer;