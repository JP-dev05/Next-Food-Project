"use client";

import { shareMeal, updateMealAction } from "@/lib/actions";
import ImagePicker from "./image-picker";
import MealsFormSubmit from "./meals-form-submit";
import classes from "./share-meal-form.module.css";
import { useActionState } from "react";

export default function ShareMealForm({ meal }) {
  const formSubmitAction = meal ? updateMealAction : shareMeal;

  const [currentFormState, formAction] = useActionState(formSubmitAction, {
    message: null,
    values: meal || {},
  });

  return (
    <form className={classes.form} action={formAction}>
      {meal && <input type="hidden" name="slug" value={meal.slug} />}
      <p>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          required
          defaultValue={currentFormState.values?.title || meal?.title || ""}
        />
      </p>
      <p>
        <label htmlFor="summary">Short Summary</label>
        <input
          type="text"
          id="summary"
          name="summary"
          required
          defaultValue={currentFormState.values?.summary || meal?.summary || ""}
        />
      </p>
      <p>
        <label htmlFor="instructions">Instructions</label>
        <textarea
          id="instructions"
          name="instructions"
          rows="10"
          required
          defaultValue={
            currentFormState.values?.instructions || meal?.instructions || ""
          }
        ></textarea>
      </p>
      <ImagePicker
        label={"Your Image"}
        name="image"
        initialImage={meal?.image}
        fill
      />
      {currentFormState.message && <p>{currentFormState.message}</p>}
      <p className={classes.actions}>
        <MealsFormSubmit label={meal ? "Update Meal" : "Share Meal"} />
      </p>
    </form>
  );
}
