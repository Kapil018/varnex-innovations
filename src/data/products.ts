export type ProductCategory =
    | "FPV Motors"
    | "Fixed-Wing Motors"
    | "Interceptor Motors";

export interface ProductHighlight {
    title: string;
    description: string;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    category: ProductCategory;
    kvRating: number;
    topology: string;
    description: string;
    longDescription: string;
    applications: string[];
    highlights: ProductHighlight[];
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
        longDescription:
            "The VX-3110 is a compact motor designed for FPV drone applications. Its product configuration and motor specifications make it suitable for performance-focused drone builds.",

        applications: [
            "FPV Drones",
            "Racing Drones",
            "High-Performance Builds",
        ],

        highlights: [
            {
                title: "Compact Design",
                description:
                    "A compact motor configuration for FPV drone applications.",
            },
            {
                title: "Performance Focused",
                description:
                    "Designed for applications that require responsive motor performance.",
            },
            {
                title: "Versatile Applications",
                description:
                    "Suitable for a range of FPV drone build configurations.",
            },
        ],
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
        longDescription:
            "The VX-3115 is designed for FPV drone applications where smooth operation and responsive performance are important. Its motor configuration makes it a suitable option for performance-oriented drone builds.",

        applications: [
            "FPV Drones",
            "Freestyle Drone Builds",
            "Performance-Oriented Builds",
        ],

        highlights: [
            {
                title: "Smooth Operation",
                description:
                    "Designed with a focus on smooth motor operation for FPV applications.",
            },
            {
                title: "Responsive Performance",
                description:
                    "A motor configuration intended for responsive flight applications.",
            },
            {
                title: "Versatile Integration",
                description:
                    "Suitable for different FPV drone build configurations.",
            },
        ],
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
        longDescription:
            "The VX-2820 is designed for advanced FPV drone configurations. Its 1000 KV rating and 14N16P motor topology make it an option to consider for applications requiring a different motor configuration.",

        applications: [
            "FPV Drones",
            "Custom Drone Builds",
            "Advanced Multirotor Projects",
        ],

        highlights: [
            {
                title: "Advanced Configuration",
                description:
                    "Features a 14N16P motor topology for its intended application.",
            },
            {
                title: "Versatile Integration",
                description:
                    "Can be considered for a range of custom drone configurations.",
            },
            {
                title: "Application Flexibility",
                description:
                    "Designed for integration into performance-focused drone projects.",
            },
        ],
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
        longDescription:
            "The VX-FW-01 is designed for fixed-wing motor applications. With a 600 KV rating and 14N12P topology, it provides a defined motor configuration for fixed-wing aircraft projects.",

        applications: [
            "Fixed-Wing UAVs",
            "Electric Aircraft Projects",
            "Custom Fixed-Wing Builds",
        ],

        highlights: [
            {
                title: "Fixed-Wing Focus",
                description:
                    "Designed for integration into fixed-wing aircraft applications.",
            },
            {
                title: "Defined Configuration",
                description:
                    "Features a 600 KV rating and 14N12P motor topology.",
            },
            {
                title: "Project Flexibility",
                description:
                    "Suitable for consideration across different fixed-wing projects.",
            },
        ],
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
        longDescription:
            "The VX-FW-02 is designed for fixed-wing applications, including projects focused on long-range flight configurations. Its 800 KV rating and 14N12P topology define its current product configuration.",

        applications: [
            "Fixed-Wing UAVs",
            "Long-Range Aircraft Projects",
            "Electric Aircraft Builds",
        ],

        highlights: [
            {
                title: "Long-Range Applications",
                description:
                    "Designed for consideration in long-range fixed-wing projects.",
            },
            {
                title: "Defined Motor Topology",
                description:
                    "Features a 14N12P motor topology.",
            },
            {
                title: "Flexible Integration",
                description:
                    "Can be considered for different electric aircraft configurations.",
            },
        ],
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
        longDescription:
            "The VX-IN-01 is part of the Varnex interceptor motor category. With a 1000 KV rating and 12N14P topology, it provides a defined motor configuration for high-speed-oriented UAV projects.",

        applications: [
            "Interceptor UAV Projects",
            "High-Speed UAV Builds",
            "Specialized Multirotor Projects",
        ],

        highlights: [
            {
                title: "High-Speed Application Focus",
                description:
                    "Designed for consideration in high-speed UAV applications.",
            },
            {
                title: "Defined Configuration",
                description:
                    "Features a 1000 KV rating and 12N14P motor topology.",
            },
            {
                title: "Specialized Integration",
                description:
                    "Intended for specialized UAV project configurations.",
            },
        ],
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
        longDescription:
            "The VX-IN-02 is designed for specialized interceptor motor applications. Its 1200 KV rating and 14N16P topology distinguish its configuration within the Varnex interceptor motor range.",

        applications: [
            "Interceptor UAV Projects",
            "Specialized High-Speed UAV Builds",
            "Custom UAV Configurations",
        ],

        highlights: [
            {
                title: "Specialized Configuration",
                description:
                    "Features a 1200 KV rating and 14N16P motor topology.",
            },
            {
                title: "Application-Focused Design",
                description:
                    "Designed for specialized UAV project requirements.",
            },
            {
                title: "Configuration Flexibility",
                description:
                    "Can be evaluated for different custom UAV configurations.",
            },
        ],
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
        longDescription:
            "The VX-2825 is designed for FPV drone applications requiring a versatile motor configuration. With a 900 KV rating and 12N14P topology, it offers another option within the Varnex FPV motor range.",

        applications: [
            "FPV Drones",
            "Custom Multirotor Builds",
            "Performance-Oriented Drone Projects",
        ],

        highlights: [
            {
                title: "Versatile Configuration",
                description:
                    "Designed for consideration across different FPV drone builds.",
            },
            {
                title: "Defined Motor Topology",
                description:
                    "Features a 12N14P motor topology.",
            },
            {
                title: "FPV Application Focus",
                description:
                    "Part of the Varnex FPV motor product range.",
            },
        ],
    },
];
