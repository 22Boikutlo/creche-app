import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import sql from "@/lib/db";
import { createSession, getUser } from "@/lib/session";
import LoginForm from "@/components/LoginForm/LoginForm";

// Runs on the server when the form is submitted.
async function login(formData) {
  "use server";

  const username = formData.get("username");
  const password = formData.get("password");

  // The ${} values are sent to the database separately from the query,
  // which stops SQL injection.
  const rows = await sql`SELECT * FROM users WHERE username = ${username}`;
  const user = rows[0];

  // Passwords are stored as bcrypt hashes, never as plain text.
  const passwordOk = user && (await bcrypt.compare(password, user.password_hash));
  if (!passwordOk) {
    redirect("/login?error=1");
  }

  await createSession(user);
  redirect("/");
}

// The page only fetches what it needs and hands it to the component.
export default async function LoginPage({ searchParams }) {
  if (await getUser()) redirect("/");
  const { error } = await searchParams;

  return <LoginForm action={login} showError={Boolean(error)} />;
}
