import { redirect } from "next/navigation";
import sql from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import ExpenseForm from "@/components/ExpenseForm/ExpenseForm";
import ExpensesTable from "@/components/ExpensesTable/ExpensesTable";

// Expenses page: administrator only.
export default async function ExpensesPage() {
  await requireAdmin();

  const expenses = await sql`
    SELECT * FROM expenses
    ORDER BY spent_on DESC, id DESC
    LIMIT 50`;
  const month = await sql`
    SELECT COALESCE(SUM(amount), 0) AS total FROM expenses
    WHERE date_trunc('month', spent_on) = date_trunc('month', CURRENT_DATE)`;

  async function recordExpense(formData) {
    "use server";
    await requireAdmin();
    const f = Object.fromEntries(formData);
    await sql`
      INSERT INTO expenses (description, category, amount, spent_on)
      VALUES (${f.description}, ${f.category}, ${Number(f.amount)}, ${f.spent_on})`;
    redirect("/expenses");
  }

  async function deleteExpense(formData) {
    "use server";
    await requireAdmin();
    await sql`DELETE FROM expenses WHERE id = ${Number(formData.get("id"))}`;
    redirect("/expenses");
  }

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Expenses</h1>
      <p>Spent this month: <strong>R {Number(month[0].total).toFixed(2)}</strong></p>

      <h2>Record an expense</h2>
      <ExpenseForm action={recordExpense} />

      <h2>Recent expenses</h2>
      <ExpensesTable expenses={expenses} deleteAction={deleteExpense} />
    </main>
  );
}
