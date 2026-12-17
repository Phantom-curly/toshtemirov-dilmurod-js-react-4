import ArticleForm from '@components/ArticleForm'
import type { User } from '../services/authService'

type ArticleNewProps = {
    currentUser: User | null
}

function ArticleNew({ currentUser }: ArticleNewProps) {
    return <ArticleForm article={null} currentUser={currentUser} />
}

export default ArticleNew