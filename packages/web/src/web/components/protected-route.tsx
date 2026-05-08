import { Redirect } from "wouter";
import { authClient } from "../lib/auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "developer" | "tester";
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-[#71717a] text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) return <Redirect to="/login" />;

  const userRole = (session.user as any).role;
  if (requiredRole && userRole !== requiredRole) {
    return <Redirect to={userRole === "developer" ? "/developer" : "/tester"} />;
  }

  return <>{children}</>;
}
