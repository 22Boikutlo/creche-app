import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";

// Secret used to sign the login cookie, so nobody can fake one.
// SESSION_SECRET is read from .env.local.
const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

// After a correct password: remember who the user is, in a signed cookie.
export async function createSession(user) {
  const token = await new SignJWT({
    id: user.id,
    username: user.username,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("8h")
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true, // browser JavaScript cannot read it
    secure: process.env.NODE_ENV === "production", // https only when live
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

// Who is logged in? Returns { id, username, role } or null.
export async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null; // cookie was changed or has expired
  }
}

// Log out.
export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// Put this at the top of any page that needs a login.
export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

// Put this at the top of any page only the administrator may open.
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/");
  return user;
}
