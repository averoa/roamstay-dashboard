import { cookies } from "next/headers";

import { DEMO_USER, SESSION_COOKIE } from "@/lib/auth";

export async function getSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return { email: DEMO_USER.email, name: DEMO_USER.name, role: DEMO_USER.role };
}

export async function isAuthenticated() {
  return (await getSession()) !== null;
}
