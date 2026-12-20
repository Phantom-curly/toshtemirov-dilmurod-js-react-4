import { Link } from 'react-router-dom'
import { Pencil, Settings as SettingsIcon } from 'lucide-react'
import type { User } from '../services/authService'
import defaultProfilePic from '../assets/img/default_profile_pic.svg'

type HeaderProps = {
    currentUser: User | null
}

function Header({ currentUser }: HeaderProps) {
    return (
        <div className="flex flex-wrap justify-center">
            <div className="flex w-[60%] items-center justify-between py-4">
                <Link
                    to="/"
                    className="text-xl font-semibold text-[rgba(97,187,97,1)]"
                >
                    Realworld Blog
                </Link>
                <div className="flex items-center gap-3 text-gray-700">
                    <Link to="/">Home</Link>
                    {!currentUser ? (
                        <>
                            <Link to="/sign-in">Sign In</Link>
                            <Link to="/sign-up">Sign Up</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/new-article" className="flex items-center gap-1">
                                <Pencil size={16} />
                                New Post
                            </Link>
                            <Link to="/settings" className="flex items-center gap-1">
                                <SettingsIcon size={16} />
                                Settings
                            </Link>
                            <Link to="/profile" className="flex items-center gap-2">
                                <img
                                    src={currentUser.image || defaultProfilePic}
                                    alt={currentUser.username}
                                    className="h-8 w-8 rounded-full object-cover"
                                />
                                <span>{currentUser.username}</span>
                            </Link>
                        </>
                    )}
                </div>
            </div>
            <div className="w-full bg-[rgba(97,187,97,1)] py-15 text-center text-white shadow-[inset_0_0_15px_rgba(0,0,0,0.3)]">
                <h1 className="text-5xl font-semibold text-shadow-md/20 underline decoration-1 underline-offset-4">
                    Realworld Blog
                </h1>
                <p className="font-extralight font-stretch-semi-expanded text-lg">
                    A place to share your knowledge.
                </p>
            </div>
        </div>
    )
}

export default Header