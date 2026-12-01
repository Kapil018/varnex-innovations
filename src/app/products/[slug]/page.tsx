
import Image from "next/image";
import Link from "next/link";
import {
    Leaf,
    Gauge,
    ShieldCheck,
    Target,
    Check,
} from "lucide-react";

import { products } from "@/data/products";
import { notFound } from "next/navigation";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

const highlightIcons = [Leaf, Gauge, ShieldCheck];

export default async function ProductDetailsPage({
    params,
}: ProductPageProps) {
    const { slug } = await params;

    const product = products.find(
        (item) => item.slug === slug
    );

    if (!product) {
        notFound();
    }

    return (
        <main className="bg-white">

            {/* Breadcrumb Navigation */}
            <section className="border-b border-gray-200 px-4 py-4 sm:px-6">
                <div className="mx-auto max-w-7xl">
                    <nav className="text-sm text-gray-500">
                        <Link href="/" className="hover:text-primary">
                            Home
                        </Link>
                        <span className="mx-2">›</span>
                        <Link
                            href="/products"
                            className="hover:text-primary"
                        >
                            Products
                        </Link>
                        <span className="mx-2">›</span>
                        <span className="font-medium text-charcoal">
                            {product.name}
                        </span>
                    </nav>
                </div>
            </section>

            {/* Product Overview */}
            <section className="px-4 py-12 sm:px-6 lg:py-16">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* Product Image */}
                    <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-6 sm:p-10">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            priority
                            sizes="(max-width: 1023px) 100vw, 50vw"
                            className="object-contain p-6 sm:p-10"
                        />
                    </div>

                    {/* Product Information */}
                    <div>
                        <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-sm font-semibold text-primary">
                            {product.category}
                        </span>

                        <h1 className="mt-5 text-3xl font-bold text-charcoal sm:text-4xl lg:text-5xl">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                            {product.description}
                        </p>

                        {product.longDescription && (
                            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                                {product.longDescription}
                            </p>
                        )}

                        {/* Product Specifications */}
                        <div className="mt-8 grid grid-cols-2 divide-x divide-gray-200 border-y border-gray-200 py-6">
                            <div className="pr-4">
                                <p className="text-2xl font-bold text-charcoal">
                                    {product.kvRating} KV
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                    KV Rating
                                </p>
                            </div>

                            <div className="pl-6">
                                <p className="text-2xl font-bold text-charcoal">
                                    {product.topology}
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                    Motor Topology
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                            >
                                Request a Quote
                                <span className="ml-2">→</span>
                            </Link>

                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center rounded-md border border-gray-300 px-7 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-primary hover:text-primary"
                            >
                                ← Back to Products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Specifications and Applications */}
            <section className="bg-gray-50 px-4 py-12 sm:px-6 lg:py-16">
                <div className="mx-auto max-w-7xl">

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">

                        {/* Specifications */}
                        <div className="lg:col-span-3">
                            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                                Key Specifications
                            </h2>

                            <div className="mt-3 h-1 w-14 rounded-full bg-primary" />

                            <div className="mt-8 overflow-hidden rounded-lg border border-gray-200 bg-white">
                                {[
                                    ["Model", product.name],
                                    ["Category", product.category],
                                    ["KV Rating", `${product.kvRating} KV`],
                                    ["Motor Topology", product.topology],
                                ].map(([label, value], index) => (
                                    <div
                                        key={label}
                                        className={`grid grid-cols-2 ${index !== 3
                                                ? "border-b border-gray-200"
                                                : ""
                                            }`}
                                    >
                                        <div className="bg-gray-50 px-4 py-4 text-sm font-semibold text-charcoal sm:px-6">
                                            {label}
                                        </div>
                                        <div className="px-4 py-4 text-sm text-gray-600 sm:px-6">
                                            {value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Applications */}
                        {product.applications.length > 0 && (
                            <div className="lg:col-span-2 lg:pt-0">
                                <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                                    Applications
                                </h2>

                                <div className="mt-3 h-1 w-14 rounded-full bg-primary" />

                                <div className="mt-8 h-[calc(100%-3.5rem)] rounded-lg border border-gray-200 bg-white p-6">
                                    <div className="flex items-center gap-3">
                                        <Target
                                            size={23}
                                            className="text-primary"
                                        />
                                        <h3 className="font-bold text-charcoal">
                                            Suitable Applications
                                        </h3>
                                    </div>

                                    <ul className="mt-5 space-y-4">
                                        {product.applications.map(
                                            (application) => (
                                                <li
                                                    key={application}
                                                    className="flex items-center gap-3 text-sm text-gray-600"
                                                >
                                                    <Check
                                                        size={18}
                                                        className="shrink-0 text-primary"
                                                    />
                                                    {application}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Product Highlights */}
            {product.highlights.length > 0 && (
                <section className="bg-white px-4 py-12 sm:px-6 lg:py-16">
                    <div className="mx-auto max-w-7xl">

                        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
                            Product Highlights
                        </h2>

                        <div className="mt-3 h-1 w-14 rounded-full bg-primary" />

                        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                            {product.highlights.map((highlight, index) => {
                                const Icon =
                                    highlightIcons[
                                    index % highlightIcons.length
                                    ];

                                return (
                                    <div
                                        key={highlight.title}
                                        className="rounded-xl border border-gray-200 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <Icon
                                            size={38}
                                            strokeWidth={1.7}
                                            className="mx-auto text-primary"
                                        />

                                        <h3 className="mt-5 text-lg font-bold text-charcoal">
                                            {highlight.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-gray-600">
                                            {highlight.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

        </main>
    );
}
