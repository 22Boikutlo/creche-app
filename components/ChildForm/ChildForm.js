import Link from "next/link";
import styles from "./ChildForm.module.css";

// One form used for both "add child" and "edit child".
// `action` is a server function passed in by the page.
export default function ChildForm({ action, child = {}, submitLabel }) {
  const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className={styles.form}>
      <label>Child's full name
        <input name="full_name" defaultValue={child.full_name ?? ""} required />
      </label>
      <label>Date of birth
        <input type="date" name="date_of_birth" defaultValue={day(child.date_of_birth)} />
      </label>
      <label>Parent's name
        <input name="parent_name" defaultValue={child.parent_name ?? ""} required />
      </label>
      <label>Parent's phone
        <input name="parent_phone" defaultValue={child.parent_phone ?? ""} required />
      </label>
      <label>Emergency contact name
        <input name="emergency_name" defaultValue={child.emergency_name ?? ""} />
      </label>
      <label>Emergency contact phone
        <input name="emergency_phone" defaultValue={child.emergency_phone ?? ""} />
      </label>
      <label>Monthly fee (R)
        <input type="number" step="0.01" min="0" name="monthly_fee" defaultValue={child.monthly_fee ?? 0} required />
      </label>
      <label>Enrolled on
        <input type="date" name="enrolled_on" defaultValue={day(child.enrolled_on) || today} required />
      </label>
      <div className={styles.buttons}>
        <button type="submit">{submitLabel}</button>
        <Link href="/children">Cancel</Link>
      </div>
    </form>
  );
}
