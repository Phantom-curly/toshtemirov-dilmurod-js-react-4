import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Header from '@components/Header'

import * as authService from './services/authService'
import * as articleService from './services/articleService'
import type { User } from './services/authService'
import type { ArticleData } from '@components/Article'

export type { User }

export type OutletContextType = {
    currentUser: User | null
    signIn: (
        email: string,
        password: string,
    ) => Promise<{ errors: Record<string, string[]> } | undefined>
    signUp: (
        email: string,
        username: string,
        password: string,
    ) => Promise<{ errors: Record<string, string[]> } | undefined>
    updateUser: (
        username: string,
        email: string,
        bio: string,
        image: string,
        password: string,
    ) => Promise<{ errors: Record<string, string[]> } | undefined>
    createArticle: (
        title: string,
        description: string,
        body: string,
        tagList: string[],
    ) => Promise<{ errors: Record<string, string[]> } | string | undefined>
    updateArticle: (
        title: string,
        description: string,
        body: string,
        tagList: string[],
        slug: string,
    ) => Promise<{ errors: Record<string, string[]> } | string | undefined>
    deleteArticle: (slug: string) => Promise<boolean>
    toggleFavorite: (
        slug: string,
        favorited: boolean,
    ) => Promise<ArticleData | { errors: Record<string, string[]> } | undefined>
    logOut: () => void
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
        const result = await authService.signIn(email, password)
        if ('errors' in result) return result
        saveUser(result)
    }

    async function signUp(email: string, username: string, password: string) {
        const result = await authService.signUp(email, username, password)
        if ('errors' in result) return result
        saveUser(result)
    }

    async function updateUser(
        username: string,
        email: string,
        bio: string,
        image: string,
        password: string,
    ) {
        if (!currentUser) return
        const result = await authService.updateUser(
            currentUser.token,
            username,
            email,
            bio,
            image,
            password,
        )
        if ('errors' in result) return result
        saveUser(result)
    }

    async function createArticle(
        title: string,
        description: string,
        body: string,
        tagList: string[],
    ) {
        if (!currentUser) return
        return articleService.createArticle(
            currentUser.token,
            title,
            description,
            body,
            tagList,
        )
    }

    async function updateArticle(
        title: string,
        description: string,
        body: string,
        tagList: string[],
        slug: string,
    ) {
        if (!currentUser) return
        return articleService.updateArticle(
            currentUser.token,
            title,
            description,
            body,
            tagList,
            slug,
        )
    }

    async function deleteArticle(slug: string) {
        if (!currentUser) return false
        return articleService.deleteArticle(currentUser.token, slug)
    }

    async function toggleFavorite(slug: string, favorited: boolean) {
        if (!currentUser) return
        return articleService.toggleFavorite(currentUser.token, slug, favorited)
    }

    function logOut() {
        setCurrentUser(null)
        localStorage.removeItem('currentUser')
    }

    const context: OutletContextType = {
        currentUser,
        signIn,
        signUp,
        updateUser,
        createArticle,
        updateArticle,
        deleteArticle,
        toggleFavorite,
        logOut,
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />
            <Outlet context={context} />
        </div>
    )
}

export default App