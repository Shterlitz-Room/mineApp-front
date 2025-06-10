import { observer } from "mobx-react-lite";
import {
    Card,
    CardHeader,
    Typography,
} from "@material-tailwind/react";

import SearchMenu from "./SerachMenu";
import StatsCardStore from "../store/statsCard.store";
import { useEffect } from "react";

const TABLE_HEAD = [
    {
        head: "№",
    },
    {
        head: "Имя",
    },
    {
        head: "Мощь",
    }
];

const TopCard = observer(({ header, data }) => {

    if (!data) {
        return null;
    }

    let sortedData = StatsCardStore.sortedListByPower(data)

    return (
        <div className="w-1/2">
            <Typography variant="h3">
                {header}
            </Typography>
            <Card className="bg-primary">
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
                        {sortedData.map((item, idx) => {                  
                            if(idx >= StatsCardStore.maxTopPlaces)
                                return false
                                   
                            const isLast = idx < StatsCardStore.maxTopPlaces-1 ? idx === sortedData.length - 1 : true;
                            const classes = isLast ? "p-4" : "p-4 border-b border-black";
                            
                            const place = idx + 1
                            const name = item.name ?? "Label"
                            const power = item.power ?? "Label"

                            return (
                                <tr key={place}>
                                    <td className={classes}>
                                        <div className="flex items-center gap-1">
                                            <Typography
                                                variant="small"
                                                color="blue-gray"
                                                className="font-bold"
                                            >
                                                {place}
                                            </Typography>
                                        </div>
                                    </td>
                                    <td className={classes}>
                                        <div className="flex items-center gap-1">
                                            <Typography
                                                variant="small"
                                                color="blue-gray"
                                                className="font-bold"
                                            >
                                                {name}
                                            </Typography>
                                        </div>
                                    </td>
                                    <td className={classes}>
                                        <Typography
                                            variant="small"
                                            className="font-normal text-gray-600"
                                        >
                                            {power}
                                        </Typography>
                                    </td>

                                </tr>
                            );
                        },
                        )}
                    </tbody>
                </table>
            </Card>
        </div>
    )
})

export default TopCard