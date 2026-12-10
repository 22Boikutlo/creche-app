import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import sql from "@/lib/db";
import { createSession, getUser } from "@/lib/session";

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

export default async function LoginPage({ searchParams }) {
  if (await getUser()) redirect("/");
  const { error } = await searchParams;

  return (
    <main className="mx-auto mt-24 max-w-sm px-6">
      <h1 className="text-2xl font-semibold">Creche records</h1>
      <p className="mt-1 text-slate-600">Log in to manage children, fees and expenses.</p>

      <form action={login} className="mt-8 space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            name="username"
            required
            autoComplete="username"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
          />
        </div>

        {error && (
          <p role="alert" className="text-red-700">
            Wrong username or password. Check both and try again.
          </p>
        )}

        <button className="w-full rounded bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800">
          Log in
        </button>
      </form>
    </main>
  );
}
