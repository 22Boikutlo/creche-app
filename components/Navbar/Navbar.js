import { redirect } from "next/navigation";
import { getUser, deleteSession } from "@/lib/session";
import Link from "next/link";
import styles from "./Navbar.module.css";

// Runs on the server when "Log out" is pressed.
async function logout() {
  "use server";
  await deleteSession();
  redirect("/login");
}

export default async function Navbar() {
  const user = await getUser();
  if (!user) return null; // nobody logged in (the login page): no bar

  return (
    <header className={styles.bar}>
      <span className={styles.brand}>Creche records</span>

      {/* Links to Children, Income, Expenses and Dashboard are added here
          as each page is built. The teacher will not get the money links. */}
          <Link href="/children" className={styles.link}>Children</Link>

          {user.role === "admin" && (
          <Link href="/income" className={styles.link}>Income</Link>
          
          )}
          {user.role === "admin" && (
            <Link href="/expenses" className={styles.link}>Expenses</Link>
          )}
          
      <div className={styles.user}>
        <span>
          {user.username} ({user.role})
        </span>
        <form action={logout}>
          <button className={styles.logout}>Log out</button>
        </form>
      </div>
    </header>
  );
}
