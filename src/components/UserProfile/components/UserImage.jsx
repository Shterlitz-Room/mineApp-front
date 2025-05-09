import { observer } from "mobx-react-lite";
import { FaRegImage } from "react-icons/fa6";
import { Typography } from "@material-tailwind/react";

const UserImage = observer(({ user }) => {

    return (
        <div className="inline-block">
            <div className="text-center">
                <Typography variant="small" className="leading-6 mb-1 text-gray-500">
                    Дата регистрации: {user.created_at}
                </Typography>
                {/* <p className="text-xs text-gray-500 leading-6 mb-1">Дата регистрации: {user.created_at}</p> */}
                <div className="inline-block  bg-white p-10 rounded-lg mb-1">
                    <FaRegImage className="h-20 w-20" />
                </div>
                <Typography variant="h5" className="mb-1" color="gray">
                    {user.username}
                </Typography>
                <Typography variant="small" className="mb-1 text-gray-500">
                    ID: {user.id}
                </Typography>
            </div>
        </div>
    )
})

export default UserImage