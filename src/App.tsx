import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Layout from '@components/Layout'
import Article from '@components/Article'
import PrivateRoute from '@components/PrivateRoute'
import ArticlesListPage from './pages/ArticlesListPage'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import ArticleEdit from './pages/ArticleEdit'
import ArticleNew from './pages/ArticleNew'
import { loadStoredUser, storeUser } from './services/authService'
import type { User } from './services/authService'

export type { User }

function App() {
    const [currentUser, setCurrentUser] = useState<User | null>(loadStoredUser)

    useEffect(() => storeUser(currentUser), [currentUser])
    const router = useMemo(
        () =>
            createBrowserRouter([
                {
                    path: '/',
                    element: <Layout currentUser={currentUser} />,
                    children: [
                        { index: true, element: <ArticlesListPage currentUser={currentUser} /> },
                        { path: 'articles', element: <ArticlesListPage currentUser={currentUser} /> },
                        { path: 'articles/:slug', element: <Article currentUser={currentUser} /> },
                        { path: 'sign-in', element: <SignIn saveUser={setCurrentUser} /> },
                        { path: 'sign-up', element: <SignUp saveUser={setCurrentUser} /> },
                        {
                            path: 'settings',
                            element: (
                                <PrivateRoute currentUser={currentUser}>
                                    <Settings currentUser={currentUser} saveUser={setCurrentUser} />
                                </PrivateRoute>
                            ),
                        },
                        {
                            path: 'profile',
                            element: (
                                <PrivateRoute currentUser={currentUser}>
                                    <Profile currentUser={currentUser} setCurrentUser={setCurrentUser} />
                                </PrivateRoute>
                            ),
                        },
                        {
                            path: 'articles/:slug/edit',
                            element: (
                                <PrivateRoute currentUser={currentUser}>
                                    <ArticleEdit currentUser={currentUser} />
                                </PrivateRoute>
                            ),
                        },
                        {
                            path: 'new-article',
                            element: (
                                <PrivateRoute currentUser={currentUser}>
                                    <ArticleNew currentUser={currentUser} />
                                </PrivateRoute>
                            ),
                        },
                    ],
                },
            ]),
        [currentUser],
    )

    return <RouterProvider router={router} />
}

export default App