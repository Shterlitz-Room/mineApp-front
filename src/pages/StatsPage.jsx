import { observer } from "mobx-react-lite";
import Skeleton from "react-loading-skeleton";
import StatsCard from "../components/StatsCard/components/StatsCard";
import PlayersStore from "../components/Players/store/Players.store";
import clansStore from "../components/Clans/store/clans.store";
import TopCard from "../components/StatsCard/components/TopCard";
import { useMemo } from "react";

function StatsPageSkeleton() {
    return (
        <div className="">
            <div className="flex flex-col gap-4 mb-4">
                <div className="flex gap-4 justify-center">
                    <Skeleton height={188} width={350} containerClassName={""} />
                    <Skeleton height={188} width={350} containerClassName={""} />
                </div>
                <div className="flex justify-center">
                    <Skeleton height={188} width={450} containerClassName={""} />
                </div>
            </div>
            <Skeleton height={326} width={"100%"} containerClassName={""} />
        </div>
    )
}

const StatsPage = observer(() => {
    // Создаем реактивные данные внутри компонента
    const topStats = useMemo(() => [
        {
            header: "Топ кланов",
            value: clansStore.clans,
        },
        {
            header: "Топ игроков",
            value: PlayersStore.players,
        }
    ], [clansStore.clans, PlayersStore.players]);

    const generalStats = useMemo(() => [
        {
            header: "Кланы",
            value: clansStore.clans
        },
        // {
        //     header: "Подземелья",
        //     value: clansStore.clans
        // }
    ], [clansStore.clans]);

    if (clansStore.isLoading || PlayersStore.isLoading) {
        return <StatsPageSkeleton />;
    }
    
    return (
        <div className="flex flex-col m-4 gap-6">
            <div className="flex gap-6">
                {topStats.map(({ header, value }, idx) => (
                    <TopCard header={header} data={value} key={idx} />
                ))}
            </div>
            {generalStats.map(({ header, value }, idx) => (
                <StatsCard header={header} data={value} key={idx} />
            ))}
        </div>
    );
});

export default StatsPage;