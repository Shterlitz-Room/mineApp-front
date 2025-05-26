import {Navigate} from "react-router-dom";
import DialogFormStore from "../components/Header/store/userPanel.store";

export const ProtectedRoute = ({children}) => {
    return DialogFormStore.isAuth ? children : <Navigate to="/"/>;
};
