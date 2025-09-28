import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todo: [],
  pending: [],
  completed: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { id, name, deadline, priority } = action.payload;
      state.todo.push({ id, name, deadline, priority, isImportant: false });
    },
    deleteTask: (state, action) => {
      const { taskId, column } = action.payload;
      state[column] = state[column].filter((task) => task.id !== taskId);
    },
    editTask: (state, action) => {
      const { id, column, updatedTask } = action.payload;
      const taskIndex = state[column].findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        state[column][taskIndex] = { ...state[column][taskIndex], ...updatedTask };
      }
    },
    moveTask: (state, action) => {
      const { task, fromColumn, toColumn } = action.payload;
      state[fromColumn] = state[fromColumn].filter((t) => t.id !== task.id);
      state[toColumn].push(task);
    },
    toggleImportance: (state, action) => {
        const { id, column } = action.payload;
        const task = state[column].find((task) => task.id === id);
        if (task) {
          task.important = !task.important; 
        }
      },
    loadTasks: (state, action) => {
      return action.payload; 
    },
  },
});

export const { addTask, deleteTask, editTask, moveTask, toggleImportance, loadTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
