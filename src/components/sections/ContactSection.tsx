"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Mail, CheckCircle } from "lucide-react";
import { FaDownload } from "react-icons/fa";
import Link from "next/link";
import { z } from "zod";

import SocialHandle from "@/components/SocialHandle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { profile, resumeDriveLink } from "@/data/data";

const contactSchema = z.object({
	name: z.string().min(1, "Name is required").max(50, "Name must be less than 50 characters"),
	email: z.string().email("Invalid email address").max(30, "Email must be less than 30 characters"),
	message: z.string().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

const ContactSection = () => {
	const [formState, setFormState] = useState({ name: "", email: "", message: "" });
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState<{ [key: string]: string }>({});
	const { toast } = useToast();

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormState((prev) => ({ ...prev, [name]: value }));
		setErrors((prev) => ({ ...prev, [name]: "" }));
	};

	const validateForm = () => {
		const result = contactSchema.safeParse(formState);
		if (!result.success) {
			const newErrors: { [key: string]: string } = {};
			result.error.errors.forEach((issue) => { newErrors[issue.path[0]] = issue.message; });
			setErrors(newErrors);
			return false;
		}
		return true;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!validateForm()) return;

		setIsSubmitting(true);
		try {
			const response = await fetch("/api/sendMessage", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formState),
			});

			if (response.ok) {
				setIsSubmitted(true);
				setTimeout(() => {
					setFormState({ name: "", email: "", message: "" });
					setIsSubmitted(false);
				}, 5000);
			} else {
				throw new Error("Failed to send email");
			}
		} catch (error) {
			console.error("Error sending email:", error);
			toast({
				title: "Error",
				description: "Failed to send message. Please try again later.",
				variant: "destructive",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
        <section
            id="contact"
            className="py-24 relative min-h-[90vh] scroll-mt-10 bg-secondary/30"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 block">
                        Reach Out
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold font-sans">
                        Let&apos;s Connect
                    </h2>
                    <motion.div 
                        initial={{ scaleX: 0 }} 
                        whileInView={{ scaleX: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 0.5, delay: 0.2 }} 
                        className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full origin-center"
                    />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch">
                    {/* Left Column: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2 flex flex-col justify-between space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold font-sans mb-4">
                                Get in Touch
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                I&apos;m always open to discussing new
                                opportunities, creative ideas, or opportunities
                                to be part of your visions. Feel free to reach
                                out using the form, or via direct email.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="group flex items-center gap-5 p-5 rounded-2xl bg-white dark:bg-white/5 shadow-sm dark:shadow-none border border-black/5 dark:border-white/5 hover:border-accent/40 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider mb-1">
                                        Email
                                    </p>
                                    <a
                                        href={`mailto:${profile.email}`}
                                        className="text-foreground hover:text-accent font-medium transition-colors"
                                    >
                                        {profile.email}
                                    </a>
                                </div>
                            </div>
                            <div className="group flex items-center gap-5 p-5 rounded-2xl bg-white dark:bg-white/5 shadow-sm dark:shadow-none border border-black/5 dark:border-white/5 hover:border-accent/40 hover:shadow-md transition-all">
                                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider mb-1">
                                        Location
                                    </p>
                                    <p className="text-foreground font-medium">
                                        {profile.location}
                                    </p>
                                    <p className="mt-2 text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider">Phone</p>
                                    <p className="text-foreground font-medium">
                                        {profile.phone}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-lg font-bold font-sans mb-4">
                                Social Profiles
                            </h4>
                            <SocialHandle />
                        </div>

                        <div>
                            <Link
                                href={resumeDriveLink}
                                passHref
                                legacyBehavior
                            >
                                <a target="_blank" rel="noopener noreferrer">
                                    <Button
                                        className="w-full bg-accent hover:bg-accent-hover text-white rounded-full font-bold shadow-lg shadow-accent/20 transition-all hover:shadow-accent/40 group h-12"
                                    >
                                        <FaDownload className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
                                        Download Resume
                                    </Button>
                                </a>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:col-span-3 glass p-6 md:p-10 rounded-3xl border border-black/5 dark:border-white/10 shadow-sm relative overflow-hidden"
                    >
                        {/* Decorative blob inside form card */}
                        <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>

                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <motion.form
                                    key="form"
                                    onSubmit={handleSubmit}
                                    className="space-y-6 relative z-10"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <div className="space-y-2">
                                        <label
                                            htmlFor="name"
                                            className="text-sm font-semibold font-sans text-foreground/80"
                                        >
                                            Your Name
                                        </label>
                                        <Input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="John Doe"
                                            value={formState.name}
                                            onChange={handleInputChange}
                                            required
                                            className={`dark:bg-white/5 border border-black/10 dark:border-white/10 focus-visible:ring-1 focus-visible:ring-accent focus-visible:border-accent focus-visible:ring-offset-0 ${errors.name ? "border-red-500" : ""}`}
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-xs mt-1 font-mono">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label
                                            htmlFor="email"
                                            className="text-sm font-semibold font-sans text-foreground/80"
                                        >
                                            Your Email
                                        </label>
                                        <Input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="john@example.com"
                                            value={formState.email}
                                            onChange={handleInputChange}
                                            required
                                            className={`dark:bg-white/5 border border-black/10 dark:border-white/10 focus-visible:ring-1 focus-visible:ring-accent focus-visible:border-accent focus-visible:ring-offset-0 ${errors.email ? "border-red-500" : ""}`}
                                        />
                                        {errors.email && (
                                            <p className="text-red-500 text-xs mt-1 font-mono">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label
                                            htmlFor="message"
                                            className="text-sm font-semibold font-sans text-foreground/80"
                                        >
                                            Your Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            placeholder="Hello Lavanya, I'd like to talk about..."
                                            value={formState.message}
                                            onChange={handleInputChange}
                                            required
                                            className={`dark:bg-white/5 border border-black/10 dark:border-white/10 focus-visible:ring-1 focus-visible:ring-accent focus-visible:border-accent focus-visible:ring-offset-0 min-h-[160px] resize-y ${errors.message ? "border-red-500" : ""}`}
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-xs mt-1 font-mono">
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full sm:w-auto px-8 bg-accent hover:bg-accent-hover text-white rounded-full font-bold shadow-lg shadow-accent/20 transition-all hover:shadow-accent/40"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <span className="flex items-center gap-2">
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Sending...
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                Send Message{" "}
                                                <Send className="h-4 w-4" />
                                            </span>
                                        )}
                                    </Button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center text-center h-full min-h-[350px]"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 200,
                                            delay: 0.1,
                                        }}
                                        className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6"
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 className="text-3xl font-bold font-sans mb-3">
                                        Message Sent!
                                    </h3>
                                    <p className="text-muted-foreground text-lg mb-8 max-w-sm">
                                        Thank you for reaching out. I&apos;ll get
                                        back to you as soon as possible.
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={() => setIsSubmitted(false)}
                                        className="rounded-full"
                                    >
                                        Send Another Message
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
