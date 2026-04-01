"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import logoImg from "@/assets/logo.png";
import classes from "./main-header.module.css";
import MainHeaderBackground from "./main-header-background";
import NavLink from "./nav-link";

export default function MainHeader() {
  const { data: session, status } = useSession();

  return (
    <>
      <MainHeaderBackground />
      <header className={classes.header}>
        <Link className={classes.logo} href={"/"}>
          <Image src={logoImg} alt="A bowl of ramen with chopsticks" />
          NextLevel Food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href={"/meals"}>Browse Meals</NavLink>
            </li>

            {session && (
              <li>
                <NavLink href={"/meals/share"}>Share a Meal</NavLink>
              </li>
            )}

            {session ? (
              <li>
                <button
                  className={classes.logoutBtn}
                  onClick={async () => signOut({ callbackUrl: "/" })}
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <NavLink href={"/login"}>Login</NavLink>
              </li>
            )}

            <li>
              <NavLink href={"/community"}>Foodies Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
