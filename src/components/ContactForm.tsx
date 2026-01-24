"use client";

import { useState, useTransition } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendEmail } from "@/app/actions";

export default function ContactForm() {
    const [isPending, startTransition] = useTransition();
    const [status, setStatus] = useState<{ success?: string; error?: string } | null>(null);

    async function handleSubmit(formData: FormData) {
        setStatus(null);
        startTransition(async () => {
            const result = await sendEmail(formData);
            setStatus(result);
            if (result.success) {
                // Reset form manually if needed
                (document.getElementById("contact-form") as HTMLFormElement)?.reset();
            }
        });
    }

    return (
        <form id="contact-form" action={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                    <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">
                        Full Name
                    </Label>
                    <Input
                        id="name"
                        name="name"
                        required
                        placeholder="Ishwar Katwe"
                        className="h-14 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all aero-glass"
                    />
                </div>
                <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">
                        Email Address
                    </Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="ishwar@example.com"
                        className="h-14 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all aero-glass"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <Label htmlFor="subject" className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">
                    Inquiry Subject
                </Label>
                <Input
                    id="subject"
                    name="subject"
                    required
                    placeholder="Strategy & AI Integration"
                    className="h-14 bg-white/5 border-white/10 rounded-xl focus:ring-primary/50 transition-all aero-glass"
                />
            </div>

            <div className="space-y-3">
                <Label htmlFor="message" className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1">
                    Detailed Message
                </Label>
                <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell me about your project or vision..."
                    className="min-h-[180px] bg-white/5 border-white/10 rounded-2xl focus:ring-primary/50 transition-all aero-glass resize-none"
                />
            </div>

            {status?.success && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3 animate-slide-in">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">{status.success}</p>
                </div>
            )}

            {status?.error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 animate-slide-in">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">{status.error}</p>
                </div>
            )}

            <Button
                type="submit"
                disabled={isPending}
                className="w-full h-16 text-lg font-bold transition-all aero-glass-hover bg-white text-black hover:bg-white/90 rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.1)] group"
            >
                {isPending ? (
                    <>
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        Synchronizing...
                    </>
                ) : (
                    <>
                        <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        Initialize Transmission
                    </>
                )}
            </Button>
        </form>
    );
}
