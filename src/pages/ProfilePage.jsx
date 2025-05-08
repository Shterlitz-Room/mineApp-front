import { observer } from "mobx-react-lite";
import { useParams, Navigate } from "react-router-dom";
import userPanelStore from "../components/Header/store/userPanel.store";

const ProfilePage = observer(() => {
    const { userId } = useParams();
    const userParamId = parseInt(userId);
    const { user, isLoading } = userPanelStore;

    if (isLoading) {
        return <div>Загрузка...</div>;
    }

    if (user.id !== userParamId) {
        return <Navigate to={`/profile/${user.id}`} replace />;
    }

    return (
        <div className="">
            <h1>{user.username}</h1>
            <p>{user.email}</p>
        </div>
    );
});

export default ProfilePage;