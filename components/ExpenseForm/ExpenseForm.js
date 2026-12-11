import styles from "./ExpenseForm.module.css";

// Fixed list so the categories stay tidy and can be summed later.
export const CATEGORIES = ["Food", "Salaries", "Rent", "Utilities", "Supplies", "Transport", "Other"];

export default function ExpenseForm({ action }) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className={styles.form}>
      <label>Description
        <input name="description" placeholder="e.g. Maize meal and veg" required />
      </label>
      <label>Category
        <select name="category" required defaultValue="">
          <option value="" disabled>Choose a category</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>Amount (R)
        <input type="number" step="0.01" min="0.01" name="amount" required />
      </label>
      <label>Date
        <input type="date" name="spent_on" defaultValue={today} required />
      </label>
      <button type="submit">Record expense</button>
    </form>
  );
}
