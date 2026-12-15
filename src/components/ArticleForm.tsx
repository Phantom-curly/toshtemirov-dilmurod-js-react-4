import { useForm } from 'react-hook-form'
import type { ArticleData } from '@components/Article'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '@components/Header'
import type { User } from '../App'

type ArticleFormData = {
    title: string
    description: string
    body: string
    tagList: string[]
}

type uploadArticle = (
    title: string,
    description: string,
    body: string,
    tagList: string[],
) => Promise<{ errors: Record<string, string[]> } | string | undefined>

type ArticleFormProps = {
    article: ArticleData | null
    uploadArticle: uploadArticle
    currentUser: User | null
}

function ArticleForm({ article, uploadArticle, currentUser }: ArticleFormProps) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<ArticleFormData>({
        defaultValues: {
            title: article?.title ?? '',
            description: article?.description ?? '',
            body: article?.body ?? '',
            tagList: article?.tagList ?? [],
        },
    })

    const [tags, setTags] = useState<string[]>(article?.tagList ?? [])
    const [tagInput, setTagInput] = useState('')
    const navigate = useNavigate()

    function addTag() {
        if (!tagInput.trim()) return
        setTags([...tags, tagInput.trim()])
        setTagInput('')
    }

    function removeTag(tagToRemove: string) {
        setTags(tags.filter((tag) => tag !== tagToRemove))
    }

    async function onSubmit(data: ArticleFormData) {
        const result = await uploadArticle(
            data.title,
            data.description,
            data.body,
            tags,
        )
        if (typeof result === 'string') {
            navigate(`/articles/${result}`)
        } else if (result) {
            for (const field in result.errors) {
                setError(field as keyof ArticleFormData, {
                    message: result.errors[field][0],
                })
            }
        }
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />
            <div className="flex flex-1 items-center justify-center py-8">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex w-full max-w-xl flex-col gap-4 rounded-xl bg-white p-8 shadow-md"
                >
                    <h1 className="text-center text-2xl font-semibold text-[rgba(97,187,97,1)]">
                        {article ? 'Edit Article' : 'New Article'}
                    </h1>

                    <label className="flex flex-col gap-1">
                        Article title
                        <input
                            type="text"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('title', {
                                required: 'Title is required',
                            })}
                        />
                        {errors.title && (
                            <p className="text-sm text-red-500">{errors.title.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Give it a short description
                        <input
                            type="text"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('description', {
                                required: 'Description is required',
                            })}
                        />
                        {errors.description && (
                            <p className="text-sm text-red-500">{errors.description.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Contents
                        <textarea
                            className="min-h-32 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('body', {
                                required: 'Article contents are required',
                            })}
                        />
                        {errors.body && (
                            <p className="text-sm text-red-500">{errors.body.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Tags (add one at a time)
                        <div className="flex gap-2">
                            <input
                                type="text"
                                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                                value={tagInput}
                                onChange={(event) => setTagInput(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault()
                                        addTag()
                                    }
                                }}
                            />
                            <button
                                type="button"
                                onClick={addTag}
                                className="rounded-lg bg-[rgba(97,187,97,1)] px-4 text-white hover:bg-[rgba(80,165,80,1)]"
                            >
                                Add
                            </button>
                        </div>
                    </label>

                    <ul className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <li
                                key={tag}
                                className="flex items-center gap-1 rounded-full border border-[rgba(97,187,97,1)] px-3 py-1 text-sm text-[rgba(97,187,97,1)]"
                            >
                                {tag}
                                <button
                                    type="button"
                                    onClick={() => removeTag(tag)}
                                    className="text-gray-400 hover:text-red-500"
                                >
                                    x
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="submit"
                        className="mt-2 rounded-lg bg-[rgba(97,187,97,1)] py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                    >
                        Upload
                    </button>
                </form>
            </div>
        </div>
    )
}

export default ArticleForm