import { redirect } from 'next/navigation';

/**
 * Root page — redirect visitors to the login page.
 * Authenticated users will be redirected to /dashboard by the middleware.
 */
export default function RootPage() {
  redirect('/login');
}
