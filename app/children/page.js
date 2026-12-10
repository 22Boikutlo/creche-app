import Link from "next/link";
import sql from "@/lib/db";
import { requireUser } from "@/lib/session";
import ChildrenTable from "@/components/ChildrenTable/ChildrenTable";

// Both roles can open this page. The money columns are admin only.
export default async function ChildrenPage() {
  const user = await requireUser();
  const isAdmin = user.role === "admin";
  const children = await sql`SELECT * FROM children ORDER BY full_name`;

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Children ({children.length})</h1>
      {isAdmin && <p><Link href="/children/new">+ Add a child</Link></p>}
      <ChildrenTable children={children} isAdmin={isAdmin} />
    </main>
  );
}
