import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
    return (
        <div className="min-h-screen bg-[#faf9f6] text-[#172033]">
            <Navbar />

            <Outlet />

            <Footer />
        </div>
    );
}

export default MainLayout;