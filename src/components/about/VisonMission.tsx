
export default function VisionMission() {
    return (
        <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                        Our Direction
                    </p>

                    <h2 className="text-3xl font-bold text-charcoal sm:text-4xl">
                        Driven by Purpose.
                        <span className="text-primary"> Focused on Progress.</span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-gray-600">
                        Our vision and mission guide how we approach
                        engineering, manufacturing and customer relationships.
                    </p>
                </div>

                {/* Vision and Mission Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

                    {/* Vision */}
                    <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-orange-50">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="h-7 w-7 text-primary"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <circle cx="12" cy="12" r="5" />
                                <circle cx="12" cy="12" r="1.5" />
                            </svg>
                        </div>

                        <h3 className="text-2xl font-bold text-charcoal">
                            Our Vision
                        </h3>

                        <div className="mt-3 h-1 w-12 rounded-full bg-primary" />

                        <p className="mt-5 text-base leading-8 text-gray-600">
                            To become a trusted name in motor manufacturing
                            by delivering innovative and dependable motor
                            solutions for evolving industrial and
                            technological applications.
                        </p>
                    </div>

                    {/* Mission */}
                    <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-orange-50">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="h-7 w-7 text-primary"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12"
                                />
                                <circle cx="12" cy="12" r="5" />
                            </svg>
                        </div>

                        <h3 className="text-2xl font-bold text-charcoal">
                            Our Mission
                        </h3>

                        <div className="mt-3 h-1 w-12 rounded-full bg-primary" />

                        <p className="mt-5 text-base leading-8 text-gray-600">
                            To focus on engineering excellence, product
                            quality and customer requirements while
                            continuously improving our motor solutions
                            and manufacturing approach.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
