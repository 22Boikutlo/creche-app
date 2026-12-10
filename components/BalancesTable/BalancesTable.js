import styles from "./BalancesTable.module.css";

const rand = (x) => `R ${Number(x).toFixed(2)}`;

// One row per child: what they owe, what they paid, what is still outstanding.
export default function BalancesTable({ balances }) {
  if (balances.length === 0) return <p>No children registered yet.</p>;
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Child</th><th>Monthly fee</th><th>Total owed</th><th>Total paid</th><th>Outstanding</th>
          </tr>
        </thead>
        <tbody>
          {balances.map((b) => (
            <tr key={b.id}>
              <td>{b.full_name}</td>
              <td>{rand(b.monthly_fee)}</td>
              <td>{rand(b.total_owed)}</td>
              <td>{rand(b.total_paid)}</td>
              <td className={Number(b.outstanding) > 0 ? styles.owing : styles.clear}>
                {rand(b.outstanding)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
