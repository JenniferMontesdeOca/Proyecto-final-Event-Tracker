import { Habit } from "../models/Habit";
import { useMemo } from "react";

export function useHabitStats(habits: Habit[]) {
  return useMemo(() => {
    const total = habits.length;
    const completed = habits.filter((h) => h.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return {
      total,
      completed,
      percent,
    };
  }, [habits]);
}
