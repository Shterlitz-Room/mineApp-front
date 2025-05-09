import { observer } from "mobx-react-lite";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import {
    Card,
    Input,
    CardHeader,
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

const TABLE_ROWS = [
    {
        indication: "Убитых мобов:",
        value: "10",
    },
    {
        indication: "Убитых элитных мобов:",
        value: "10",
    },
    {
        indication: "Количество смертей:",
        value: "10",
    },
    {
        indication: "Времени в игре:",
        value: "36 ч",
    },
];


const UserStats = observer(({ user }) => {


    return (
        <Card className="bg-primary">
            <CardHeader
                floated={false}
                shadow={false}
                className="bg-primary mb-2 rounded-none p-2"
            >
                <div className="w-full md:w-96 border-black">
                    <Input
                        color="black"
                        label="Найти показатель"
                        icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                        disabled 
                    />
                </div>
            </CardHeader>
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
                    {TABLE_ROWS.map(
                        ({ indication, value}, index) => {
                            const isLast = index === TABLE_ROWS.length - 1;
                            const classes = isLast ? "p-4" : "p-4 border-b border-black";

                            return (
                                <tr key={indication}>
                                    <td className={classes}>
                                        <div className="flex items-center gap-1">
                                            <Typography
                                                variant="small"
                                                color="blue-gray"
                                                className="font-bold"
                                            >
                                                {indication}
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

export default UserStats