import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function PrivateRoute({ children }: { children: React.ReactNode }) {
    const { currentUser } = useAuth()

    if (!currentUser) return <Navigate to="/sign-in" replace />
    return children
}

export default PrivateRoute