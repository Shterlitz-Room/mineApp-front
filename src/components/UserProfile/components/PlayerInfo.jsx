import { observer } from "mobx-react-lite";
import UserImage from "./UserImage";
import { FaGear } from "react-icons/fa6";
import { Link } from "react-router-dom";
import {
    Card,
    CardHeader,
    CardBody,
    Typography,
    IconButton,
} from "@material-tailwind/react";
import UserPanelStore from "../../Header/store/userPanel.store";


const PlayerInfo = observer(({ user, userInfo }) => {
    const handleAvatarChange = (file) => {
        // вызываем MobX метод загрузки аватара
        UserPanelStore.uploadAvatar(user.id, file);
    };

    return (
        <Card className="bg-primary flex-row p-5">
            <CardHeader
                shadow={false}
                floated={true}
                color="transparent"
                className="pt-6"
            >
                <UserImage user={user} onChangeAvatar={handleAvatarChange} />;
            </CardHeader>
            <CardBody className="bg-ui-kit flex justify-between flex-1 mt-7 rounded-lg">
                <div className="grid grid-cols-1 w-full max-w-64 divide-y divide-black rounded-md overflow-hidden">
                    {
                        userInfo ?
                            userInfo.map(({ title, value }, key) => {

                                return (
                                    <Typography key={key} variant="paragraph" className="px-4 py-3">
                                        {title}: {value}
                                    </Typography>
                                )
                            })
                            :
                            <Typography variant="h3">
                                Нет информации
                            </Typography>
                    }
                </div>
                <div className="">
                    <Link to="/profile/settings">
                        <IconButton variant="outlined" size="lg">
                            <FaGear className="h-8 w-8 fill-vertex" />
                        </IconButton>
                    </Link>
                </div>
            </CardBody>
        </Card>
    )
})

export default PlayerInfo