import { TbArrowUpRight } from "react-icons/tb";
// import { FaGithub } from "react-icons/fa";
import virgimg from "../assets/virg.png";
import Estateimg from "../assets/Estate.png";
import lizzyimg from "../assets/lizzy.jpg";
import salesimg from "../assets/sales.jpg";
import amaimg from "../assets/ama.jpg";
import Sipimg from "../assets/Sip.png";

const projects = [
    {
        number: "01",
        title: "Virginia Foundation",
        category: "Charity Organization",
        description: "platform dedicated to supporting individuals in need and creating positive change within communities. Through various outreach initiatives, community support programs, and impactful projects, the foundation works to empower vulnerable people and improve lives.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: virgimg,
        liveLink: "https://virginiachamberscharityorganisation.vercel.app/",
        // githubLink: "https://github.com/afamzy001/Virginia-Chambers-Charity-Organisation.git",
    },
    {
        number: "02",
        title: "Lizzy-Fragrance",
        category: "shop for perfume lovers",
        description:
            "online shopping platform designed for perfume lovers to discover and shop their favorite fragrances with ease. Explore a wide range of perfume categories, discover the latest new arrivals, save your favorite products to a wishlist, and conveniently manage your shopping cart. Customers can also make enquiries and get assistance for a smooth and enjoyable shopping experience.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: lizzyimg,
        // liveLink: "https://lizzyfragrance.vercel.app/",
        // githubLink: "https://github.com/afamzy001/Clone-Lizzy-Fragrance.git",
    },
    {
        number: "03",
        title: "Sales Record",
        category: "Sales Record Management System",
        description:
            "is a Sales Record Management System designed to help businesses efficiently track and manage their sales data. With a user-friendly interface, it allows users to input, update, and analyze sales records, providing valuable insights for decision-making. Explore our programs, learn about our outreach efforts, and discover how you can support our mission to build stronger and more empowered communities.",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        image: salesimg,
        // amaimgliveLink: "#",
        // githubLink: "#",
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
        // githubLink: "#",
    },
    {
        number: "05",
        title: "ManGroove Escrow ",
        category: "Escrow Platform to buy,Least And Manage properties",
        description:
            "is a modern and professional Escrow platform for discovering quality properties and reliable real estate services. Explore available properties for sale or lease, manage your property needs, find comfortable BNB rentals, and connect with experienced surveyors. Browse our service packages, view featured projects, and send enquiries to our team for expert assistance with your real estate needs.",
        technologies: ["React", "Tailwind CSS", "JavaScript"],
        image: Estateimg,
        // liveLink: "#",
        // githubLink: "#",
    },
    {
        number: "06",
        title: "Kodi Mix & Drink",
        category: "Fresh Fruit Drink",
        description: " your destination for fresh, delicious, and naturally refreshing fruit juices made to order. We carefully blend quality fruits to create flavorful drinks that are perfect for any occasion. Browse our service packages, place your order, and enjoy freshly prepared juice delivered with care.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: Sipimg,
        // liveLink: "#",
        // githubLink: "#",
    },
    {
        number: "07",
        title: "Padi-Save",
        category: "Savings site for Everyone",
        description: "You can save daily with minimum of 200naira, and also join groups where you can contribute weekly, monthly, and save from january to December",
        technologies: ["React", "Tailwind", "Supabase"],
        image: Sipimg,
        // liveLink: "#",
        // githubLink: "#",
    },
    {
        number: "06",
        title: "042 Market HUB",
        category: "Market HUb",
        description: "Order food, drinks, Market Errand,Cakes,Fashion, Car services, in one place",
        technologies: ["Tailwind", "React", "wip"],
        image: Sipimg,
        // liveLink: "#",
        // githubLink: "#",
    },
];
export default projects;