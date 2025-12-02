"use client";
import React, { useState } from "react";
export function ContactForm() {
    const [status, setStatus] = useState<null | "idle" | "sending" | "sent" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});


    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrors({});


        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = (formData.get("name") || "").toString().trim();
        const email = (formData.get("email") || "").toString().trim();
        const message = (formData.get("message") || "").toString().trim();
        const consent = formData.get("consent") === "on";


        const newErrors: Record<string, string> = {};
        if (name.length < 2) newErrors.name = "Please enter your name (2+ characters).";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Please provide a valid email.";
        if (message.length < 10) newErrors.message = "Please enter a message (10+ characters).";
        if (!consent) newErrors.consent = "Please agree to be contacted.";


        if (Object.keys(newErrors).length) {
            setErrors(newErrors);
            return;
        }


        setStatus("sending");
        try {
            // Example: POST to /api/contact (implement server handler as needed)
            // const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify({ name, email, message }) });
            // if (!res.ok) throw new Error('Network error');


            // demo: simulate success
            await new Promise((r) => setTimeout(r, 700));
            setStatus("sent");
            form.reset();
        } catch (err) {
            setStatus("error");
        }
    }

    return (
        <section className="bg-white text-gray-800 py-16" id="contact">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h2 className="text-2xl sm:text-3xl font-semibold">Get in touch</h2>
                    <p className="mt-2 text-gray-600">Have a project or question? Send us a message and we&apos;ll reply within 24 hours.</p>
                </div>


                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-gray-100 rounded-lg p-6" noValidate>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Full name
                        </label>
                        <input id="name" name="name" required minLength={2} className={`mt-1 block w-full rounded-md border ${errors.name ? "border-red-500" : "border-gray-200"} shadow-sm focus:border-gray-300 focus:ring focus:ring-gray-100 p-2`} placeholder="Jane Doe" />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>


                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email address
                        </label>
                        <input id="email" name="email" type="email" required className={`mt-1 block w-full rounded-md border ${errors.email ? "border-red-500" : "border-gray-200"} shadow-sm focus:border-gray-300 focus:ring focus:ring-gray-100 p-2`} placeholder="you@example.com" />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>


                    <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                            Company (optional)
                        </label>
                        <input id="company" name="company" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:border-gray-300 focus:ring focus:ring-gray-100 p-2" placeholder="Company name" />
                    </div>


                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                            Subject
                        </label>
                        <select id="subject" name="subject" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2">
                            <option>General inquiry</option>
                            <option>Project request</option>
                            <option>Partnership</option>
                            <option>Other</option>
                        </select>
                    </div>


                    <div className="md:col-span-2">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                            Message
                        </label>
                        <textarea id="message" name="message" required minLength={10} rows={5} className={`mt-1 block w-full rounded-md border ${errors.message ? "border-red-500" : "border-gray-200"} shadow-sm focus:border-gray-300 focus:ring focus:ring-gray-100 p-2`} placeholder="Tell us about your project or question..."></textarea>
                        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                    </div>


                    <div className="md:col-span-2 flex items-center justify-between">
                        <label className="flex items-center text-sm text-gray-600">
                            <input id="consent" name="consent" type="checkbox" className={`h-4 w-4 text-gray-600 border-gray-300 rounded ${errors.consent ? "border-red-500" : ""}`} />
                            <span className="ml-2">I agree to be contacted about my inquiry.</span>
                        </label>


                        <button type="submit" className="ml-4 inline-flex items-center px-5 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition">
                            {status === "sending" ? "Sending..." : "Send message"}
                        </button>
                    </div>


                    {status === "sent" && <div className="md:col-span-2 text-sm text-green-600">Thanks — your message was sent (demo).</div>}
                    {status === "error" && <div className="md:col-span-2 text-sm text-red-600">Something went wrong. Please try again.</div>}
                </form>
            </div>
        </section>
    );
}