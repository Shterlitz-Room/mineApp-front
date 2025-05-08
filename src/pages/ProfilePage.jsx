import { observer } from "mobx-react-lite";
import { useParams, Navigate } from "react-router-dom";
import userPanelStore from "../components/Header/store/userPanel.store";
import Skeleton from "react-loading-skeleton";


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
    const { userId } = useParams();
    const userParamId = parseInt(userId);
    const { user, isLoading } = userPanelStore;

    if (isLoading) {
        return ProfilePageSkeleton();
    }

    if (user.id !== userParamId) {
        return <Navigate to={`/profile/${user.id}`} replace />;
    }

    return (
        <div className="flex flex-col">
            <div className="m-4">
                <h1>{user.username}</h1>
                <p>{user.email}</p>
            </div>
        </div>
    );
});

export default ProfilePage;