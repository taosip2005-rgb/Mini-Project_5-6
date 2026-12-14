import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isInstitutionalEmail } from "../lib/utils";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f8fc]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-3 text-sm font-medium text-slate-500">Checking your secure session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location, message: "Please sign in to access your workspace." }} />;
  }

  if (!user.emailVerified || !isInstitutionalEmail(user.email)) {
    return <Navigate to="/login" replace state={{ message: "A verified institutional email is required to access the workspace." }} />;
  }

  return <Outlet />;
}
