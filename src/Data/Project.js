import virgimg from "../assets/virg.png";
import Estateimg from "../assets/Estate.png";
import lizzyimg from "../assets/lizzy.jpg";
import amaimg from "../assets/ama.jpg";
import chowimg from "../assets/chow.jpg";
import savingsimg from "../assets/savings.jpg";

const projects = [
    {
        number: "01",
        title: "Virginia Foundation",
        category: "Charity Organization",
        description: "platform dedicated to supporting individuals in need and creating positive change within communities. Through various outreach initiatives, community support programs, and impactful projects, the foundation works to empower vulnerable people and improve lives.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: virgimg,
        liveLink: "https://virginiachamberscharityorganisation.vercel.app/",
        githubLink: "afamzy001",
    },
    {
        number: "02",
        title: "Lizzy-Fragrance",
        category: "shop for perfume lovers",
        description:
            "online shopping platform designed for perfume lovers to discover and shop their favorite fragrances with ease. Explore a wide range of perfume categories, discover the latest new arrivals, save your favorite products to a wishlist, and conveniently manage your shopping cart. Customers can also make enquiries and get assistance for a smooth and enjoyable shopping experience.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: lizzyimg,
        liveLink: "https://perfume-store-phi-ruby.vercel.app/",
        githubLink: "afamzy001",
    },
    {
        number: "03",
        title: "onlinechow",
        category: "online food sales ",
        description:
            "online food sales from diffrent types of Trusted vendors from food, cakes, drinks, and more.  and connect with experienced vendors. Browse our service packages, view featured products, and send enquiries to our team for expert assistance with your food needs.",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        image: chowimg,
        liveLink: "https://onlinechow.vercel.app/",
        githubLink: "afamzy001",
    },
    {
        number: "04",
        title: "Ama Bags & Shoes",
        category: "Shop for fashion lovers",
        description:
            "is a modern and professional e-commerce platform for discovering quality fashion products and reliable fashion services. Explore available products for sale, manage your shopping needs, find comfortable bags and shoes, and connect with experienced fashion designers. Browse our service packages, view featured products, and send enquiries to our team for expert assistance with your fashion needs.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: amaimg,
        // liveLink: "#",
        githubLink: "afamzy001",
    },
    {
        number: "05",
        title: "ManGroove Escrow ",
        category: "Real Estate Escrow Platform to buy,Least And Manage properties",
        description:
            "is a modern and professional Escrow platform for discovering quality properties and reliable real estate services. Explore available properties for sale or lease, manage your property needs, find comfortable BNB rentals, and connect with experienced surveyors. Browse our service packages, view featured projects, and send enquiries to our team for expert assistance with your real estate needs.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: Estateimg,
        liveLink: "https://real-estate-seven-rho-14.vercel.app/",
        githubLink: "afamzy001",
    },
    {
        number: "07",
        title: "Padi-Save",
        category: "Savings site for Everyone",
        description: "You can save daily with minimum of 200 Naira, and also join groups where you can contribute weekly, monthly, and save from january to December",
        technologies: ["React", "Tailwind", "Supabase"],
        image: savingsimg,
        liveLink: "042-daily-contribution.vercel.app",
        githubLink: "afamzy001",
    },

];
export default projects;