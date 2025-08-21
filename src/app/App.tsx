import { Outlet } from "react-router-dom";
import Navbar from "@/components/navbar";
import "./App.css";

export default function App() {
    return (
        <>
            <Navbar />
            <main className="container py-3">
                <Outlet />
            </main>
        </>
    );
}
