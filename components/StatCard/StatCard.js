import styles from "./StatCard.module.css";

// One number with a label, used on the dashboard.
// `tone` can be "good" (green), "bad" (red) or left out (plain).
export default function StatCard({ label, value, tone }) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>{label}</div>
      <div className={`${styles.value} ${tone ? styles[tone] : ""}`}>{value}</div>
    </div>
  );
}
