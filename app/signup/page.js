"use client";

import Link from "next/link";
import classes from "./page.module.css";
import { signup } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const router = useRouter();

  const [error, setError] = useState(null);

  async function clientAction(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const result = await signup(null, formData);

    if (result.success) {
      router.push("/login?status=success");
    } else {
      setError(result?.message || "Something went wrong");
    }
  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Join the <span className={classes.highlight}>Foodie Community</span>
        </h1>
        <p>Create an account to start sharing your world-class recipes.</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} onSubmit={clientAction}>
          <div className={classes.row}>
            <p>
              <label htmlFor="first-name">First Name</label>
              <input type="text" id="first-name" name="firstName" required />
            </p>
            <p>
              <label htmlFor="last-name">Last Name</label>
              <input type="text" id="last-name" name="lastName" required />
            </p>
          </div>
          <p>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required />
          </p>
          <p>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </p>
          {error && (
            <p className={classes.error} style={{ color: "#ff8a8a" }}>
              {error}
            </p>
          )}
          <div className={classes.actions}>
            <button type="submit">Create Account</button>
          </div>

          <p className={classes.toggle}>
            Already have an account? <Link href="/login">Login here</Link>
          </p>
        </form>
      </main>
    </>
  );
}
