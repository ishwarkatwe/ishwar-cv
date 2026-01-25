import ProjectCard from "@/components/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects | Ishwar Katwe",
    description: "Check out my latest web development projects.",
};

const projects = [
    {
        title: "Savji Kitchen",
        description: "A food delivery platform with features like order management, payment integration, and customer support.",
        link: "https://www.savjikitchen.com/",
        tags: ["React", "Next.js", "MongoDB", "AI"],
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "The Aimer",
        description: "The Aimer is a platform that helps you find the perfect tech.",
        link: "http://theaimer.in/",
        tags: ["React", "Next.js", "MongoDB", "AI"],
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    },
];

export default function PortfolioPage() {
    return (
        <div className="container-custom section-padding animate-fade-in">
            <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl mb-8 md:mb-12">
                Selected <span className="text-gradient">Work</span>
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>
        </div>
    );
}
