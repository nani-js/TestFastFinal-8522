import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: window.location.origin,
  basePath: "/api/auth",
});

export function useAuth() {
  const { data: session, isPending } = authClient.useSession();
  return {
    user: session?.user ?? null,
    session,
    isPending,
  };
}
