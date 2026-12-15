import { API_URL } from './apiConfig'
import type { ArticleData } from '@components/Article'

export async function getArticle(slug: string) {
    const response = await fetch(`${API_URL}/articles/${slug}`)
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
    }
    const data = await response.json()
    return data.article as ArticleData
}

export async function createArticle(
    token: string,
    title: string,
    description: string,
    body: string,
    tagList: string[],
) {
    try {
        const response = await fetch(`${API_URL}/articles`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({
                article: { title, description, body, tagList },
            }),
        })
        if (!response.ok) {
            throw await response.json()
        }
        const data = await response.json()
        return data.article.slug as string
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}

export async function updateArticle(
    token: string,
    title: string,
    description: string,
    body: string,
    tagList: string[],
    slug: string,
) {
    try {
        const updatedFields = {
            ...(title && { title }),
            ...(description && { description }),
            ...(body && { body }),
            ...(tagList && { tagList }),
        }
        const response = await fetch(`${API_URL}/articles/${slug}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({ article: updatedFields }),
        })
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        const data = await response.json()
        return data.article.slug as string
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}

export async function deleteArticle(token: string, slug: string) {
    try {
        const response = await fetch(`${API_URL}/articles/${slug}`, {
            method: 'DELETE',
            headers: { Authorization: `Token ${token}` },
        })
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
        return true
    } catch (error) {
        console.log(error)
        return false
    }
}

export async function toggleFavorite(
    token: string,
    slug: string,
    favorited: boolean,
) {
    try {
        const response = await fetch(`${API_URL}/articles/${slug}/favorite`, {
            method: favorited ? 'DELETE' : 'POST',
            headers: { Authorization: `Token ${token}` },
        })
        if (!response.ok) {
            throw await response.json()
        }
        const data = await response.json()
        return data.article as ArticleData
    } catch (error) {
        return error as { errors: Record<string, string[]> }
    }
}

export async function getArticles(limit: number, offset: number) {
    const response = await fetch(`${API_URL}/articles?limit=${limit}&offset=${offset}`)
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
    }
    return response.json() as Promise<{ articles: ArticleData[]; articlesCount: number }>
}