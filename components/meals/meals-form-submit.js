"use client";

import { useFormStatus } from "react-dom";

export default function MealsFormSubmit({ label }) {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending}>{pending ? "Submitting..." : label}</button>
  );
}
