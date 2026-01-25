import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
    title: "Learning Resources | Ishwar Katwe",
    description: "Curated list of learning resources for developers.",
};

const resources = [
    {
        title: "Next.js Documentation",
        description: "The official guide to building Fullstack React applications with Next.js.",
        link: "https://nextjs.org/docs",
        category: "Documentation"
    },
    {
        title: "React.dev",
        description: "The library for web and native user interfaces. Start here for learning React concepts.",
        link: "https://react.dev",
        category: "Documentation"
    },
    {
        title: "CSS-Tricks",
        description: "A website about all things web design and development.",
        link: "https://css-tricks.com",
        category: "Blog"
    },
    {
        title: "Web.dev",
        description: "Google's resource for modern web development best practices.",
        link: "https://web.dev",
        category: "Best Practices"
    }
];

export default function ResourcesPage() {
    return (
        <div className="container-custom section-padding animate-fade-in">
            <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl mb-8 md:mb-12">
                Learning <span className="text-gradient">Resources</span> & Tools
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {resources.map((resource, index) => (
                    <Link key={index} href={resource.link} target="_blank" rel="noopener noreferrer">
                        <Card className="glass-panel hover-glow transition-all duration-300 hover:-translate-y-1 h-full">
                            <CardHeader>
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1">
                                        <Badge variant="outline" className="mb-2 text-xs">
                                            {resource.category}
                                        </Badge>
                                        <CardTitle className="text-lg md:text-xl flex items-center gap-2">
                                            {resource.title}
                                            <ExternalLink className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                        </CardTitle>
                                    </div>
                                </div>
                                <CardDescription className="text-sm md:text-base">
                                    {resource.description}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
