import { redirect } from "next/navigation";
import sql from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import PaymentForm from "@/components/PaymentForm/PaymentForm";
import BalancesTable from "@/components/BalancesTable/BalancesTable";
import PaymentsTable from "@/components/PaymentsTable/PaymentsTable";

// Income page: administrator only. The teacher never sees money.
export default async function IncomePage() {
  await requireAdmin();

  const children = await sql`SELECT id, full_name FROM children ORDER BY full_name`;
  const balances = await sql`SELECT * FROM child_balances ORDER BY full_name`;
  const payments = await sql`
    SELECT p.id, p.amount, p.paid_on, p.note, c.full_name
    FROM payments p JOIN children c ON c.id = p.child_id
    ORDER BY p.paid_on DESC, p.id DESC
    LIMIT 50`;
  const month = await sql`
    SELECT COALESCE(SUM(amount), 0) AS total FROM payments
    WHERE date_trunc('month', paid_on) = date_trunc('month', CURRENT_DATE)`;

  async function recordPayment(formData) {
    "use server";
    await requireAdmin();
    const f = Object.fromEntries(formData);
    await sql`
      INSERT INTO payments (child_id, amount, paid_on, note)
      VALUES (${Number(f.child_id)}, ${Number(f.amount)}, ${f.paid_on}, ${f.note || null})`;
    redirect("/income");
  }

  async function deletePayment(formData) {
    "use server";
    await requireAdmin();
    await sql`DELETE FROM payments WHERE id = ${Number(formData.get("id"))}`;
    redirect("/income");
  }

  return (
    <main style={{ padding: "32px 48px" }}>
      <h1>Income</h1>
      <p>Received this month: <strong>R {Number(month[0].total).toFixed(2)}</strong></p>

      <h2>Record a payment</h2>
      <PaymentForm action={recordPayment} children={children} />

      <h2>Outstanding fees</h2>
      <BalancesTable balances={balances} />

      <h2>Recent payments</h2>
      <PaymentsTable payments={payments} deleteAction={deletePayment} />
    </main>
  );
}
