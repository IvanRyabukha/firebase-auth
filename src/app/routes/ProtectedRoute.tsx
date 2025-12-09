import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks/hooks";

export function ProtectedRoute({children}: PropsWithChildren) {
  const { user, loading } = useAppSelector(state => state.auth)

  if (loading) {
    return <div>Loading...</div>
  }

  if (!user) {
    return <Navigate to={'/login'} replace/>
  }

  return children;
}
