import Link from "next/link";
import { Github, Linkedin, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/ishwarkatwe",
        icon: Github,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/ishwar-katwe-269aaa56/",
        icon: Linkedin,
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@TheAimerin",
        icon: Youtube,
    },
];

export default function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container-custom py-8 md:py-12">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    {/* Copyright */}
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        © {new Date().getFullYear()} Ishwar Katwe, Principal Software Engineer
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        "flex items-center gap-2 text-sm font-medium text-muted-foreground",
                                        "transition-colors hover:text-primary",
                                        "group"
                                    )}
                                >
                                    <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                                    <span className="hidden sm:inline">{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
}
