import { observer } from "mobx-react-lite";
import { Typography } from "@material-tailwind/react";

const NotFoundPage = observer(() => {


    return (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Typography variant="h1" color="gray" className="opacity-75">
                404 Not Found
            </Typography>
        </div>
    )
})

export default NotFoundPage;