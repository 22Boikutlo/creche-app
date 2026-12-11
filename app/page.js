import sql from "@/lib/db";
import { requireUser } from "@/lib/session";
import StatCard from "@/components/StatCard/StatCard";

const rand = (x) => `R ${Number(x).toFixed(2)}`;

// Home page = dashboard. The teacher only sees the number of children.
export default async function Home() {
  const user = await requireUser();
  const isAdmin = user.role === "admin";

  const kids = await sql`SELECT COUNT(*) AS n FROM children`;
  const count = Number(kids[0].n);

  let money = null;
  if (isAdmin) {
    const income = await sql`
      SELECT COALESCE(SUM(amount), 0) AS total FROM payments
      WHERE date_trunc('month', paid_on) = date_trunc('month', CURRENT_DATE)`;
    const spent = await sql`
      SELECT COALESCE(SUM(amount), 0) AS total FROM expenses
      WHERE date_trunc('month', spent_on) = date_trunc('month', CURRENT_DATE)`;
    // Only amounts still owed count; a child who paid ahead does not cancel out another's debt.
    const owed = await sql`
      SELECT COALESCE(SUM(GREATEST(outstanding, 0)), 0) AS total FROM child_balances`;
    money = {
      income: Number(income[0].total),
      spent: Number(spent[0].total),
      owed: Number(owed[0].total),
    };
  }

  const monthName = new Date().toLocaleString("en-ZA", { month: "long", year: "numeric" });

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Welcome, {user.username}</h1>
      <p>Dashboard for {monthName}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
        <StatCard label="Children enrolled" value={count} />
        {isAdmin && (
          <>
            <StatCard label="Income this month" value={rand(money.income)} />
            <StatCard label="Expenses this month" value={rand(money.spent)} />
            <StatCard
              label="Income minus expenses"
              value={rand(money.income - money.spent)}
              tone={money.income - money.spent >= 0 ? "good" : "bad"}
            />
            <StatCard label="Total outstanding fees" value={rand(money.owed)} tone={money.owed > 0 ? "bad" : "good"} />
          </>
        )}
      </div>
    </main>
  );
}
