import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL);

try {
  const rows = await sql`SELECT count(*) FROM users`;
  console.log("OK, users:", rows[0].count);
} catch (e) {
  console.log("FAILED:", e.code || e.message);
  if (e.errors) console.log("Details:", e.errors.map((x) => x.code || x.message));
} finally {
  await sql.end();
}