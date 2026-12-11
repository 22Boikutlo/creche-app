import styles from "./ExpensesTable.module.css";

// Recent expenses. `deleteAction` removes one entered by mistake.
export default function ExpensesTable({ expenses, deleteAction }) {
  if (expenses.length === 0) return <p>No expenses recorded yet.</p>;
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>{new Date(e.spent_on).toISOString().slice(0, 10)}</td>
              <td>{e.description}</td>
              <td>{e.category}</td>
              <td>R {Number(e.amount).toFixed(2)}</td>
              <td>
                <form action={deleteAction}>
                  <input type="hidden" name="id" value={e.id} />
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
