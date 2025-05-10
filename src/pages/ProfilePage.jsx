import { observer } from "mobx-react-lite";
import userPanelStore from "../components/Header/store/userPanel.store";
import Skeleton from "react-loading-skeleton";
import PlayerInfo from "../components/UserProfile/components/PlayerInfo";
import PlayerStats from "../components/UserProfile/components/PlayerStats";
import ProfileLocalStore from "../components/UserProfile/store/profileLocal.store";


function ProfilePageSkeleton() {
    return (
        <div className="">
            <div className="flex gap-4 mb-4">
                <Skeleton height={148} width={148} containerClassName={""} />
                <Skeleton height={326} width={"100%"} containerClassName={"flex-1"} />
            </div>
            <Skeleton height={326} width={"100%"} containerClassName={""} />
        </div>
    )
}

const ProfilePage = observer(() => {
    const { user, isLoading } = userPanelStore;

    if (isLoading) {
        return ProfilePageSkeleton();
    }

    let userProfileInfo, userProfileStats;
    if (user.player_id) {
        let profileLocalStore = new ProfileLocalStore(user.player_id);
        userProfileInfo = profileLocalStore.playerInfo
        userProfileStats = profileLocalStore.playerStats
    }

    return (
        <div className="flex flex-col m-4 gap-6">

            <PlayerInfo user={user} userInfo={userProfileInfo} />
            <PlayerStats user={user} userStats={userProfileStats} />

        </div>
    );
});

export default ProfilePage;