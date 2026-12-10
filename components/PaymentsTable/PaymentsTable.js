import styles from "./PaymentsTable.module.css";

// Recent payments. `deleteAction` lets the admin remove a payment entered by mistake.
export default function PaymentsTable({ payments, deleteAction }) {
  if (payments.length === 0) return <p>No payments recorded yet.</p>;
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr><th>Date</th><th>Child</th><th>Amount</th><th>Note</th><th></th></tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{new Date(p.paid_on).toISOString().slice(0, 10)}</td>
              <td>{p.full_name}</td>
              <td>R {Number(p.amount).toFixed(2)}</td>
              <td>{p.note ?? ""}</td>
              <td>
                <form action={deleteAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" className={styles.delete}>Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
