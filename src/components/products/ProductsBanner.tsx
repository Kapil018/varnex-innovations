import Image from "next/image";
import Link from "next/link";

export default function ProductBanner() {
    return (
        <section className="relative flex min-h-[240px] items-center overflow-hidden bg-charcoal sm:min-h-[280px] lg:min-h-[320px]">

            {/* Background Image */}
            <Image
                src="/images/banners/products-banner.png"
                alt="VarnexInnovations high-performance industrial motor"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Banner Content */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
                <h1 className="text-4xl font-bold italic tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Our <span className="text-primary">Products</span>
                </h1>

                <p className="mt-3 text-base font-medium text-white sm:text-lg lg:text-xl">
                    High-Performance Motors for Demanding Applications
                </p>

                {/* Breadcrumb */}
                <div className="mt-6 flex items-center gap-3 text-sm">
                    <Link
                        href="/"
                        className="text-white transition-colors hover:text-primary"
                    >
                        Home
                    </Link>

                    <span className="text-gray-400">›</span>

                    <span className="font-medium text-primary">
                        Products
                    </span>
                </div>
            </div>
        </section>
    );
}