import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import ReactMarkdown from 'react-markdown'
import { Heart } from 'lucide-react'
import type { User } from '../App'

export type ArticleData = {
    slug: string
    title: string
    description: string
    body: string
    tagList: string[]
    createdAt: string
    updatedAt: string
    favorited: boolean
    favoritesCount: number
    author: {
        username: string
        bio: string
        image: string | null
        following: boolean
    }
}

type toggleFavorite = (
    slug: string,
    favorited: boolean,
) => Promise<ArticleData | { errors: Record<string, string[]> } | undefined>

type ArticleProps = {
    currentUser: User | null
    deleteArticle: (slug: string) => Promise<boolean>
    toggleFavorite: toggleFavorite
}

function Article({ currentUser, deleteArticle, toggleFavorite }: ArticleProps) {
    const { slug } = useParams()
    const [article, setArticle] = useState<ArticleData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [deleteError, setDeleteError] = useState<string | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        async function loadArticle() {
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
                setError('Failed to load articles. Please try again later.')
                setLoading(false)
            }
        }
        loadArticle()
    }, [slug])

    async function handleToggleFavorite() {
        if (!article) return
        const updated = await toggleFavorite(article.slug, article.favorited)
        if (updated && 'slug' in updated) setArticle(updated)
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />

            {loading ? (
                <div className="mx-auto my-12 h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-green-500" />
            ) : error ? (
                <p className="mx-auto my-12 text-red-500">{error}</p>
            ) : article ? (
                <div className="mx-auto my-8 w-full max-w-4xl px-4">
                    <div className="mb-5 rounded-xl bg-white p-8 shadow-md">
                        <p className="font-semibold text-gray-500 italic">
                            {new Date(article.createdAt).toLocaleDateString(
                                'en-GB',
                                {
                                    day: '2-digit',
                                    month: 'long',
                                    year: 'numeric',
                                },
                            )}
                        </p>
                        <h1 className="my-5 text-center text-3xl font-semibold">
                            {article.title}
                        </h1>
                        <p className="my-5 text-xl font-medium text-gray-600 italic">
                            {article.description}
                        </p>

                        <div className="leading-relaxed text-gray-700">
                            <ReactMarkdown>{article.body}</ReactMarkdown>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-300 bg-white px-6 py-5">
                        <div className="flex items-center gap-3">
                            {article.author.image !== null && (
                                <img
                                    src={article.author.image}
                                    alt="Author pic"
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                            )}
                            <div>
                                <p className="text-sm text-gray-500">Author</p>
                                <p className="font-semibold">
                                    {article.author.username}
                                </p>
                            </div>
                        </div>

                        {currentUser?.username === article.author.username && (
                            <div className="flex items-center gap-3">
                                <Link
                                    to={`/articles/${slug}/edit`}
                                    className="rounded-lg bg-[rgba(97,187,97,1)] px-4 py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="rounded-lg border border-red-400 px-4 py-2 text-red-500 hover:bg-red-50"
                                >
                                    Delete
                                </button>

                                {isModalOpen && (
                                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                                        <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-6 shadow-md">
                                            <p className="text-center">
                                                Do you want to delete this
                                                article?
                                            </p>
                                            <div className="flex justify-center gap-3">
                                                <button
                                                    onClick={() =>
                                                        setIsModalOpen(false)
                                                    }
                                                    className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={async () => {
                                                        const success =
                                                            await deleteArticle(
                                                                article.slug,
                                                            )
                                                        if (success) {
                                                            navigate(
                                                                `/articles`,
                                                            )
                                                        } else {
                                                            setDeleteError(
                                                                'Something went wrong. Please try again.',
                                                            )
                                                            setIsModalOpen(
                                                                false,
                                                            )
                                                        }
                                                    }}
                                                    className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                                                >
                                                    Confirm
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {deleteError && (
                                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                                        <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-6 shadow-md">
                                            <p className="text-center text-red-500">
                                                {deleteError}
                                            </p>
                                            <button
                                                onClick={() =>
                                                    setDeleteError(null)
                                                }
                                                className="mx-auto rounded-lg bg-[rgba(97,187,97,1)] px-6 py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                                            >
                                                Ok
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <button
                            disabled={!currentUser}
                            onClick={handleToggleFavorite}
                            className="flex items-center gap-1 rounded-full border border-gray-300 px-4 py-2 transition-colors hover:border-[rgba(97,187,97,1)] hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-gray-300 disabled:hover:bg-transparent"
                        >
                            <Heart
                                size={16}
                                className={
                                    article.favorited
                                        ? 'fill-[rgba(97,187,97,1)] text-[rgba(97,187,97,1)]'
                                        : 'text-gray-500'
                                }
                            />
                            {article.favoritesCount}
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

export default Article
