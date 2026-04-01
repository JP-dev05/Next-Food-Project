"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";
import classes from "./share-button.module.css";

export default function ShareButton() {
  const { data: session, status } = useSession();

  return (
    <>
      {session ? (
        <p className={classes.cta}>
          <Link href={"/meals/share"}>Share your favorite Recipe</Link>
        </p>
      ) : (
        <p>Log To Share or View a Recipe </p>
      )}
    </>
  );
}
