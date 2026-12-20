import defaultProfilePic from '../assets/img/default_profile_pic.svg'
import { useAuth } from '../context/AuthContext'

function Profile() {
    const { currentUser, setCurrentUser } = useAuth()

    if (!currentUser) return null

    function handleLogOut() {
        setCurrentUser(null)
    }

    return (
        <div className="flex flex-1 items-center justify-center py-8">
            <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl bg-white p-8 shadow-md">
                {!currentUser.image ? (
                    <img
                        className="h-24 w-24 rounded-full object-cover"
                        src={defaultProfilePic}
                        alt="user default profile pic"
                    />
                ) : (
                    <img
                        className="h-24 w-24 rounded-full object-cover"
                        src={currentUser.image}
                        alt="user profile pic"
                    />
                )}
                <p className="text-xl font-semibold text-[rgba(97,187,97,1)]">
                    {currentUser.username}
                </p>
                <p className="text-center text-gray-600">{currentUser.bio}</p>
                <button
                    onClick={handleLogOut}
                    className="mt-2 rounded-lg bg-[rgba(97,187,97,1)] px-6 py-2 text-white hover:bg-[rgba(80,165,80,1)]"
                >
                    Log out
                </button>
            </div>
        </div>
    )
}

export default Profile
