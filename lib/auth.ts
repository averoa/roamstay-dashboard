// Client-safe auth constants and helpers (no server-only imports here so this
// module can be imported from Client Components like the login page).

export const SESSION_COOKIE = "roamstay_session";

// Dummy credentials for testing. In a real app this would hit an identity provider.
export const DEMO_USER = {
  email: "admin@roamstay.com",
  password: "roamstay123",
  name: "Demo Admin",
  role: "Administrator",
};

export function verifyCredentials(email: string, password: string) {
  return (
    email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password
  );
}
