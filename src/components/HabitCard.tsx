import React from "react";
import { Habit } from "../models/Habit";
import { useDispatch } from "react-redux";
import { toggleHabit, deleteHabit } from "../features/habits/habitsSlice";

interface Props {
  habit: Habit;
}

export default function HabitCard({ habit }: Props) {
  const dispatch = useDispatch();

  return (
    <div
      className={habit.completed ? "habit-card habit-card--completed" : "habit-card"}
    >
      <div className="habit-card__header">
        <h3>{habit.name}</h3>
        <span className="habit-card__badge">{habit.category}</span>
      </div>

      <p className="habit-card__frequency">Frecuencia: {habit.frequency}</p>

      <div className="habit-card__actions">
        <button
          className="btn btn--primary"
          onClick={() => dispatch(toggleHabit(habit.id))}
        >
          {habit.completed ? "Marcar incompleto" : "Completar"}
        </button>

        <button
          className="btn btn--danger"
          onClick={() => dispatch(deleteHabit(habit.id))}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
