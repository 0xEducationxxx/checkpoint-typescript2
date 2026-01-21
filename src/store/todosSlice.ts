import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Todo {
  id: number;
  description: string;
  isDone: boolean;
}

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      state.todos.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTask: (state, action: PayloadAction<number>) => {
      const task = state.todos.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
  },
});

export const { addTask, toggleTask } = todosSlice.actions;
export default todosSlice.reducer;
