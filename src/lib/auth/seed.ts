/**
 * Admin user seed.
 *
 * In the absence of a database, the admin user is defined via environment
 * variables (ADMIN_EMAIL / ADMIN_PASSWORD). The password is hashed using the
 * Web Crypto API so it is never stored in plain text in memory after startup.
 *
 * For a database-backed project, replace `findUserByEmail` and
 * `verifyPassword` with your ORM / repository calls.
 */

export interface SeedUser {
  id: string;
  email: string;
  /** bcrypt-style SHA-256 hex digest stored at module init */
  passwordHash: string;
  role: 'ADMIN';
}

/** Compute a SHA-256 hex digest — available in both Edge and Node runtimes. */
async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

let _seedUser: SeedUser | null = null;

/** Lazily initialise and cache the seed user (hashes password once). */
async function getSeedUser(): Promise<SeedUser> {
  if (_seedUser) return _seedUser;

  const email = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD ?? 'admin123';

  _seedUser = {
    id: 'seed-admin-001',
    email,
    passwordHash: await sha256(password),
    role: 'ADMIN',
  };

  return _seedUser;
}

/**
 * Look up a user by e-mail address.
 * Returns null when not found.
 */
export async function findUserByEmail(
  email: string
): Promise<SeedUser | null> {
  const user = await getSeedUser();
  return user.email.toLowerCase() === email.toLowerCase() ? user : null;
}

/**
 * Verify a plain-text password against the stored hash.
 */
export async function verifyPassword(
  plainText: string,
  storedHash: string
): Promise<boolean> {
  const hash = await sha256(plainText);
  return hash === storedHash;
}
