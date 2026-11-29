export type ProductCategory =
    | "FPV Motors"
    | "Fixed-Wing Motors"
    | "Interceptor Motors";

export interface Product {
    id: number;
    name: string;
    slug: string;
    category: ProductCategory;
    kvRating: number;
    topology: string;
    description: string;
    image: string;
    isNew: boolean;
}

export const products: Product[] = [
    {
        id: 1,
        name: "VX-3110",
        slug: "vx-3110",
        category: "FPV Motors",
        kvRating: 900,
        topology: "12N14P",
        description: "Compact and powerful motor for FPV applications.",
        image: "/images/products/fpv-drone-motor.jpeg",
        isNew: true,
    },
    {
        id: 2,
        name: "VX-3115",
        slug: "vx-3115",
        category: "FPV Motors",
        kvRating: 780,
        topology: "12N14P",
        description: "Smooth performance for high-speed flight.",
        image: "/images/products/fpv-drone-motor.jpeg",
        isNew: true,
    },
    {
        id: 3,
        name: "VX-2820",
        slug: "vx-2820",
        category: "FPV Motors",
        kvRating: 1000,
        topology: "14N16P",
        description: "High-efficiency motor for advanced builds.",
        image: "/images/products/fpv-drone-motor.jpeg",
        isNew: true,
    },
    {
        id: 4,
        name: "VX-FW-01",
        slug: "vx-fw-01",
        category: "Fixed-Wing Motors",
        kvRating: 600,
        topology: "14N12P",
        description: "Reliable motor for fixed-wing applications.",
        image: "/images/products/long-range-motor.jpeg",
        isNew: true,
    },
    {
        id: 5,
        name: "VX-FW-02",
        slug: "vx-fw-02",
        category: "Fixed-Wing Motors",
        kvRating: 800,
        topology: "14N12P",
        description: "Optimized for long-range flight.",
        image: "/images/products/long-range-motor.jpeg",
        isNew: true,
    },
    {
        id: 6,
        name: "VX-IN-01",
        slug: "vx-in-01",
        category: "Interceptor Motors",
        kvRating: 1000,
        topology: "12N14P",
        description: "Interceptor motor for high-speed response.",
        image: "/images/products/heavy-lift-motor.jpeg",
        isNew: true,
    },
    {
        id: 7,
        name: "VX-IN-02",
        slug: "vx-in-02",
        category: "Interceptor Motors",
        kvRating: 1200,
        topology: "14N16P",
        description: "Maximum performance for critical missions.",
        image: "/images/products/heavy-lift-motor.jpeg",
        isNew: true,
    },
    {
        id: 8,
        name: "VX-2825",
        slug: "vx-2825",
        category: "FPV Motors",
        kvRating: 900,
        topology: "12N14P",
        description: "Versatile motor for multiple applications.",
        image: "/images/products/fpv-drone-motor.jpeg",
        isNew: true,
    },
];
