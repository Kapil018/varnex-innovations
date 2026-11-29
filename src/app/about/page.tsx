
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import VisionMission from "@/components/about/VisonMission";
import WhatWeFocusOn from "@/components/about/WhatWeFocusOn";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
    return (
        <main>
            <AboutHero />
            <WhoWeAre/>
            <VisionMission/>
            <WhatWeFocusOn/>
            <WhyChooseUs/>
            <AboutCTA/>
        </main>
    );
}
