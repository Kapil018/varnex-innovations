
const focusAreas = [
    {
        number: "01",
        title: "Engineering Excellence",
        description:
            "Applying engineering knowledge and thoughtful design to develop motor solutions for demanding applications.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-7 w-7"
            >
                <circle cx="12" cy="12" r="3" />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.72.3l-.07.06h-3.4l-.07-.06a1.7 1.7 0 0 0-1.72-.3l-.08.02-1.7-2.94.06-.06A1.7 1.7 0 0 0 9.6 15l-.02-.08v-3.4l.02-.08a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.7-2.94.08.02a1.7 1.7 0 0 0 1.72-.3l.07-.06h3.4l.07.06a1.7 1.7 0 0 0 1.72.3l.08-.02 1.7 2.94-.06.06A1.7 1.7 0 0 0 19.4 12l.02.08v2.84"
                />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Quality & Reliability",
        description:
            "Emphasizing product consistency, dependable performance and attention to manufacturing quality.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-7 w-7"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.5 12 2.3 2.3 4.7-4.7"
                />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Customer-Centric Approach",
        description:
            "Understanding application requirements and working towards practical motor solutions that meet customer needs.",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-7 w-7"
            >
                <circle cx="9" cy="8" r="3" />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 20v-1a6 6 0 0 1 12 0v1H3Z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20h-3"
                />
            </svg>
        ),
    },
];

export default function WhatWeFocusOn() {
    return (
        <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                        Our Focus
                    </p>

                    <h2 className="text-3xl font-bold text-charcoal sm:text-4xl">
                        What Drives Us
                        <span className="text-primary"> Forward</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-gray-600">
                        The principles that shape our approach to motor
                        engineering, manufacturing and customer relationships.
                    </p>
                </div>

                {/* Focus Area Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {focusAreas.map((area) => (
                        <div
                            key={area.number}
                            className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-8"
                        >
                            {/* Icon and Number */}
                            <div className="mb-7 flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-orange-50 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                                    {area.icon}
                                </div>

                                <span className="text-3xl font-bold text-gray-100">
                                    {area.number}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-charcoal">
                                {area.title}
                            </h3>

                            <div className="mt-3 h-1 w-12 rounded-full bg-primary" />

                            <p className="mt-5 text-base leading-8 text-gray-600">
                                {area.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
