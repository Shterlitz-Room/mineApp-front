import { useRef, useState } from "react";
import { observer } from "mobx-react-lite";
import { FaRegImage, FaPen } from "react-icons/fa6";
import { Typography } from "@material-tailwind/react";
import cc from "classcat";

const UserImage = observer(({ user, onChangeAvatar }) => {
    const inputRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file && onChangeAvatar) {
            onChangeAvatar(file);
        }
    };

    return (
        <div className="inline-block text-center">
            <Typography variant="small" className="leading-6 mb-1 text-gray-500">
                Дата регистрации: {user.created_at}
            </Typography>
            <div
                className={cc([
                    "relative inline-block bg-white rounded-lg mb-1 cursor-pointer",
                    { "p-10": !user.image_base64 },
                ])}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onClick={handleClick}
            >
                {user.image_base64 ? (
                    <img
                        src={user.image_base64}
                        alt="Аватар"
                        className="w-40 h-40 object-cover rounded-lg"
                    />
                ) : (
                    <FaRegImage className="h-20 w-20 text-gray-400" />
                )}

                {hovered && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg">
                        <FaPen className="text-white text-3xl" />
                    </div>
                )}

                <input
                    type="file"
                    accept="image/*"
                    ref={inputRef}
                    className="hidden"
                    onChange={handleFileChange}
                />
                
            </div>
            <Typography variant="h5" className="mb-1" color="gray">
                {user.username}
            </Typography>
            <Typography variant="small" className="mb-1 text-gray-500">
                ID: {user.id}
            </Typography>
        </div>
    );
});

export default UserImage;
