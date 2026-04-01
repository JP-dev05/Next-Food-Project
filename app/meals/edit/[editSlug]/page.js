import { getMeal } from "@/lib/meals";
import ShareMealForm from "@/components/meals/share-meal-form";
import classes from "./page.module.css";

export default async function EditMealPage({ params }) {
  const { editSlug } = await params;

  const meal = await getMeal(editSlug);

  if (!meal) {
    return <p>Meal not found!</p>;
  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Edit <span className={classes.highlight}>{meal.title}</span>
        </h1>
      </header>
      <main className={classes.main}>
        <ShareMealForm meal={meal} />
      </main>
    </>
  );
}
