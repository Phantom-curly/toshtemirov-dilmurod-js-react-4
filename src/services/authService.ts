import { API_URL } from './apiConfig'

export type User = {
    email: string
    token: string
    username: string
    bio: string
    image: string | null
}

export function parseAuthError(message: string): string {
    if (message.includes('users.email')) return 'This email is already in use.'
    if (message.includes('users.username')) return 'This username is already taken.'
    if (message.includes('Invalid credentials')) return 'Incorrect email or password.'
    return message
}

export function loadStoredUser(): User | null {
    const saved = localStorage.getItem('currentUser')
    return saved ? JSON.parse(saved) : null
}

export function storeUser(user: User | null) {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user))
    else localStorage.removeItem('currentUser')
}

export async function signIn(email: string, password: string) {
    try {
        const response = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: { email, password } }),
        })
        if (!response.ok) {
            throw await response.json()
        }
        const data = await response.json()
        return data.user as User
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}

export async function signUp(email: string, username: string, password: string) {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: { username, email, password } }),
        })
        if (!response.ok) {
            throw await response.json()
        }
        const data = await response.json()
        return data.user as User
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}

export async function updateUser(
    token: string,
    username: string,
    email: string,
    bio: string,
    image: string,
    password: string,
) {
    try {
        const updatedFields = {
            ...(username && { username }),
            ...(email && { email }),
            ...(bio && { bio }),
            ...(image && { image }),
            ...(password && { password }),
        }
        const response = await fetch(`${API_URL}/user`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({ user: updatedFields }),
        })
        if (!response.ok) {
            throw await response.json()
        }
        const data = await response.json()
        return data.user as User
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}