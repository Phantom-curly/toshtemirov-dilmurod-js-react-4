import ArticleCard from './ArticleCard'
import type { ArticleData } from '@components/Article'
import type { User } from '../services/authService'

type handleToggleFavorite = (slug: string, favorited: boolean) => void

type ArticleListProps = {
    articles: ArticleData[] | null
    handleToggleFavorite: handleToggleFavorite
    currentUser: User | null
}

function ArticleList({
    articles,
    handleToggleFavorite,
    currentUser,
}: ArticleListProps) {
    return (
        <ul>
            {(articles ?? []).map((article) => (
                <ArticleCard
                    key={article.slug}
                    article={article}
                    handleToggleFavorite={handleToggleFavorite}
                    currentUser={currentUser}
                />
            ))}
        </ul>
    )
}

export default ArticleList
