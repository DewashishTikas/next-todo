import { useRouter } from 'next/navigation';
import React from 'react';

const UserIcon = () => (
    <svg
        className="w-4 h-4 text-gray-400"
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
        />
    </svg>
);


const ProfileCard = ({ user }) => {
    const router = useRouter()
    async function handleLogout() {
        const res = await fetch("/api/logout", {
            method: "POST"
        })
        if (res.status === 204) {
            router.push("/auth/login")
        }
    }

    if (!user) {
        return null;
    }

    return (
        <div className="absolute top-16 right-4 w-72 bg-white border border-gray-200 rounded-lg shadow-lg p-6 text-center">
            <div className=" mb-4  flex justify-center">
                {user.photoUrl ? (
                    <img
                        className="w-12 h-12  rounded-full object-cover block"
                        src={user.photoUrl}
                        alt="Profile"
                    />
                ) : (
                    <UserIcon className=" w-px h-px block" />
                )}
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            <button className="cursor-pointer my-2 px-4 py-2 sm:w-full w-auto    bg-red-500 text-white rounded-md" onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default ProfileCard;
