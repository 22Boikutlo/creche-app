import { redirect } from "next/navigation";
import { requireUser, deleteSession } from "@/lib/session";

async function logout() {
  "use server";
  await deleteSession();
  redirect("/login");
}

export default async function Home() {
  const user = await requireUser(); // sends you to /login if not logged in

  return (
    <main className="mx-auto mt-24 max-w-sm px-6">
      <h1 className="text-2xl font-semibold">Creche records</h1>
      <p className="mt-2">
        Logged in as <strong>{user.username}</strong> ({user.role}).
      </p>
      <form action={logout} className="mt-6">
        <button className="rounded bg-slate-800 px-4 py-2 font-medium text-white hover:bg-slate-900">
          Log out
        </button>
      </form>
    </main>
  );
}
