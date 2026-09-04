import Hero from "../components/Hero";
import About from "../components/About";
import WhyMe from "../components/WhyMe";
import Projects from "../Pages/Project";
import Contact from "../Pages/Contact";

function Home() {
    return (
        <>
            <Hero />
            <About />
            <WhyMe />
            <Projects />
            <Contact />
        </>
    );
}

export default Home;