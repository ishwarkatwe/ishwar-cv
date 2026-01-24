import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageSquare, Zap, Globe, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: "Contact | Ishwar Katwe",
    description: "Initialize transmission with Ishwar Katwe for high-impact collaborations and architectural consulting.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen relative overflow-hidden mesh-gradient">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-primary/10 blur-[100px] bg-float-1 rounded-full" />
                <div className="absolute bottom-[10%] left-[-5%] w-[30%] h-[30%] bg-secondary/10 blur-[120px] bg-float-2 rounded-full" />
            </div>

            <div className="container-custom section-padding relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-16 md:mb-24 space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full aero-glass shiny-border text-primary text-sm font-bold uppercase tracking-widest mb-4">
                            <Zap className="h-4 w-4 fill-primary" />
                            Direct Channel Open
                        </div>
                        <h1 className="heading-shiny leading-tight">
                            Initialize <span className="text-iridescent">Transmission</span>
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium">
                            Ready to evolve your digital architecture? Let&apos;s build the future of intelligent systems together.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
                        {/* Contact Information */}
                        <div className="lg:col-span-5 space-y-8">
                            <Card className="aero-glass shiny-border border-white/5 overflow-hidden group">
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                                <CardHeader className="pb-8">
                                    <CardTitle className="text-2xl font-heading text-white flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <MessageSquare className="h-5 w-5" />
                                        </div>
                                        Secure Channels
                                    </CardTitle>
                                    <CardDescription className="text-muted-foreground font-medium text-base">
                                        Connect via encrypted endpoints for professional inquiries.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-8">
                                    <div className="flex items-start gap-5 group/item">
                                        <div className="bg-white/5 p-4 rounded-xl aero-glass shiny-border group-hover/item:text-primary transition-colors">
                                            <Mail className="h-6 w-6" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Digital Mail</p>
                                            <a href="mailto:ishwar.katwe0816@gmail.com" className="text-white hover:text-iridescent transition-all font-bold text-lg block">
                                                ishwar.katwe0816@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5 group/item">
                                        <div className="bg-white/5 p-4 rounded-xl aero-glass shiny-border group-hover/item:text-secondary transition-colors">
                                            <Phone className="h-6 w-6" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Voice Frequency</p>
                                            <p className="text-white font-bold text-lg">+91 9632463245</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-5 group/item">
                                        <div className="bg-white/5 p-4 rounded-xl aero-glass shiny-border group-hover/item:text-purple-400 transition-colors">
                                            <MapPin className="h-6 w-6" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Global Presence</p>
                                            <p className="text-white font-bold text-lg">Bengaluru, KA, India</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="aero-glass shiny-border p-6 rounded-2xl space-y-3">
                                    <Globe className="h-5 w-5 text-primary" />
                                    <h3 className="font-bold text-white text-sm">Remote First</h3>
                                    <p className="text-xs text-muted-foreground font-medium">Available for global timezones.</p>
                                </div>
                                <div className="aero-glass shiny-border p-6 rounded-2xl space-y-3">
                                    <Shield className="h-5 w-5 text-secondary" />
                                    <h3 className="font-bold text-white text-sm">Confidential</h3>
                                    <p className="text-xs text-muted-foreground font-medium">Privacy-first communication.</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-7">
                            <Card className="aero-glass shiny-border border-white/5 h-full relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
                                <CardHeader className="pb-10">
                                    <CardTitle className="text-2xl font-heading text-white">Broadcast Message</CardTitle>
                                    <CardDescription className="text-muted-foreground font-medium text-base">
                                        Submissions prioritized by architectural complexity.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ContactForm />
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

