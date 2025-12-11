import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Habit } from "../../models/Habit";

export interface HabitsState {
  habits: Habit[];
}

const initialState: HabitsState = {
  habits: [],
};

export const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Habit>) => {
      state.habits.push(action.payload);
    },
    toggleHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.map((h) =>
        h.id === action.payload ? { ...h, completed: !h.completed } : h
      );
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter((h) => h.id !== action.payload);
    },
  },
});

export const { addHabit, toggleHabit, deleteHabit } = habitsSlice.actions;
export default habitsSlice.reducer;
