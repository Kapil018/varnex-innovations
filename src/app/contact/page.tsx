
import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
    return (
        <main>
            {/* Contact page banner */}
            <ContactHero />

            {/* Contact details and enquiry form */}
            <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

                    <ContactInformation />

                    <ContactForm />

                </div>
            </section>
        </main>
    );
}
