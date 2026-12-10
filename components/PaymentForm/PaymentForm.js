import styles from "./PaymentForm.module.css";

// Form to record one fee payment. `action` is a server function from the page.
export default function PaymentForm({ action, children }) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className={styles.form}>
      <label>Child
        <select name="child_id" required defaultValue="">
          <option value="" disabled>Choose a child</option>
          {children.map((c) => (
            <option key={c.id} value={c.id}>{c.full_name}</option>
          ))}
        </select>
      </label>
      <label>Amount (R)
        <input type="number" step="0.01" min="0.01" name="amount" required />
      </label>
      <label>Date paid
        <input type="date" name="paid_on" defaultValue={today} required />
      </label>
      <label>Note (optional)
        <input name="note" placeholder="e.g. cash, EFT, January fee" />
      </label>
      <button type="submit">Record payment</button>
    </form>
  );
}
