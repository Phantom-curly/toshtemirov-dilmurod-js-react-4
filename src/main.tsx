import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App.tsx'
import ArticlesListPage from './pages/ArticlesListPage'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import ArticleEdit from './pages/ArticleEdit'
import ArticleNew from './pages/ArticleNew'
import Article from '@components/Article'
import PrivateRoute from '@components/PrivateRoute'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { index: true, element: <ArticlesListPage /> },
            { path: 'articles', element: <ArticlesListPage /> },
            { path: 'articles/:slug', element: <Article /> },
            { path: 'sign-in', element: <SignIn /> },
            { path: 'sign-up', element: <SignUp /> },
            {
                path: 'settings',
                element: (
                    <PrivateRoute>
                        <Settings />
                    </PrivateRoute>
                ),
            },
            {
                path: 'profile',
                element: (
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                ),
            },
            {
                path: 'articles/:slug/edit',
                element: (
                    <PrivateRoute>
                        <ArticleEdit />
                    </PrivateRoute>
                ),
            },
            {
                path: 'new-article',
                element: (
                    <PrivateRoute>
                        <ArticleNew />
                    </PrivateRoute>
                ),
            },
        ],
    },
])

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
)