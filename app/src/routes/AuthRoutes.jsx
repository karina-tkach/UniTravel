import { Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";

const AuthRoutes = [
    <Route path="/profile" element={<ProtectedRoute requiredRoles={["VISITOR", "ADMIN", "PARTNER", "ANALYST"]}>
        <ProfilePage/>
    </ProtectedRoute>} />,

];

export default AuthRoutes;
