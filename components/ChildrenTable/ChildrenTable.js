import Link from "next/link";
import styles from "./ChildrenTable.module.css";

// Shows the list of children. Only the administrator sees fees and edit links.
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
