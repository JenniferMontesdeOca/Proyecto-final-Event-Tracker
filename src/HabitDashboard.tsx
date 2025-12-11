import React from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import { useSelector } from "react-redux";
import { RootState } from "./store";
import { useHabitStats } from "./hooks/useHabitStats";

export default function HabitDashboard() {
  const habits = useSelector((state: RootState) => state.habits.habits);
  const stats = useHabitStats(habits);

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>HabitTracker</h1>
          <p className="app-subtitle">
            Gestiona tus hábitos diarios y visualiza tu progreso.
          </p>
        </div>
        <div className="stats-card">
          <p>Total: <strong>{stats.total}</strong></p>
          <p>Completados: <strong>{stats.completed}</strong></p>
          <p>Avance: <strong>{stats.percent}%</strong></p>
        </div>
      </header>

      <main className="app-layout">
        <section className="column">
          <HabitForm />
        </section>
        <section className="column">
          <HabitList />
        </section>
      </main>

      <footer className="app-footer">
        <span>React Avanzado · HabitTracker · Universidad Galileo</span>
      </footer>
    </div>
  );
}
