import { Outlet } from 'react-router-dom'
import Header from '@components/Header'
import type { User } from '../services/authService'

type LayoutProps = {
    currentUser: User | null
}

function Layout({ currentUser }: LayoutProps) {
    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />
            <Outlet />
        </div>
    )
}

export default Layout