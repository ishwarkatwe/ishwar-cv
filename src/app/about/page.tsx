import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export const metadata: Metadata = {
    title: "About | Ishwar Katwe",
    description: "Learn more about Ishwar Katwe - Principal Software Engineer with 10+ years of experience in building scalable web applications.",
};

const experiences = [
    {
        company: "OneTrust",
        role: "Principal Software Engineer",
        period: "May 2025 - Present",
        description: "Leading enterprise-scale projects in GRC (Governance, Risk, and Compliance) space with Angular and modern front-end technologies.",
    },
    {
        company: "OneTrust",
        role: "Senior Software Engineer",
        period: "Sep 2021 - May 2025",
        description: "Built scalable web applications with Angular, focusing on compliance and governance solutions.",
    },
    {
        company: "Tech Mahindra",
        role: "Senior Software Engineer",
        period: "Mar 2019 - Sep 2021",
        description: "Client: BT. Developed enterprise applications using Angular 6, TypeScript, and Highcharts.",
    },
    {
        company: "Molecular Connections",
        role: "Senior Frontend Developer",
        period: "Mar 2017 - Mar 2019",
        description: "Client: IET. Built interactive data visualizations using Angular 4+, TypeScript, D3.js, and Bootstrap.",
    },
    {
        company: "Atlantic Data Bureau Services Pvt. Ltd",
        role: "Software Engineer",
        period: "May 2015 - Feb 2017",
        description: "Developed complex application logic and delivered high-quality solutions on time.",
    },
    {
        company: "Chromosis Technologies Pvt. Ltd.",
        role: "PHP Full Stack Developer",
        period: "Mar 2014 - Apr 2015",
        description: "Worked on UI/UX design, project modules, and full-stack development.",
    },
];

const education = [
    {
        degree: "Bachelor of Engineering (B.E.)",
        field: "Computer Science",
        institution: "SKSVMACET",
        period: "2010 - 2013",
        grade: "First Class",
    },
    {
        degree: "Diploma",
        field: "Computer Science",
        institution: "Government Polytechnic",
        period: "2006 - 2009",
        project: "ITOutsourcing using ASP.Net and Oracle 9i",
    },
];

const awards = [
    {
        title: "Pat on Back Award 2021",
        issuer: "Tech Mahindra Pvt Ltd",
        description: "Recognition for outstanding work and contributions.",
    },
    {
        title: "2nd Prize in State Level Technical Quiz",
        issuer: "KLEIT, HUBLI",
        date: "Mar 2013",
    },
];

export default function AboutPage() {
    return (
        <div className="container-custom section-padding animate-fade-in">
            <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl mb-8 md:mb-12">
                About <span className="text-gradient">Me</span>
            </h1>

            {/* Introduction */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
                <Card className="glass-panel lg:col-span-2">
                    <CardContent className="pt-6">
                        <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
                            A <strong>Principal Software Engineer</strong> with over <strong>10 years of experience</strong> in building scalable,
                            high-performance web applications. I specialize in <strong>Angular</strong>, <strong>React</strong>, and <strong>Node.js</strong> with
                            a background in leading enterprise-scale projects in the GRC (Governance, Risk, and Compliance) and compliance space.
                        </p>
                        <p className="text-sm md:text-base lg:text-lg leading-relaxed text-muted-foreground">
                            Currently working at <strong>OneTrust</strong>, I&apos;m passionate about leveraging cutting-edge technologies
                            including <strong>Generative AI</strong> to create innovative solutions that make a difference.
                        </p>
                    </CardContent>
                </Card>
                <div className="glass-panel rounded-2xl p-6 flex flex-col justify-center items-center text-center space-y-4">
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold">
                        IK
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Ishwar Katwe</h3>
                        <p className="text-sm text-muted-foreground">Principal Software Engineer</p>
                    </div>
                    <div className="flex gap-2">
                        <Badge variant="outline">Bengaluru</Badge>
                        <Badge variant="outline">10+ Years Exp</Badge>
                    </div>
                </div>
            </div>

            {/* Work Experience */}
            <section className="mb-12 md:mb-16">
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                    <Briefcase className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                    <h2 className="text-2xl font-bold font-heading md:text-3xl lg:text-4xl">
                        Work <span className="text-gradient">Experience</span>
                    </h2>
                </div>
                <div className="space-y-4 md:space-y-6">
                    {experiences.map((exp, index) => (
                        <Card key={index} className="glass-panel hover-glow transition-all duration-300 hover:translate-x-2">
                            <CardHeader>
                                <CardTitle className="text-lg md:text-xl lg:text-2xl">{exp.role}</CardTitle>
                                <CardDescription className="text-sm md:text-base">
                                    <span className="text-gradient font-semibold">{exp.company}</span>
                                    <span className="mx-2">•</span>
                                    <span className="italic">{exp.period}</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                    {exp.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Education */}
            <section className="mb-12 md:mb-16">
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                    <GraduationCap className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                    <h2 className="text-2xl font-bold font-heading md:text-3xl lg:text-4xl">
                        <span className="text-gradient">Education</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {education.map((edu, index) => (
                        <Card key={index} className="glass-panel hover-glow transition-all duration-300 hover:-translate-y-1">
                            <CardHeader>
                                <CardTitle className="text-lg md:text-xl">{edu.degree}</CardTitle>
                                <CardDescription className="text-sm md:text-base">
                                    {edu.field}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-sm md:text-base text-gradient font-semibold">{edu.institution}</p>
                                <p className="text-xs md:text-sm text-muted-foreground italic">{edu.period}</p>
                                {edu.grade && (
                                    <Badge variant="secondary" className="text-xs">
                                        Grade: {edu.grade}
                                    </Badge>
                                )}
                                {edu.project && (
                                    <p className="text-xs md:text-sm text-muted-foreground mt-2">
                                        Project: {edu.project}
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Awards */}
            <section>
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                    <Award className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                    <h2 className="text-2xl font-bold font-heading md:text-3xl lg:text-4xl">
                        Awards & <span className="text-gradient">Recognition</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {awards.map((award, index) => (
                        <Card key={index} className="glass-panel hover-glow transition-all duration-300 hover:scale-105">
                            <CardHeader>
                                <CardTitle className="text-base md:text-lg">{award.title}</CardTitle>
                                <CardDescription className="text-sm md:text-base text-gradient font-semibold">
                                    {award.issuer}
                                </CardDescription>
                            </CardHeader>
                            {(award.description || award.date) && (
                                <CardContent>
                                    {award.description && (
                                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                                            {award.description}
                                        </p>
                                    )}
                                    {award.date && (
                                        <p className="text-xs text-muted-foreground italic mt-2">
                                            {award.date}
                                        </p>
                                    )}
                                </CardContent>
                            )}
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
