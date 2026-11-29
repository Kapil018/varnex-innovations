
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        // Extract and trim form values
        const fullName = String(formData.get("fullName") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const product = String(formData.get("product") || "").trim();
        const message = String(formData.get("message") || "").trim();

        // Validate whitespace-only values and minimum lengths
        if (fullName.length < 2) {
            setErrorMessage("Please enter a valid full name.");
            setIsSubmitted(false);
            return;
        }

        if (!email) {
            setErrorMessage("Please enter your email address.");
            setIsSubmitted(false);
            return;
        }

        // Allow international phone number formats
        const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

        if (!phonePattern.test(phone)) {
            setErrorMessage("Please enter a valid phone number.");
            setIsSubmitted(false);
            return;
        }

        if (!product) {
            setErrorMessage("Please select a product category.");
            setIsSubmitted(false);
            return;
        }

        if (message.length < 10) {
            setErrorMessage("Please enter a message with at least 10 characters.");
            setIsSubmitted(false);
            return;
        }

        // Frontend validation successful
        setErrorMessage("");
        setIsSubmitted(true);

        // Reset form fields
        form.reset();
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Send an Enquiry
            </p>

            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                Tell Us About Your Requirements
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
                Share a few details about your application.
                Our team can then understand your requirements.
            </p>

            <form onSubmit={handleSubmit} onInvalidCapture={() => setIsSubmitted(false)} className="mt-8 space-y-5">
                {/* Full Name and Company Name */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-charcoal">
                            Full Name *
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            minLength={2}
                            maxLength={100}
                            placeholder="Enter your full name"
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="companyName" className="mb-2 block text-sm font-medium text-charcoal">
                            Company Name
                        </label>
                        <input
                            id="companyName"
                            name="companyName"
                            type="text"
                            maxLength={150}
                            placeholder="Enter company name"
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-charcoal">
                            Email Address *
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            maxLength={254}
                            placeholder="you@example.com"
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-charcoal">
                            Phone Number *
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            maxLength={20}
                            placeholder="+91 98765 43210"
                            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                        />
                    </div>
                </div>

                {/* Product Interest */}
                <div>
                    <label htmlFor="product" className="mb-2 block text-sm font-medium text-charcoal">
                        Product of Interest *
                    </label>
                    <select
                        id="product"
                        name="product"
                        required
                        defaultValue=""
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-600 outline-none transition focus:border-primary"
                    >
                        <option value="" disabled>
                            Select a product category
                        </option>
                        <option value="FPV Motors">FPV Motors</option>
                        <option value="Fixed-Wing Motors">Fixed-Wing Motors</option>
                        <option value="Interceptor Motors">Interceptor Motors</option>
                        <option value="Other">Other / Not Sure</option>
                    </select>
                </div>

                {/* Application Requirements */}
                <div>
                    <label htmlFor="application" className="mb-2 block text-sm font-medium text-charcoal">
                        Application Requirements
                    </label>
                    <input
                        id="application"
                        name="application"
                        type="text"
                        maxLength={500}
                        placeholder="e.g. Drone, industrial equipment, etc."
                        className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                    />
                </div>

                {/* Message */}
                <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-charcoal">
                        Message *
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={2000}
                        rows={5}
                        placeholder="Tell us more about your motor requirements..."
                        className="w-full resize-y rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary"
                    />
                </div>

                {/* Error Message */}
                {errorMessage && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                        {errorMessage}
                    </p>
                )}

                {/* Success Message */}
                {isSubmitted && (
                    <p role="status" className="text-sm font-medium text-green-700">
                        Your enquiry passed frontend validation.
                        Backend submission is not configured yet.
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600 sm:w-auto"
                >
                    Submit Enquiry →
                </button>
            </form>
        </div>
    );
}
