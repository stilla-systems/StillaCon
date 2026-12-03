import { signOut } from "@/app/auth/actions";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <button type="submit" className="sign-out">
        Sign out
      </button>
    </form>
  );
}
