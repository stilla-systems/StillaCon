const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
};

export function validateSignUpInput({ fullName, email, password }: SignUpInput): string | null {
  if (fullName.length < 2 || fullName.length > 80) {
    return "Enter your full name (2 to 80 characters).";
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address.";
  }

  if (password.length < 8) {
    return "Your password must be at least 8 characters.";
  }

  if (password.length > 72) {
    return "Your password must be 72 characters or fewer.";
  }

  return null;
}
