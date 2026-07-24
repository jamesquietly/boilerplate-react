import { Navigate, Outlet, useLocation, type Location } from 'react-router'
import { FullPageLoader } from '../../components/FullPageLoader'
import { useUser } from '../../user/hooks/useUser'

/** Mirror of ProtectedRoute: the auth pages are only for signed-out visitors. */
export function PublicOnlyRoute() {
  const { user, isLoading } = useUser()
  const location = useLocation()

  if (isLoading) {
    return <FullPageLoader />
  }

  if (user) {
    const from = (location.state as { from?: Location } | null)?.from
    return <Navigate to={from?.pathname ?? '/dashboard'} replace />
  }

  return <Outlet />
}
