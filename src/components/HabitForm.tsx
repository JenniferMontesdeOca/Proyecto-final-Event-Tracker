import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addHabit } from "../features/habits/habitsSlice";
import { Habit } from "../models/Habit";
import { v4 as uuid } from "uuid";

interface HabitFormValues {
  name: string;
  category: string;
  frequency: string;
}

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Debe tener mínimo 3 caracteres")
    .required("Requerido"),
});

const initialValues: HabitFormValues = {
  name: "",
  category: "mindset",
  frequency: "daily",
};

export default function HabitForm() {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        const newHabit: Habit = {
          id: uuid(),
          name: values.name,
          category: values.category,
          frequency: values.frequency as Habit["frequency"],
          completed: false,
        };

        dispatch(addHabit(newHabit));
        resetForm();
      }}
    >
      <Form className="card form-card">
        <h2>Nuevo hábito</h2>

        <div className="form-group">
          <label htmlFor="name">Nombre</label>
          <Field id="name" name="name" placeholder="Leer 10 páginas" />
          <ErrorMessage name="name" component="div" className="form-error" />
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría</label>
          <Field as="select" id="category" name="category">
            <option value="mindset">Mindset</option>
            <option value="salud">Salud</option>
            <option value="productividad">Productividad</option>
          </Field>
        </div>

        <div className="form-group">
          <label htmlFor="frequency">Frecuencia</label>
          <Field as="select" id="frequency" name="frequency">
            <option value="daily">Diario</option>
            <option value="weekly">Semanal</option>
            <option value="monthly">Mensual</option>
          </Field>
        </div>

        <button type="submit" className="btn btn--primary btn--full">
          Agregar hábito
        </button>
      </Form>
    </Formik>
  );
}
