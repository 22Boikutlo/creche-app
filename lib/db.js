import postgres from "postgres";

// One shared connection to the Neon database.
// DATABASE_URL is read from .env.local (never committed to Git).
const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });

export default sql;
