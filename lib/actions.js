"use server";

import { redirect } from "next/navigation";
import { saveMeal, updateMeal } from "./meals";
import { deleteMeal } from "./meals";
import { revalidatePath } from "next/cache";
import { signIn, auth } from "@/auth";
import { AuthError } from "next-auth";
import { saveUser } from "./meals"; // Import your new function

function isValid(meal, isEdit = false) {
  const isInvalidText = (text) => !text || text.trim() === "";

  // 1. Check the text fields
  const invalidText = isInvalidText(meal.title) || isInvalidText(meal.summary);
  const invalidImage = !isEdit && (!meal.image || meal.image.size === 0);

  // We removed the email check because it comes from the session now
  return !invalidText && !invalidImage;
}
export async function login(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, message: "Invalid credentials." };
    }
    if (error.message?.includes("NEXT_REDIRECT")) throw error;
    return { success: false, message: "Server configuration issue." };
  }
}

export async function signup(prevState, formData) {
  const user = {
    name: `${formData.get("firstName")} ${formData.get("lastName")}`.trim(),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  try {
    saveUser(user);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.message || "An error occurred during sign up.",
    };
  }
}

export async function shareMeal(prevState, formData) {
  const session = await auth();

  if (!session) {
    return { message: "You must be logged in to share a meal." };
  }

  const meal = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    image: formData.get("image"),
    creator: session.user.name,
    creator_email: session.user.email,
  };

  if (!isValid(meal)) {
    return {
      message: "Invalid Input.",
      values: meal,
    };
  }
  await saveMeal(meal, session.user.id);

  revalidatePath("/meals");

  redirect("/meals");
}

export async function updateMealAction(prevState, formData) {
  const slug = formData.get("slug");
  const session = await auth();

  if (!session) {
    return { message: "You must be logged in to edit meals." };
  }

  const meal = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    image: formData.get("image"),
  };

  if (!isValid(meal, true)) return { message: "Invalid Input." };

  try {
    await updateMeal(slug, meal, session.user.id);
  } catch (error) {
    return { message: error.message || "Failed to update meal." };
  }
  revalidatePath("/meals");
  revalidatePath(`/meals/${slug}`);
  redirect("/meals");
}

export async function deleteMealAction(formData) {
  const slug = formData.get("slug");
  const session = await auth();

  if (!session || !slug) {
    return { message: "Unauthorized or missing slug." };
  }

  await deleteMeal(slug, session.user.id);

  revalidatePath("/meals");
}
