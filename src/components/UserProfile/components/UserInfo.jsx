import { observer } from "mobx-react-lite";
import UserImage from "./UserImage";
import { FaGear } from "react-icons/fa6";
import { Link } from "react-router-dom";


const UserInfo = observer(({ user }) => {

    let playerInfo = {
        status: "Online",
        rankingPlace: 1,
        playerPower: 1000,
        clan: "Verolf",
        clanRole: "owner",
    }

    return (
        <div className="bg-primary rounded-lg p-5 flex gap-6">
            {/* TODO: загрузка картинок с бэка */}

            <UserImage user={user} />
            <div className="bg-ui-kit rounded-lg flex-1 mt-7 p-6 flex justify-between">
                <div className="flex flex-col gap-5 w-full max-w-48">
                    {
                        Object.keys(playerInfo).map((key) => {

                            return (
                                <div className="border-b border-black" key={key}>
                                    {key}: {playerInfo[key]}
                                </div>
                            )
                        })
                    }
                </div>
                <div className="">
                    <div className="rounded-lg p-2.5 border border-black">
                        <Link to="/settings">
                            <FaGear className="w-8 h-8 fill-vertex"/>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    )
})

export default UserInfo