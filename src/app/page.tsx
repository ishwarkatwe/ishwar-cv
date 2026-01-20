import Link from "next/link";
import { ArrowRight, Code, Youtube, Cpu } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { getLatestVideos } from "@/lib/youtube";
import VideoGrid from "@/components/VideoGrid";
import { Button } from "@/components/ui/button";

const featuredProjects = [
  {
    title: "Savji Kitchen",
    description: "A food delivery platform with features like order management, payment integration, and customer support.",
    link: "https://www.savjikitchen.com/",
    tags: ["React", "Next.js", "MongoDB", "AI"],
  },
  {
    title: "The Aimer",
    description: "The Aimer is a platform that helps you find the perfect tech.",
    link: "http://theaimer.in/",
    tags: ["React", "Next.js", "MongoDB", "AI"],
  },
];

export default async function Home() {
  const videos = await getLatestVideos();
  const featuredVideos = videos.slice(0, 3);

  return (
    <main className="flex min-h-screen flex-col items-center relative overflow-hidden">
      {/* Background Blobs */}
      <div className="bg-blob w-[500px] h-[500px] bg-primary top-[-100px] left-[-100px]" />
      <div className="bg-blob w-[400px] h-[400px] bg-secondary bottom-[10%] right-[-100px]" />

      {/* Hero Section */}
      <section className="w-full flex flex-col items-center justify-center px-4 py-24 md:py-40 relative">
        <div className="container-custom text-center space-y-8 animate-fade-in relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Available for Strategic Consulting
          </div>
          <h1 className="heading-xl leading-[1.1]">
            Architecting <span className="text-gradient">Digital Success</span> <br /> through Innovation.
          </h1>

          <p className="subheading-lg max-w-3xl mx-auto leading-relaxed">
            I&apos;m <span className="text-white font-bold">Ishwar Katwe</span>, a Principal Software Engineer
            driving impact through Modern Architectures, AI Integration, and Scale.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-8">
            <Button asChild size="lg" className="rounded-full px-10 h-14 text-base font-semibold transition-transform hover:scale-105 shadow-[0_0_20px_rgba(100,0,255,0.3)]">
              <Link href="/portfolio">
                Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-10 h-14 text-base font-semibold transition-all hover:bg-white/5 border-white/10">
              <Link href="/about">
                The Journey
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="w-full section-padding relative z-10">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold font-heading md:text-5xl">Core <span className="text-gradient">Expertise</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Combining deep technical knowledge with strategic leadership.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Enterprise Architecture", desc: "Building resilient, scalable systems that power global businesses.", icon: <Code className="h-8 w-8" /> },
              { title: "AI & Modern Web", desc: "Pioneering the next wave of web experiences with Agentic AI and React.", icon: <Cpu className="h-8 w-8" /> },
              { title: "Strategic Leadership", desc: "Leading high-performance teams to deliver excellence in fast-paced environments.", icon: <ArrowRight className="h-8 w-8" /> }
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="w-full section-padding border-t border-border/40">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-heading md:text-3xl lg:text-4xl flex items-center gap-2">
                <Code className="h-6 w-6 text-primary" />
                Featured <span className="text-gradient">Projects</span>
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Slelected work that demonstrates my expertise in building scalable web applications.
              </p>
            </div>
            <Link href="/portfolio" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Videos Section */}
      <section className="w-full section-padding border-t border-border/40 bg-muted/30">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-heading md:text-3xl lg:text-4xl flex items-center gap-3">
                <Youtube className="h-7 w-7 text-red-500" />
                Latest <span className="text-gradient">Videos</span>
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Sharing my knowledge and insights on web development and AI through video content.
              </p>
            </div>
            <Link href="/youtube" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              Watch More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <VideoGrid videos={featuredVideos} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full section-padding border-t border-border/40">
        <div className="container-custom">
          <div className="glass-panel rounded-3xl p-8 md:p-16 text-center space-y-6">
            <h2 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl">
              Let&apos;s build something <span className="text-gradient">amazing</span> together
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you have a question or want to discuss a potential project, I&apos;m always open to new opportunities.
            </p>
            <div className="pt-4">
              <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg">
                <Link href="/contact">
                  Get In Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
