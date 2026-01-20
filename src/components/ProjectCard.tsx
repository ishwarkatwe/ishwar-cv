import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
    title: string;
    description: string;
    link: string;
    tags: string[];
    image?: string;
}

export default function ProjectCard({ title, description, link, tags, image }: ProjectCardProps) {
    return (
        <Card className="group glass-panel hover-glow transition-all duration-300 hover:-translate-y-1 border-border/50 overflow-hidden flex flex-col">
            {image && (
                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            )}
            <CardHeader>
                <CardTitle className="text-xl md:text-2xl font-heading">
                    {title}
                </CardTitle>
                <CardDescription className="text-sm md:text-base line-clamp-2">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors border-primary/20"
                >
                    <Link href={link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
