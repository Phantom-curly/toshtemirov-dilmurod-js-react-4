import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { signIn, parseAuthError } from '../services/authService'
import type { User } from '../services/authService'

type FormData = {
    email: string
    password: string
}

type SignInProps = {
    saveUser: (user: User) => void
}

function SignIn({ saveUser }: SignInProps) {
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<FormData>()

    async function onSubmit(data: FormData) {
        const result = await signIn(data.email, data.password)
        if ('errors' in result) {
            for (const field in result.errors) {
                if (field === 'body') {
                    setError('root', {
                        message: parseAuthError(result.errors[field][0]),
                    })
                } else {
                    setError(field as keyof FormData, {
                        message: result.errors[field][0],
                    })
                }
            }
        } else {
            saveUser(result)
            navigate('/')
        }
    }

    return (
        <div className="flex flex-1 items-center justify-center">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 shadow-md"
            >
                <h1 className="text-center text-2xl font-semibold text-[rgba(97,187,97,1)]">
                    Sign In
                </h1>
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
                    Password
                    <input
                        type="password"
                        className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[rgba(97,187,97,1)]"
                        {...register('password', { required: 'Password is required' })}
                    />
                    {errors.password && (
                        <p className="text-sm text-red-500">{errors.password.message}</p>
                    )}
                </label>
                {errors.root && (
                    <p className="text-sm text-red-500">{errors.root.message}</p>
                )}
                <button
                    type="submit"
                    className="mt-2 rounded-lg bg-[rgba(97,187,97,1)] py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                >
                    Sign In
                </button>
            </form>
        </div>
    )
}

export default SignIn