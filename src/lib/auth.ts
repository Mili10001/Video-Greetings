// A simple function to check if a user is an admin based on their email.
// In a real application, this would likely be a database lookup
// or a check against custom claims on the user's auth token.

const ADMIN_EMAILS = ['yatelohabiadicho@gmail.com'];

export function isAdminUser(email: string | null | undefined): boolean {
  if (!email) {
    return false;
  }
  return ADMIN_EMAILS.includes(email);
}
