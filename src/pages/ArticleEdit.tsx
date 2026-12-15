import { useParams } from 'react-router-dom'
import ArticleForm from '@components/ArticleForm'
import { useEffect, useState } from 'react'
import type { ArticleData } from '@components/Article'
import type { User } from '../App'


type ArticleDataProps = {
    updateArticle: (
        title: string,
        description: string,
        body: string,
        tagList: string[],
        slug: string,
    ) => Promise<{ errors: Record<string, string[]> } | string | undefined>
    currentUser: User | null
}

function ArticleEdit({ updateArticle, currentUser }: ArticleDataProps) {
    const { slug } = useParams()
    const [ article, setArticle ] = useState<ArticleData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function loadArticles() {
            setLoading(true)
            setError(null)
            try {
                const response = await fetch(
                    `https://realworld.habsida.net/api/articles/${slug}`,
                )
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }
                const data = await response.json()
                setArticle(data.article)
                setLoading(false)
            } catch (error) {
                console.log(error)
                setError('Failed to load the article. Please try again later.')
                setLoading(false)
            }
        }
        loadArticles()
    }, [slug])

    if (!slug) return null

    return (
        <>
            {loading ? (
                <div className="flex min-h-[400px] items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-green-500" />
                </div>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <ArticleForm
                    article={article}
                    uploadArticle={(title, description, body, tagList) =>
                        updateArticle(title, description, body, tagList, slug)
                    }
                    currentUser={currentUser}
                />
            )}
        </>
    )
}

export default ArticleEdit
