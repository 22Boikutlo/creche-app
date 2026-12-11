import Link from "next/link";
import styles from "./ChildrenTable.module.css";

// Age in words, e.g. "8 months" or "2 years 3 months". Babies are counted in months.
function age(dob) {
  if (!dob) return "-";
  const b = new Date(dob);
  const n = new Date();
  let months = (n.getFullYear() - b.getFullYear()) * 12 + (n.getMonth() - b.getMonth());
  if (n.getDate() < b.getDate()) months -= 1;
  if (months < 0) return "-";
  if (months < 24) return `${months} month${months === 1 ? "" : "s"}`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return `${y} years${m ? ` ${m} months` : ""}`;
}

// Shows the list of children. Both roles see health info (teachers need it for safety).
// Only the administrator sees fees and edit links.
export default function ChildrenTable({ children, isAdmin }) {
  if (children.length === 0) {
    return <p>No children registered yet.</p>;
  }
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Child</th>
            <th>Age</th>
            <th>Allergies</th>
            <th>Medical / medication</th>
            <th>Parent</th>
            <th>Parent phone</th>
            <th>Emergency contact</th>
            {isAdmin && <th>Monthly fee</th>}
            {isAdmin && <th></th>}
          </tr>
        </thead>
        <tbody>
          {children.map((c) => (
            <tr key={c.id}>
              <td>{c.full_name}</td>
              <td>{age(c.date_of_birth)}</td>
              <td className={c.allergies && c.allergies.toLowerCase() !== "none" ? styles.alert : ""}>{c.allergies || "-"}</td>
              <td className={styles.wrapText}>{c.medical_notes || "-"}</td>
              <td>{c.parent_name}</td>
              <td>{c.parent_phone}</td>
              <td>{c.emergency_name ? `${c.emergency_name} ${c.emergency_phone ?? ""}` : "-"}</td>
              {isAdmin && <td>R {Number(c.monthly_fee).toFixed(2)}</td>}
              {isAdmin && <td><Link href={`/children/${c.id}`}>Edit</Link></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
