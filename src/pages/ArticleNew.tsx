import ArticleForm from '@components/ArticleForm'
import { useOutletContext } from 'react-router-dom'
import type { OutletContextType } from '../App'

function ArticleNew() {
    const { createArticle } = useOutletContext<OutletContextType>()
    return <ArticleForm article={null} uploadArticle={createArticle} />
}

export default ArticleNew