
const reasons = [
    {
        number: "01",
        title: "Engineering Expertise",
        description:
            "Applying engineering knowledge and application-focused thinking to develop motor solutions for demanding requirements.",
        icon: "⚙",
    },
    {
        number: "02",
        title: "Quality Commitment",
        description:
            "Emphasizing product consistency, dependable performance and attention to detail throughout the manufacturing approach.",
        icon: "✓",
    },
    {
        number: "03",
        title: "Application-Focused Solutions",
        description:
            "Understanding customer requirements and focusing on motor solutions that align with specific application needs.",
        icon: "◎",
    },
    {
        number: "04",
        title: "Continuous Innovation",
        description:
            "Exploring improved designs, engineering approaches and manufacturing practices to meet evolving requirements.",
        icon: "↗",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                        Why Choose Us
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                        Engineering You Can Trust.
                        <span className="block text-primary">
                            Solutions That Deliver.
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-gray-600">
                        Our approach brings together engineering knowledge,
                        quality-focused thinking and an understanding of
                        customer applications to develop dependable motor
                        solutions.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {reasons.map((reason) => (
                        <div
                            key={reason.number}
                            className="group relative rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                        >
                            {/* Number */}
                            <span className="absolute right-6 top-5 text-3xl font-bold text-gray-100">
                                {reason.number}
                            </span>

                            {/* Icon */}
                            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-2xl text-primary">
                                {reason.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-charcoal">
                                {reason.title}
                            </h3>

                            <div className="mt-3 h-1 w-9 rounded-full bg-primary transition-all duration-300 group-hover:w-14" />

                            <p className="mt-4 text-sm leading-7 text-gray-600">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
