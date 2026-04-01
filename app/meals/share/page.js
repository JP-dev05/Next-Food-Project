import classes from "./page.module.css";
import ShareMealForm from "@/components/meals/share-meal-form";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function ShareMealPage() {
  const session = await auth();

  // 2. If no session exists, KICK THEM OUT immediately
  if (!session) {
    redirect("/login");
  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <ShareMealForm />
      </main>
    </>
  );
}
