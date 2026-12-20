import { useState, useEffect } from 'react'
import Tags from '@components/Tags'
import ArticleList from '@components/ArticlesList'
import Pagination from '@components/Pagination'
import type { ArticleData } from '@components/Article'
import { getArticles, toggleFavorite } from '../services/articleService'
import { useAuth } from '../context/AuthContext'

const limit = 5

function ArticlesListPage() {
    const { currentUser } = useAuth()

    const [articles, setArticles] = useState<ArticleData[] | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [pages, setPages] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function loadArticles() {
            setLoading(true)
            setError(null)
            try {
                const data = await getArticles(limit, (currentPage - 1) * limit)
                setArticles(data.articles)
                setPages(Math.ceil(data.articlesCount / limit))
                setLoading(false)
            } catch (error) {
                console.log(error)
                setError('Failed to load articles. Please try again later.')
                setLoading(false)
            }
        }
        loadArticles()
    }, [currentPage])

    async function handleToggleFavorite(slug: string, favorited: boolean) {
        if (!currentUser) return
        const updated = await toggleFavorite(currentUser.token, slug, favorited)
        if (updated && 'slug' in updated) {
            if (!articles) return
            setArticles(articles.map((a) => (a.slug === slug ? updated : a)))
        }
    }

    return (
        <div className="flex-1">
            <div className="mx-auto my-4 max-w-4xl">
                <Tags />
                {loading ? (
                    <div className="flex min-h-[400px] items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-green-500" />
                    </div>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <ArticleList
                        articles={articles}
                        handleToggleFavorite={handleToggleFavorite}
                        currentUser={currentUser}
                    />
                )}
            </div>
            <Pagination
                pages={pages}
                currentPage={currentPage}
                assignCurrentPage={setCurrentPage}
            />
        </div>
    )
}

export default ArticlesListPage
