import {Route} from "react-router-dom";
import OffersPage from "../pages/OffersPage";
import HomePage from "../pages/HomePage.jsx";
import ErrorPage from "../pages/ErrorPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import HotelDetailsPage from "../pages/HotelDetailsPage.jsx"
import TransportDetailsPage from "../pages/TransportDetailsPage.jsx";

const PublicRoutes = [
    <Route path="/" element={<HomePage/>} />,
    <Route path="/offers" element={<OffersPage/>} />,
    <Route path="/housing/details/:id" element={<HotelDetailsPage/>} />,
    <Route path="/transport/details/:id" element={<TransportDetailsPage/>} />,
    <Route path="/register" element={<RegisterPage />} />,
    <Route path="/login" element={<LoginPage />} />,

    <Route path="/error" element={<ErrorPage />} />
];

export default PublicRoutes;