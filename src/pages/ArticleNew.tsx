import ArticleForm from "@components/ArticleForm"
import type { User } from '../App'

type ArticleNewProps = {
    createArticle: (
        title: string,
        description: string,
        body: string,
        tagList: string[],
    ) => Promise<{ errors: Record<string, string[]> } | string | undefined>
        currentUser: User | null

}

function ArticleNew({ createArticle, currentUser }: ArticleNewProps) {
    return <ArticleForm article={null} uploadArticle={createArticle} currentUser={currentUser}/>
}

export default ArticleNew