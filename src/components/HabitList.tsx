import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import HabitCard from "./HabitCard";
import { GenericList } from "./GenericList";

export default function HabitList() {
  const habits = useSelector((state: RootState) => state.habits.habits);

  if (habits.length === 0) {
    return (
      <div className="card empty-card">
        <p>Aún no tienes hábitos. ¡Crea el primero arriba! ✨</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Mis hábitos</h2>
      <GenericList
        items={habits}
        renderItem={(habit) => <HabitCard habit={habit} />}
      />
    </div>
  );
}
