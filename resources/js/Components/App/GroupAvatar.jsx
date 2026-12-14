import { UserGroupIcon } from "@heroicons/react/24/solid";

const GroupAvatar = ({}) => {
    return (
        <>
            <div className="avatar">
                <div className="bg-gray-400 text-gray-800 rounded-full flex items-center justify-center w-8">
                    <UserGroupIcon className="w-4 h-4" />
                </div>
            </div>
        </>
    )
}

export default GroupAvatar