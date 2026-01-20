import type { Metadata } from "next";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
    title: "Contact | Ishwar Katwe",
    description: "Get in touch with Ishwar Katwe for collaborations, inquiries, or just to say hi.",
};

export default function ContactPage() {
    return (
        <div className="container-custom section-padding animate-fade-in">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12 md:mb-16 space-y-4">
                    <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl">
                        Get In <span className="text-gradient">Touch</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have a project in mind or just want to chat? I&apos;m always open to discussing new opportunities and ideas.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
                    {/* Contact Information */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="glass-panel">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center gap-2">
                                    <MessageSquare className="h-5 w-5 text-primary" />
                                    Contact Details
                                </CardTitle>
                                <CardDescription>
                                    Feel free to reach out through any of these channels.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg">
                                        <Mail className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Email</p>
                                        <a href="mailto:ishwar.katwe0816@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm md:text-base">
                                            ishwar.katwe0816@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg">
                                        <Phone className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Phone</p>
                                        <p className="text-muted-foreground text-sm md:text-base">+91 9632463245</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Location</p>
                                        <p className="text-muted-foreground text-sm md:text-base">Bengaluru, Karnataka, India</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                            <h3 className="font-bold mb-2">Office Hours</h3>
                            <p className="text-sm text-muted-foreground">
                                Monday - Friday: 9am - 6pm (IST)<br />
                                Weekend: Available for urgent matters
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        <Card className="glass-panel h-full">
                            <CardHeader>
                                <CardTitle className="text-xl">Send a Message</CardTitle>
                                <CardDescription>
                                    Fill out the form below and I&apos;ll get back to you as soon as possible.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-4 md:space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Name</Label>
                                            <Input id="name" placeholder="John Doe" className="bg-background/50" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input id="email" type="email" placeholder="john@example.com" className="bg-background/50" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Input id="subject" placeholder="Project Inquiry" className="bg-background/50" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            id="message"
                                            placeholder="Write your message here..."
                                            className="min-h-[150px] bg-background/50"
                                        />
                                    </div>

                                    <Button className="w-full h-12 text-base font-medium transition-all hover:scale-[1.02]" size="lg">
                                        <Send className="mr-2 h-4 w-4" />
                                        Send Message
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
