import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Cpu, Wrench } from "lucide-react";

export const metadata: Metadata = {
    title: "Skills | Ishwar Katwe",
    description: "My technical skills and expertise.",
};

const skillCategories = [
    {
        name: "Frontend",
        icon: <Code className="h-5 w-5 text-primary" />,
        skills: ["React.js", "Next.js", "AngularJS", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap", "D3.js", "Highcharts"]
    },
    {
        name: "Backend",
        icon: <Database className="h-5 w-5 text-primary" />,
        skills: ["Node.js", "Express", "MongoDB", "REST APIs", "GraphQL"]
    },
    {
        name: "AI & Innovation",
        icon: <Cpu className="h-5 w-5 text-primary" />,
        skills: ["Generative AI", "AI Integration", "Machine Learning"]
    },
    {
        name: "Tools & DevOps",
        icon: <Wrench className="h-5 w-5 text-primary" />,
        skills: ["Git", "Docker", "AWS", "CI/CD", "Vercel", "Jest"]
    }
];

export default function SkillsPage() {
    return (
        <div className="container-custom section-padding animate-fade-in">
            <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl mb-8 md:mb-12">
                Technical <span className="text-gradient">Skills</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {skillCategories.map((category) => (
                    <Card key={category.name} className="glass-panel hover-glow transition-all duration-300">
                        <CardHeader>
                            <CardTitle className="text-xl md:text-2xl font-heading flex items-center gap-3">
                                {category.icon}
                                {category.name}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <Badge
                                        key={skill}
                                        variant="secondary"
                                        className="text-xs md:text-sm"
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
