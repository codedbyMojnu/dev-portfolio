import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch about freelance work, full-time roles or collaboration — messages go straight to my inbox.",
  path: "/contact",
});

const contactDetails = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: undefined },
];

export default function ContactPage() {
  return (
    <section className="section pt-16">
      <div className="container">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something together"
          description="Have a project, a role, or just a question? Fill out the form and it'll land directly in my inbox — I typically reply within a day or two."
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <FadeIn className="space-y-4">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="card-surface flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <detail.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a href={detail.href} className="mt-0.5 block font-medium hover:text-primary">
                      {detail.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium">{detail.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="card-surface p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Prefer email? Messages sent through this form are delivered
                directly to <strong className="text-foreground">{siteConfig.email}</strong>{" "}
                — no third-party inbox, no delay.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
