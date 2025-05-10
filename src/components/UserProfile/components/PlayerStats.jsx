import { observer } from "mobx-react-lite";
import {
    Card,
    Typography,
} from "@material-tailwind/react";

const TABLE_HEAD = [
    {
        head: "Показатель",
    },
    {
        head: "Значение",
    }
];

const PlayerStats = observer(({ user, userStats }) => {


    return userStats && (
        <Card className="bg-primary">
            {/* <CardHeader
                floated={false}
                shadow={false}
                className="bg-primary mb-2 rounded-none p-2"
            >
            </CardHeader> */}
            <table className="w-full min-w-max table-auto text-left">
                <thead>
                    <tr>
                        {TABLE_HEAD.map(({ head, icon }) => (
                            <th key={head} className="border-b border-black p-4">
                                <div className="flex items-center gap-1">
                                    {icon}
                                    <Typography
                                        color="blue-gray"
                                        variant="small"
                                        className="!font-bold"
                                    >
                                        {head}
                                    </Typography>
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {userStats.map(
                        ({ title, value }, index) => {
                            const isLast = index === userStats.length - 1;
                            const classes = isLast ? "p-4" : "p-4 border-b border-black";

                            return (
                                <tr key={title}>
                                    <td className={classes}>
                                        <div className="flex items-center gap-1">
                                            <Typography
                                                variant="small"
                                                color="blue-gray"
                                                className="font-bold"
                                            >
                                                {title}
                                            </Typography>
                                        </div>
                                    </td>
                                    <td className={classes}>
                                        <Typography
                                            variant="small"
                                            className="font-normal text-gray-600"
                                        >
                                            {value}
                                        </Typography>
                                    </td>

                                </tr>
                            );
                        },
                    )}
                </tbody>
            </table>
        </Card>
    );
})

export default PlayerStats