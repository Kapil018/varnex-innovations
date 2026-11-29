
import {
    type ProductCategory,
    products,
} from "@/data/products";

interface ProductFiltersProps {
    selectedCategories: ProductCategory[];
    selectedKvRatings: number[];
    selectedTopologies: string[];

    onCategoryChange: (
        category: ProductCategory,
        checked: boolean
    ) => void;

    onKvRatingChange: (
        rating: number,
        checked: boolean
    ) => void;

    onTopologyChange: (
        topology: string,
        checked: boolean
    ) => void;
}

const categories: ProductCategory[] = [
    "FPV Motors",
    "Fixed-Wing Motors",
    "Interceptor Motors",
];

const kvRatings = [600, 780, 800, 900, 1000, 1200];

const topologies = ["12N14P", "14N12P", "14N16P"];

export default function ProductFilters({
    selectedCategories,
    selectedKvRatings,
    selectedTopologies,
    onCategoryChange,
    onKvRatingChange,
    onTopologyChange,
}: ProductFiltersProps) {

    return (
        <aside className="h-fit rounded-lg border border-gray-200 bg-white p-5">

            {/* Filter Heading */}
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-charcoal">
                    Filters
                </h2>

                <button
                    type="button"
                    onClick={() => {
                        selectedCategories.forEach((category) =>
                            onCategoryChange(category, false)
                        );

                        selectedKvRatings.forEach((rating) =>
                            onKvRatingChange(rating, false)
                        );

                        selectedTopologies.forEach((topology) =>
                            onTopologyChange(topology, false)
                        );
                    }}
                    className="text-xs font-semibold text-primary hover:text-orange-700"
                >
                    Clear All
                </button>
            </div>

            {/* Category Filter */}
            <div className="border-t border-gray-200 py-5">
                <h3 className="mb-4 text-sm font-semibold text-charcoal">
                    Categories
                </h3>

                <div className="space-y-3">
                    {categories.map((category) => {
                        const count = products.filter(
                            (product) => product.category === category
                        ).length;

                        return (
                            <label
                                key={category}
                                className="flex cursor-pointer items-center justify-between gap-2 text-sm text-gray-600"
                            >
                                <span className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category)}
                                        onChange={(event) =>
                                            onCategoryChange(
                                                category,
                                                event.target.checked
                                            )
                                        }
                                        className="h-4 w-4 accent-[#F47721]"
                                    />

                                    {category}
                                </span>

                                <span className="text-xs text-gray-400">
                                    ({count})
                                </span>
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* KV Rating Filter */}
            <div className="border-t border-gray-200 py-5">
                <h3 className="mb-4 text-sm font-semibold text-charcoal">
                    KV Rating
                </h3>

                <div className="space-y-3">
                    {kvRatings.map((rating) => (
                        <label
                            key={rating}
                            className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
                        >
                            <input
                                type="checkbox"
                                checked={selectedKvRatings.includes(rating)}
                                onChange={(event) =>
                                    onKvRatingChange(
                                        rating,
                                        event.target.checked
                                    )
                                }
                                className="h-4 w-4 accent-[#F47721]"
                            />

                            {rating} KV
                        </label>
                    ))}
                </div>
            </div>

            {/* Topology Filter */}
            <div className="border-t border-gray-200 py-5">
                <h3 className="mb-4 text-sm font-semibold text-charcoal">
                    Topology
                </h3>

                <div className="space-y-3">
                    {topologies.map((topology) => (
                        <label
                            key={topology}
                            className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
                        >
                            <input
                                type="checkbox"
                                checked={selectedTopologies.includes(topology)}
                                onChange={(event) =>
                                    onTopologyChange(
                                        topology,
                                        event.target.checked
                                    )
                                }
                                className="h-4 w-4 accent-[#F47721]"
                            />

                            {topology}
                        </label>
                    ))}
                </div>
            </div>

        </aside>
    );
}
