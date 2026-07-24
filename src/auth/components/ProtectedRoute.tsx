import { Navigate, Outlet, useLocation } from 'react-router'
import { FullPageLoader } from '../../components/FullPageLoader'
import { useUser } from '../../user/hooks/useUser'

/**
 * Pathless layout route: children render only for a signed-in user. The
 * attempted location rides along in state so login can return them to it.
 */
export function ProtectedRoute() {
  const { user, isLoading } = useUser()
  const location = useLocation()

  if (isLoading) {
    return <FullPageLoader />
  }

  if (!user) {
    return <Navigate to="/" replace state={{ from: location }} />
  }

  return <Outlet />
}
