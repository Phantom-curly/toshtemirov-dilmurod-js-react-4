import type { User } from '../App'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Header from '@components/Header'
import defaultProfilePic from '../assets/img/default_profile_pic.svg'

type updateUser = (
    username: string,
    email: string,
    bio: string,
    image: string,
    password: string,
) => Promise<{ errors: Record<string, string[]> } | undefined>

type FormData = {
    username: string
    email: string
    bio: string
    image: string
    password: string
}

type SettingProps = {
    currentUser: User | null
    updateUser: updateUser
}

function Settings({ currentUser, updateUser }: SettingProps) {
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        watch,
        setError,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            username: currentUser?.username ?? '',
            email: currentUser?.email ?? '',
            bio: currentUser?.bio ?? '',
            image: currentUser?.image ?? '',
        },
    })

    if (!currentUser) return null

    const avatarPreview = watch('image') || defaultProfilePic

    async function onSubmit(data: FormData) {
        const result = await updateUser(
            data.username,
            data.email,
            data.bio,
            data.image,
            data.password,
        )
        if (result) {
            for (const field in result.errors) {
                setError(field as keyof FormData, {
                    message: result.errors[field][0],
                })
            }
        } else {
            navigate('/profile')
        }
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header currentUser={currentUser} />
            <div className="flex flex-1 items-center justify-center py-8">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 shadow-md"
                >
                    <h1 className="text-center text-2xl font-semibold text-[rgba(97,187,97,1)]">
                        Settings
                    </h1>

                    <img
                        src={avatarPreview}
                        alt="avatar preview"
                        className="mx-auto h-20 w-20 rounded-full object-cover"
                    />

                    <label className="flex flex-col gap-1">
                        Username
                        <input
                            type="text"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('username', {
                                required: 'Username is required',
                            })}
                        />
                        {errors.username && (
                            <p className="text-sm text-red-500">{errors.username.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Email
                        <input
                            type="email"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'Invalid email address',
                                },
                            })}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500">{errors.email.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Bio
                        <textarea
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('bio')}
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        Avatar image URL
                        <input
                            type="text"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('image', {
                                validate: (value) => {
                                    if (!value) return true
                                    try {
                                        new URL(value)
                                        return true
                                    } catch {
                                        return 'Must be a valid URL'
                                    }
                                },
                            })}
                        />
                        {errors.image && (
                            <p className="text-sm text-red-500">{errors.image.message}</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        New password
                        <input
                            type="password"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                            {...register('password', {
                                validate: (value) =>
                                    !value ||
                                    (value.length >= 6 && value.length <= 40) ||
                                    'Password must be between 6 and 40 characters',
                            })}
                        />
                        {errors.password && (
                            <p className="text-sm text-red-500">{errors.password.message}</p>
                        )}
                    </label>

                    <button
                        type="submit"
                        className="mt-2 rounded-lg bg-[rgba(97,187,97,1)] py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                    >
                        Save
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Settings