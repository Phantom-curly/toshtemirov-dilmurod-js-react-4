import { Link } from 'react-router-dom'
import defaultProfilePic from '../assets/img/default_profile_pic.svg'
import type { ArticleData } from '@components/Article'
import type { User } from '../App'
import { Heart } from 'lucide-react'

type handleToggleFavorite = (slug: string, favorited: boolean) => void

type ArticleCardProps = {
    article: ArticleData
    handleToggleFavorite: handleToggleFavorite
    currentUser: User | null
}

function ArticleCard({
    article,
    handleToggleFavorite,
    currentUser,
}: ArticleCardProps) {
    const created = new Date(article.createdAt)

    return (
        <div className="my-4 rounded-xl border-2 border-gray-300 bg-white px-4 py-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-3 flex justify-between">
                <div className="flex items-center gap-2">
                    {article.author.image !== null ? (
                        <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={article.author.image}
                            alt="author profile pic"
                        />
                    ) : (
                        <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={defaultProfilePic}
                            alt="author profile pic"
                        />
                    )}
                    <div>
                        <p className="font-bold text-[rgba(97,187,97,1)]">
                            {article.author.username}
                        </p>
                        <p className="font-base text-gray-400">
                            {created.toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </p>
                    </div>
                </div>
                <button
                    disabled={!currentUser}
                    onClick={() =>
                        handleToggleFavorite(article.slug, article.favorited)
                    }
                    className="flex items-center gap-1 rounded-xl border-2 border-[rgba(97,187,97,1)] px-5 pr-6 text-[rgba(97,187,97,1)] transition-colors hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                >
                    <Heart
                        size={18}
                        className={
                            article.favorited
                                ? 'fill-[rgba(97,187,97,1)]'
                                : ''
                        }
                    />
                    {article.favoritesCount}
                </button>
            </div>
            <div className="mb-3">
                <Link to={`/articles/${article.slug}`} className="group">
                    <h2 className="mb-2 text-2xl font-semibold group-hover:text-[rgba(97,187,97,1)]">
                        {article.title}
                    </h2>
                </Link>
                <p className="text-lg text-gray-500">{article.description}</p>
            </div>
            <div>
                <ul className="flex flex-wrap gap-2 text-gray-500">
                    {article.tagList.map((tag) => (
                        <li
                            key={tag}
                            className="rounded-xl border border-gray-400 px-4"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default ArticleCard