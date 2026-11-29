
import {
    Mail,
    Phone,
    MapPin,
    Clock,
} from "lucide-react";

const contactDetails = [
    {
        icon: Mail,
        title: "Email Us",
        value: "info@varnexinnovations.com",
        description: "Send us your motor requirements",
    },
    {
        icon: Phone,
        title: "Call Us",
        value: "+91 98765 43210",
        description: "Speak with our team",
    },
    {
        icon: MapPin,
        title: "Our Location",
        value: "India",
        description: "Serving customers across markets",
    },
    {
        icon: Clock,
        title: "Business Hours",
        value: "Monday – Saturday",
        description: "9:00 AM – 6:00 PM",
    },
];

export default function ContactInformation() {
    return (
        <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Contact Information
            </p>

            <h2 className="text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                Let's Discuss Your
                <span className="block text-primary">
                    Motor Requirements.
                </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
                Have a question or looking for a motor solution
                for your application? Get in touch with our team.
                We would be happy to understand your requirements
                and explore how we can help.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {contactDetails.map((detail) => {
                    const Icon = detail.icon;

                    return (
                        <div
                            key={detail.title}
                            className="flex items-start gap-4"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-primary">
                                <Icon size={22} />
                            </div>

                            <div>
                                <h3 className="font-semibold text-charcoal">
                                    {detail.title}
                                </h3>

                                <p className="mt-1 text-sm font-medium text-gray-700">
                                    {detail.value}
                                </p>

                                <p className="mt-1 text-sm text-gray-500">
                                    {detail.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
