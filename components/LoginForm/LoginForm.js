import styles from "./LoginForm.module.css";

// action    = the server function that checks the password (lives in app/login/page.js)
// showError = true after a failed attempt
export default function LoginForm({ action, showError }) {
  return (
    <main className={styles.wrapper}>
      <h1 className={styles.title}>Creche records</h1>
      <p className={styles.intro}>Log in to manage children, fees and expenses.</p>

      <form action={action} className={styles.form}>
        <label htmlFor="username" className={styles.label}>
          Username
        </label>
        <input
          id="username"
          name="username"
          required
          autoComplete="username"
          className={styles.input}
        />

        <label htmlFor="password" className={styles.label}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={styles.input}
        />

        {showError && (
          <p role="alert" className={styles.error}>
            Wrong username or password. Check both and try again.
          </p>
        )}

        <button className={styles.button}>Log in</button>
      </form>
    </main>
  );
}
