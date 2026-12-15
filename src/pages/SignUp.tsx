import { useForm } from 'react-hook-form'
import Header from '@components/Header'
import type { User } from '../App'
import { useNavigate } from 'react-router-dom'

type SignUpProps = {
    signUp: (
        email: string,
        username: string,
        password: string,
    ) => Promise<{ errors: Record<string, string[]> } | undefined>
    currentUser: User | null
}

type FormData = {
    email: string
    username: string
    password: string
    repeatPassword: string
    acceptTerms: boolean
}

function SignUp({ signUp, currentUser }: SignUpProps) {
    const {
        register,
        handleSubmit,
        watch,
        setError,
        formState: { errors },
    } = useForm<FormData>()
    const navigate = useNavigate()

    async function onSubmit(data: FormData) {
        const result = await signUp(data.email, data.username, data.password)
        if (result) {
            for (const field in result.errors) {
                if (field === 'body') {
                    setError('root', { message: result.errors[field][0] })
                } else {
                    setError(field as keyof FormData, {
                        message: result.errors[field][0],
                    })
                }
            }
        } else {
            navigate('/')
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
                        Sign Up
                    </h1>

                    <label className="flex flex-col gap-1">
                        Email
                        <input
                            type="email"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[rgba(97,187,97,1)] focus:outline-none"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'Invalid email address',
                                },
                            })}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Username
                        <input
                            type="text"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[rgba(97,187,97,1)] focus:outline-none"
                            {...register('username', {
                                required: 'Username is required',
                                minLength: 3,
                                maxLength: 20,
                            })}
                        />
                        {errors.username && (
                            <p className="text-sm text-red-500">
                                {errors.username.message}
                            </p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Password
                        <input
                            type="password"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[rgba(97,187,97,1)] focus:outline-none"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message:
                                        'Password must be between 6 and 40 characters',
                                },
                                maxLength: {
                                    value: 40,
                                    message:
                                        'Password must be between 6 and 40 characters',
                                },
                            })}
                        />
                        {errors.password && (
                            <p className="text-sm text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1">
                        Repeat the password
                        <input
                            type="password"
                            className="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-[rgba(97,187,97,1)] focus:outline-none"
                            {...register('repeatPassword', {
                                required: 'Please repeat your password',
                                validate: (value) =>
                                    value === watch('password') ||
                                    'Passwords do not match',
                            })}
                        />
                        {errors.repeatPassword && (
                            <p className="text-sm text-red-500">
                                {errors.repeatPassword.message}
                            </p>
                        )}
                    </label>

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register('acceptTerms', {
                                required: 'You must accept the terms',
                            })}
                        />
                        I agree to the terms and conditions
                    </label>
                    {errors.acceptTerms && (
                        <p className="text-sm text-red-500">
                            {errors.acceptTerms.message}
                        </p>
                    )}
                    {errors.root && (
                        <p className="text-sm text-red-500">
                            {errors.root.message}
                        </p>
                    )}
                    <button
                        type="submit"
                        className="mt-2 rounded-lg bg-[rgba(97,187,97,1)] py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    )
}

export default SignUp
