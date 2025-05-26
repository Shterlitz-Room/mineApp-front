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
    const profileLocalStore = user?.player_id ? new ProfileLocalStore(user.player_id) : null;
    
    if (isLoading || profileLocalStore?.isLoading) {
        return ProfilePageSkeleton()
    }

    return (
        <div className="flex flex-col m-4 gap-6">

            <PlayerInfo user={user} userInfo={profileLocalStore?.playerInfo || null} />
            <PlayerStats user={user} userStats={profileLocalStore?.playerStats || null} />

        </div>
    );
});

export default ProfilePage;