import { requireUser } from "@/lib/session";

// Temporary home page. Replaced when the dashboard is built.
export default async function Home() {
  const user = await requireUser(); // sends you to /login if not logged in

  return (
    <main className="container">
      <h1>Welcome, {user.username}</h1>
      <p>
        You are logged in as {user.role}. The pages for children, income and
        expenses are added next.
      </p>
    </main>
  );
}
