
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Product Image */}
            <div className="relative h-48 overflow-hidden sm:h-52">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />

                {/* New Product Badge */}
                {product.isNew && (
                    <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                        New
                    </span>
                )}
            </div>

            {/* Product Details */}
            <div className="p-4">
                <h2 className="text-base font-bold text-charcoal sm:text-lg">
                    {product.name}
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                    {product.kvRating} KV
                    <span className="mx-2 text-gray-300">|</span>
                    {product.topology}
                </p>

                <p className="mt-2 min-h-10 text-sm leading-5 text-gray-600">
                    {product.description}
                </p>

                <Link
                    href={`/products/${product.slug}`}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                >
                    View Details
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </article>
    );
}
