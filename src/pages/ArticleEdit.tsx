import { useParams } from 'react-router-dom'
import ArticleForm from '@components/ArticleForm'
import { useEffect, useState } from 'react'
import type { ArticleData } from '@components/Article'
import { getArticle } from '../services/articleService'
import type { User } from '../services/authService'

type ArticleEditProps = {
    currentUser: User | null
}

function ArticleEdit({ currentUser }: ArticleEditProps) {
    const { slug } = useParams()
    const [article, setArticle] = useState<ArticleData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function loadArticle() {
            if (!slug) return
            setLoading(true)
            setError(null)
            try {
                const data = await getArticle(slug)
                setArticle(data)
                setLoading(false)
            } catch (error) {
                console.log(error)
                setError('Failed to load the article. Please try again later.')
                setLoading(false)
            }
        }
        loadArticle()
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
                <ArticleForm article={article} currentUser={currentUser} />
            )}
        </>
    )
}

export default ArticleEdit