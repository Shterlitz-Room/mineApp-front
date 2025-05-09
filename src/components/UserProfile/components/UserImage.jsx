import { observer } from "mobx-react-lite";
import { FaRegImage } from "react-icons/fa6";

const UserImage = observer(({ user }) => {


    return (
        <div className="inline-block">
            <div className="text-center">
                <p className="text-xs text-gray-500 leading-6 mb-1">Дата регистрации: {user.created_at}</p>
                <div className="inline-block  bg-white p-10 rounded-lg mb-1">
                    <FaRegImage className="h-20 w-20" />
                </div>
                <p className="text-xl font-semibold mb-1"> {user.username} </p>
                <p className="text-xs text-gray-500 mb-1">ID: {user.id}</p>
            </div>
        </div>
    )
})

export default UserImage