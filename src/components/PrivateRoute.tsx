import { Navigate, useOutletContext } from 'react-router-dom'
import type { OutletContextType } from '../App'

type PrivateRouteProps = { children: React.ReactNode }

function PrivateRoute({ children }: PrivateRouteProps) {
    const { currentUser } = useOutletContext<OutletContextType>()
    if (!currentUser) return <Navigate to="/sign-in" replace />
    return children
}

export default PrivateRoute