import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

import ArticlesListPage from './pages/ArticlesListPage'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import ArticleEdit from './pages/ArticleEdit'
import ArticleNew from './pages/ArticleNew'
import Article from '@components/Article'
import PrivateRoute from '@components/PrivateRoute'

export type User = {
    email: string
    token: string
    username: string
    bio: string
    image: string | null
}

function App() {
    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('currentUser')
        return saved ? JSON.parse(saved) : null
    })

    function saveUser(user: User) {
        setCurrentUser(user)
        localStorage.setItem('currentUser', JSON.stringify(user))
    }

    async function signIn(email: string, password: string) {
        try {
            const response = await fetch(
                'https://realworld.habsida.net/api/users/login',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user: { email, password } }),
                },
            )
            if (!response.ok) {
                throw await response.json()
            }
            const data = await response.json()
            saveUser(data.user)
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    async function signUp(email: string, username: string, password: string) {
        try {
            const response = await fetch(
                'https://realworld.habsida.net/api/users',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        user: { username, email, password },
                    }),
                },
            )
            if (!response.ok) {
                throw await response.json()
            }
            const data = await response.json()
            saveUser(data.user)
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    async function updateUser(
        username: string,
        email: string,
        bio: string,
        image: string,
        password: string,
    ) {
        if (!currentUser) return
        try {
            const updatedFields = {
                ...(username && { username }),
                ...(email && { email }),
                ...(bio && { bio }),
                ...(image && { image }),
                ...(password && { password }),
            }
            const response = await fetch(
                'https://realworld.habsida.net/api/user',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Token ${currentUser.token}`,
                    },
                    body: JSON.stringify({ user: updatedFields }),
                },
            )
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }
            const data = await response.json()
            saveUser(data.user)
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    async function createArticle(
        title: string,
        description: string,
        body: string,
        tagList: string[],
    ) {
        if (!currentUser) return
        try {
            const response = await fetch(
                'https://realworld.habsida.net/api/articles',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Token ${currentUser.token}`,
                    },
                    body: JSON.stringify({
                        article: { title, description, body, tagList },
                    }),
                },
            )
            if (!response.ok) {
                throw await response.json()
            }
            const data = await response.json()
            return data.article.slug
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    async function updateArticle(
        title: string,
        description: string,
        body: string,
        tagList: string[],
        slug: string,
    ) {
        if (!currentUser) return

        try {
            const updatedFields = {
                ...(title && { title }),
                ...(description && { description }),
                ...(body && { body }),
                ...(tagList && { tagList }),
            }
            const response = await fetch(
                `https://realworld.habsida.net/api/articles/${slug}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Token ${currentUser.token}`,
                    },
                    body: JSON.stringify({ article: updatedFields }),
                },
            )
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }
            const data = await response.json()
            return data.article.slug
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    async function deleteArticle(slug: string) {
        if (!currentUser) return false
        try {
            const response = await fetch(
                `https://realworld.habsida.net/api/articles/${slug}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Token ${currentUser.token}`,
                    },
                },
            )
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }
            return true
        } catch (error) {
            console.log(error)
            return false
        }
    }

    async function toggleFavorite(slug: string, favorited: boolean) {
        if (!currentUser) return
        try {
            const response = await fetch(
                `https://realworld.habsida.net/api/articles/${slug}/favorite`,
                {
                    method: favorited ? 'DELETE' : 'POST',
                    headers: {
                        Authorization: `Token ${currentUser.token}`,
                    },
                },
            )
            if (!response.ok) {
                throw await response.json()
            }
            const data = await response.json()
            return data.article
        } catch (error) {
            return error as { errors: Record<string, string[]> }
        }
    }

    function logOut() {
        setCurrentUser(null)
        localStorage.removeItem('currentUser')
    }

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <ArticlesListPage
                        currentUser={currentUser}
                        toggleFavorite={toggleFavorite}
                    />
                }
            />
            <Route
                path="/articles"
                element={
                    <ArticlesListPage
                        currentUser={currentUser}
                        toggleFavorite={toggleFavorite}
                    />
                }
            />
            <Route
                path="/articles/:slug"
                element={
                    <Article
                        currentUser={currentUser}
                        deleteArticle={deleteArticle}
                        toggleFavorite={toggleFavorite}
                    />
                }
            />

            <Route path="/sign-in" element={<SignIn signIn={signIn} currentUser={currentUser} />} />
            <Route path="/sign-up" element={<SignUp signUp={signUp} currentUser={currentUser}/>} />
            <Route
                path="/settings"
                element={
                    <PrivateRoute currentUser={currentUser}>
                        <Settings
                            currentUser={currentUser}
                            updateUser={updateUser}
                        />
                    </PrivateRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <PrivateRoute currentUser={currentUser}>
                        <Profile currentUser={currentUser} logOut={logOut} />
                    </PrivateRoute>
                }
            />
            <Route
                path="/articles/:slug/edit"
                element={
                    <PrivateRoute currentUser={currentUser}>
                        <ArticleEdit updateArticle={updateArticle} currentUser={currentUser}/>
                    </PrivateRoute>
                }
            />
            <Route
                path="/new-article"
                element={
                    <PrivateRoute currentUser={currentUser}>
                        <ArticleNew createArticle={createArticle} currentUser={currentUser}/>
                    </PrivateRoute>
                }
            />
        </Routes>
    )
}

export default App
