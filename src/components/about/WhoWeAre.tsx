
import Image from "next/image";

export default function WhoWeAre() {
    return (
        <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

                {/* Company Introduction */}
                <div>
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                        Who We Are
                    </p>

                    <h2 className="text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                        Engineering Motion.
                        <span className="block text-primary">
                            Powering Possibilities.
                        </span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-gray-600">
                        VarnexInnovations is focused on the design and
                        manufacturing of high-performance motors for
                        demanding applications. We bring together
                        engineering-focused thinking, product innovation
                        and a commitment to dependable performance.
                    </p>

                    <p className="mt-4 text-base leading-8 text-gray-600">
                        We believe that every motor should deliver more
                        than rotation. It should provide the efficiency,
                        precision and reliability that help our customers
                        bring their ideas and applications to life.
                    </p>

                    <p className="mt-4 text-base leading-8 text-gray-600">
                        From understanding application requirements to
                        developing motor solutions, our focus is on
                        creating products that balance performance,
                        quality and practical engineering needs.
                    </p>
                </div>

                {/* Supporting Image */}
                <div className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
                        <Image
                            src="/images/about/who-we-are.jpeg"
                            alt="Motor manufacturing process showing copper winding on a stator"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-center"
                        />
                    </div>

                    {/* Decorative Accent */}
                    <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-xl border-2 border-primary" />
                </div>

            </div>
        </section>
    );
}
