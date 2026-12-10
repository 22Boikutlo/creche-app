import postgres from "postgres";
import bcrypt from "bcryptjs";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });

const users = [
  { username: "admin", password: process.env.ADMIN_PASSWORD, role: "admin" },
  { username: "teacher", password: process.env.TEACHER_PASSWORD, role: "teacher" },
];

for (const u of users) {
  if (!u.password) {
    console.error(`Missing password for ${u.username}. Check .env.local.`);
    process.exit(1);
  }
  const hash = await bcrypt.hash(u.password, 10);
  await sql`
    INSERT INTO users (username, password_hash, role)
    VALUES (${u.username}, ${hash}, ${u.role})
    ON CONFLICT (username)
    DO UPDATE SET password_hash = ${hash}, role = ${u.role}`;
  console.log("Saved user:", u.username);
}

await sql.end();
