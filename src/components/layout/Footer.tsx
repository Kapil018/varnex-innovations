
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#171A1C] text-white">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:py-14">

                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">

                    {/* Column 1: Company Information */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2">
                            <svg
                                width="38"
                                height="38"
                                viewBox="0 0 40 40"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M3 7 L20 34 L37 7"
                                    stroke="#F47721"
                                    strokeWidth="4"
                                />
                                <path
                                    d="M12 7 L20 20 L28 7"
                                    stroke="#F47721"
                                    strokeWidth="3"
                                />
                            </svg>

                            <span className="text-lg font-bold">
                                Varnex<span className="text-primary">Innovations</span>
                            </span>
                        </Link>

                        <p className="mt-3 text-xs leading-6 text-gray-400">
                            Innovating Motion. Empowering Ideas.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold">Quick Links</h3>

                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>
                                <Link href="/" className="transition-colors hover:text-primary">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="transition-colors hover:text-primary">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="transition-colors hover:text-primary">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="transition-colors hover:text-primary">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Products */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold">Our Products</h3>

                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>
                                <Link href="/products" className="transition-colors hover:text-primary">
                                    FPV Motors
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="transition-colors hover:text-primary">
                                    Fixed-Wing Motors
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="transition-colors hover:text-primary">
                                    Interceptor Motors
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold">Stay Connected</h3>

                        <p className="mb-4 text-xs leading-6 text-gray-400">
                            Subscribe to our newsletter for the latest updates,
                            product announcements and company news.
                        </p>

                        {/* Newsletter UI - Backend integration will come later */}
                        <div className="flex w-full">
                            <input
                                type="email"
                                placeholder="Your email address"
                                disabled
                                className="min-w-0 flex-1 rounded-l-sm bg-white px-3 py-3 text-xs text-gray-800 outline-none placeholder:text-gray-500 disabled:cursor-not-allowed"
                            />

                            <button
                                type="button"
                                disabled
                                aria-label="Newsletter subscription coming soon"
                                className="rounded-r-sm bg-primary px-4 text-white opacity-70"
                            >
                                →
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 text-center sm:px-6 lg:flex-row lg:gap-6 lg:text-left">

                    {/* Copyright */}
                    <p className="text-xs leading-5 text-gray-500">
                        © 2026 VarnexInnovations. All rights reserved.
                    </p>

                    {/* Legal Links */}
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-gray-400">
                        <Link href="/privacy-policy" className="transition-colors hover:text-primary">
                            Privacy Policy
                        </Link>

                        <Link href="/terms-of-service" className="transition-colors hover:text-primary">
                            Terms of Service
                        </Link>
                    </div>

                    {/* Social Media */}
                    <div className="flex items-center justify-center gap-5 text-gray-400">

                        {/* LinkedIn */}
                        <a
                            href="#"
                            aria-label="LinkedIn"
                            className="transition-colors hover:text-primary"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="20"
                                height="20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                            </svg>
                        </a>

                        {/* X */}
                        <a
                            href="#"
                            aria-label="X"
                            className="transition-colors hover:text-primary"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="20"
                                height="20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.44L5.53 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z" />
                            </svg>
                        </a>

                        {/* Instagram */}
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="transition-colors hover:text-primary"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="20"
                                height="20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </a>

                    </div>

                </div>
            </div>

        </footer>
    );
}
