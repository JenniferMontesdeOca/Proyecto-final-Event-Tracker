# HabitTracker - Proyecto Final React Avanzado

Aplicación de gestión de hábitos personales creada con **React + TypeScript**, **Redux Toolkit**, **Formik** y **Yup**.

Cumple con todos los puntos solicitados en el enunciado:

- Tipado del modelo `Habit` (`src/models/Habit.ts`)
- Función utilitaria `formatHabit`
- Slice de Redux Toolkit para hábitos (`src/features/habits/habitsSlice.ts`)
- Componente de presentación `HabitCard`
- Lista genérica con TypeScript `GenericList`
- Hook personalizado `useHabitStats` (usa `useMemo`)
- Formulario con Formik + Yup `HabitForm`
- Lista de hábitos conectada a Redux `HabitList`
- Componente principal `HabitDashboard`

## Cómo correr el proyecto

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en desarrollo:

```bash
npm run dev
```

3. Abrir en el navegador la URL que indique Vite (normalmente `http://localhost:5173`).

¡Listo! Ya puedes gestionar tus hábitos y revisar tu progreso visualmente.
