"use client";
import classes from "./page.module.css";
import modalClasses from "@/components/meals/info-modal.module.css";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { login } from "@/lib/actions";
import { useEffect, useState } from "react";
import InfoModal from "@/components/meals/info-modal";

export default function LoginPage() {
  const router = useRouter();
  const { update } = useSession();
  const searchParams = useSearchParams();

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get("status") === "success") {
      setIsSuccessOpen(true);
    }
  }, [searchParams]);

  async function clientAction(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const result = await login(formData);

    if (result.success) {
      // 2. This tells Next.js to refresh the data without a full reload
      await update();
      // 3. Move the user to the meals page
      router.push("/meals");
    }
  }

  return (
    <>
      <InfoModal isOpen={isSuccessOpen}>
        <div className={modalClasses.modalContent}>
          <h2>Account Created!</h2>
          <p>
            Welcome to the community! Your account is ready. Please{" "}
            <strong>log in</strong> to start sharing your meals.
          </p>
          <div className={modalClasses.modalActions}>
            <button
              onClick={() => setIsSuccessOpen(false)}
              className={modalClasses.confirmBtn}
            >
              Okay, let&apos;s go!
            </button>
          </div>
        </div>
      </InfoModal>
      <header className={classes.header}>
        <h1>
          Welcome Back to{" "}
          <span className={classes.highlight}>NextLevel Food</span>
        </h1>
        <p>Login to discover and share your next favorite meal.</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} onSubmit={clientAction}>
          <p>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required />
          </p>
          <p>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </p>

          <div className={classes.actions}>
            <button type="submit">Login</button>
          </div>

          <p className={classes.signupLink}>
            Don&apos;t have an account?{" "}
            <Link href="/signup">Create one here</Link>.
          </p>
        </form>
      </main>
    </>
  );
}
