import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { Route, Routes } from 'react-router'
import { LoginPage } from './auth/LoginPage'
import { DashboardPage } from './dashboard/DashboardPage'
import { theme } from './theme'
import { UserProvider } from './user/contexts/UserContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SignupPage } from './auth/SignupPage'
import { ProtectedRoute } from './auth/components/ProtectedRoute'
import { PublicOnlyRoute } from './auth/components/PublicOnlyRoute'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Routes>
            <Route element={<PublicOnlyRoute />}>
              <Route index element={<LoginPage />} />
              <Route path="signup" element={<SignupPage />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="dashboard" element={<DashboardPage />} />
            </Route>
          </Routes>
        </ThemeProvider>
      </UserProvider>
    </QueryClientProvider>
  )
}

export default App
