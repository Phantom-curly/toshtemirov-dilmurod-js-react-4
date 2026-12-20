import { Outlet } from 'react-router-dom'
import Header from '@components/Header'
import { useAuth } from '../context/AuthContext'

function Layout() {
    const { currentUser } = useAuth()

    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />
            <Outlet />
        </div>
    )
}

export default Layout