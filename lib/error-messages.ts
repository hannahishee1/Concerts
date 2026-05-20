/** Map technical errors to friendly messages for users */
export function friendlyError(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("invalid login credentials") || lower.includes("invalid email or password")) {
    return "That email or password did not work. Please try again.";
  }
  if (lower.includes("email not confirmed")) {
    return "Please check your email and click the confirmation link before logging in.";
  }
  if (lower.includes("user already registered")) {
    return "An account with this email already exists. Try logging in instead.";
  }
  if (lower.includes("password") && lower.includes("least")) {
    return "Your password needs to be at least 6 characters.";
  }
  if (lower.includes("network") || lower.includes("fetch")) {
    return "Could not reach the server. Check your internet connection and try again.";
  }
  if (lower.includes("row-level security") || lower.includes("permission")) {
    return "You do not have permission to do that. Try logging in again.";
  }

  return message;
}
