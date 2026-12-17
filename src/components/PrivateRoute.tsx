import { Navigate } from 'react-router-dom'
import type { User } from '../services/authService'

type PrivateRouteProps = {
    currentUser: User | null
    children: React.ReactNode
}

function PrivateRoute({ currentUser, children }: PrivateRouteProps) {
    if (!currentUser) return <Navigate to="/sign-in" replace />
    return children
}

export default PrivateRoute