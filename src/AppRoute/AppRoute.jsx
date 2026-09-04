import { Route, Routes } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Home from "../components/Home";
import Contact from "../Pages/Contact";
import About from "../components/About";
import WhyMe from "../components/WhyMe";
import Projects from "../Pages/Project";



function AppRoute() {
    return (
        <Routes>

            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/whyme" element={<WhyMe />} />
                <Route path="/projects" element={<Projects />} />

            </Route>

        </Routes>
    );
}

export default AppRoute;