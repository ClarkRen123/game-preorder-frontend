import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import BrowsePage from "@/features/games/BrowsePage";
import GameDetailPage from "@/features/games/GameDetailPage";
import MyPreordersPage from "@/features/preorders/MyPreordersPage";
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <BrowsePage /> },
            { path: "games/:id", element: <GameDetailPage /> },
            { path: "preorders", element: <MyPreordersPage /> },
            { path: "login", element: <LoginPage /> },
            { path: "register", element: <RegisterPage /> }
        ],
    },
]);

