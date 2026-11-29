
"use client";

import { useState } from "react";

import {
    products,
    type ProductCategory,
} from "@/data/products";

import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

type SortOption =
    | "featured"
    | "name-asc"
    | "kv-low-high"
    | "kv-high-low";

export default function ProductCatalogue() {

    const [sortOption, setSortOption] =
        useState<SortOption>("featured");

    // 1. Maintain selected filter values
    const [selectedCategories, setSelectedCategories] =
        useState<ProductCategory[]>([]);

    const [selectedKvRatings, setSelectedKvRatings] =
        useState<number[]>([]);

    const [selectedTopologies, setSelectedTopologies] =
        useState<string[]>([]);


    // 2. Category callback
    function handleCategoryChange(
        category: ProductCategory,
        checked: boolean
    ) {
        if (checked) {
            setSelectedCategories((previous) => [
                ...previous,
                category,
            ]);
        } else {
            setSelectedCategories((previous) =>
                previous.filter((item) => item !== category)
            );
        }
    }


    // 3. KV Rating callback
    function handleKvRatingChange(
        rating: number,
        checked: boolean
    ) {
        if (checked) {
            setSelectedKvRatings((previous) => [
                ...previous,
                rating,
            ]);
        } else {
            setSelectedKvRatings((previous) =>
                previous.filter((item) => item !== rating)
            );
        }
    }


    // 4. Topology callback
    function handleTopologyChange(
        topology: string,
        checked: boolean
    ) {
        if (checked) {
            setSelectedTopologies((previous) => [
                ...previous,
                topology,
            ]);
        } else {
            setSelectedTopologies((previous) =>
                previous.filter((item) => item !== topology)
            );
        }
    }


    // 5. Filter products based on selected values
    const filteredProducts = products.filter((product) => {

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        const matchesKvRating =
            selectedKvRatings.length === 0 ||
            selectedKvRatings.includes(product.kvRating);

        const matchesTopology =
            selectedTopologies.length === 0 ||
            selectedTopologies.includes(product.topology);

        return (
            matchesCategory &&
            matchesKvRating &&
            matchesTopology
        );
    });

    const sortedProducts = [...filteredProducts].sort(
        (a, b) => {

            switch (sortOption) {

                case "name-asc":
                    return a.name.localeCompare(b.name);

                case "kv-low-high":
                    return a.kvRating - b.kvRating;

                case "kv-high-low":
                    return b.kvRating - a.kvRating;

                case "featured":
                default:
                    return 0;
            }
        }
    );


    return (
        <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
            <div className="mx-auto max-w-7xl">

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">

                    {/* Mobile Filters */}
                    <details className="rounded-lg border border-gray-200 lg:hidden">
                        <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-charcoal">
                            Filters
                        </summary>

                        <div className="border-t border-gray-200 p-4">
                            <ProductFilters
                                selectedCategories={selectedCategories}
                                selectedKvRatings={selectedKvRatings}
                                selectedTopologies={selectedTopologies}
                                onCategoryChange={handleCategoryChange}
                                onKvRatingChange={handleKvRatingChange}
                                onTopologyChange={handleTopologyChange}
                            />
                        </div>
                    </details>


                    {/* Desktop Filters */}
                    <div className="hidden lg:block">
                        <ProductFilters
                            selectedCategories={selectedCategories}
                            selectedKvRatings={selectedKvRatings}
                            selectedTopologies={selectedTopologies}
                            onCategoryChange={handleCategoryChange}
                            onKvRatingChange={handleKvRatingChange}
                            onTopologyChange={handleTopologyChange}
                        />
                    </div>


                    {/* Product Catalogue */}
                    <div>

                        {/* Catalogue Header */}
                        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                            <p className="text-sm text-gray-600">
                                Showing {filteredProducts.length === 0 ? 0 : 1}–{filteredProducts.length} of {products.length} products
                            </p>

                            {/* Sorting will be implemented later */}
                            <div className="flex items-center gap-3">
                                <label
                                    htmlFor="product-sort"
                                    className="text-sm text-gray-600"
                                >
                                    Sort by :
                                </label>

                                <select
                                    id="product-sort"
                                    value={sortOption}
                                    onChange={(event) =>
                                        setSortOption(event.target.value as SortOption)
                                    }
                                    className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-charcoal outline-none focus:border-primary"
                                >
                                    <option value="featured">Featured</option>

                                    <option value="name-asc">Name: A–Z</option>

                                    <option value="kv-low-high">
                                        KV Rating: Low to High
                                    </option>

                                    <option value="kv-high-low">
                                        KV Rating: High to Low
                                    </option>
                                </select>
                            </div>

                        </div>


                        {/* Product Grid */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                                {sortedProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}

                            </div>
                        ) : (
                            <div className="rounded-lg border border-gray-200 py-16 text-center">
                                <h3 className="text-lg font-semibold text-charcoal">
                                    No products found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Try changing or clearing your filters.
                                </p>
                            </div>
                        )}

                    </div>

                </div>

            </div>
        </section>
    );
}
