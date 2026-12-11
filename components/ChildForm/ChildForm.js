import Link from "next/link";
import styles from "./ChildForm.module.css";

// One form used for both "add child" and "edit child".
// `action` is a server function passed in by the page.
export default function ChildForm({ action, child = {}, submitLabel }) {
  const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className={styles.form}>
      <h2 className={styles.section}>Child</h2>
      <label>Child's full name
        <input name="full_name" defaultValue={child.full_name ?? ""} required />
      </label>
      <label>Date of birth
        <input type="date" name="date_of_birth" defaultValue={day(child.date_of_birth)} />
      </label>
      <label>Gender
        <select name="gender" defaultValue={child.gender ?? ""}>
          <option value="">Not stated</option>
          <option value="Girl">Girl</option>
          <option value="Boy">Boy</option>
        </select>
      </label>

      <h2 className={styles.section}>Health and care</h2>
      <label>Allergies
        <input name="allergies" placeholder="e.g. cow's milk, peanuts (or None)" defaultValue={child.allergies ?? ""} />
      </label>
      <label>Medical conditions or medication
        <textarea name="medical_notes" rows={3} placeholder="e.g. asthma pump, reflux medicine twice a day" defaultValue={child.medical_notes ?? ""} />
      </label>
      <label>Feeding notes
        <textarea name="feeding_notes" rows={3} placeholder="e.g. formula brand, bottle times, started solids" defaultValue={child.feeding_notes ?? ""} />
      </label>
      <label>Doctor's name
        <input name="doctor_name" defaultValue={child.doctor_name ?? ""} />
      </label>
      <label>Doctor's phone
        <input name="doctor_phone" defaultValue={child.doctor_phone ?? ""} />
      </label>

      <h2 className={styles.section}>Parent and contacts</h2>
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
      <label>Other people allowed to collect the child
        <input name="authorised_collector" placeholder="e.g. Grandmother, Aunt Thandi" defaultValue={child.authorised_collector ?? ""} />
      </label>

      <h2 className={styles.section}>Fees</h2>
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
