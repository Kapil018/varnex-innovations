
import Link from "next/link";

export default function AboutCTA() {
    return (
        <section className="bg-charcoal px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-5xl text-center">

                {/* Section Heading */}
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                    Let's Work Together
                </p>

                <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                    Have a Motor Engineering
                    <span className="block text-primary">
                        Requirement?
                    </span>
                </h2>

                {/* Description */}
                <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
                    Let's explore motor solutions aligned with your
                    application, performance expectations and
                    engineering requirements. Our team is ready
                    to understand your needs.
                </p>

                {/* CTA Button */}
                <div className="mt-8">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg"
                    >
                        Get in Touch
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

            </div>
        </section>
    );
}
