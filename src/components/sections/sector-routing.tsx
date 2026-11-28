import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { SectionHeading } from "@/components/ui/section-heading";

const ROUTES = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Board exams, entrance tests and high-volume test series for schools, colleges and coaching institutes.",
    links: [
      { label: "Schools", href: "/sectors/schools" },
      { label: "Colleges & Universities", href: "/sectors/colleges-universities" },
      { label: "Coaching & Training Institutes", href: "/sectors/coaching-training-institutes" },
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Workforce & Enterprise",
    description:
      "Hiring drives, internal certification and licensing assessments that stand up to scrutiny.",
    links: [
      { label: "Recruitment & Campus Hiring", href: "/sectors/recruitment-campus-hiring" },
      { label: "Employee Training & Certification", href: "/sectors/employee-training-certification" },
      { label: "Skill & Licensing Assessment", href: "/sectors/skill-licensing-assessment" },
    ],
  },
];

/** Role / segment routing — sends each buyer to their own path in one click. */
export function SectorRouting() {
  return (
    <section id="sectors" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for your sector, not a generic template"
            description="Every sector has its own rules, volumes and risks. Pick yours to see how Digi Parikshak is configured for it."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-2" gap={0.1}>
          {ROUTES.map((route) => (
            <StaggerItem key={route.title} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10 sm:p-8">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-primary-100/60 blur-3xl transition-opacity duration-300 group-hover:bg-primary-200/70"
                />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm shadow-primary-600/30">
                  <route.icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="relative mt-5 text-xl font-semibold text-strong">
                  {route.title}
                </h3>
                <p className="relative mt-2 text-sm leading-6 text-body">
                  {route.description}
                </p>
                <ul className="relative mt-5 space-y-2.5">
                  {route.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700"
                      >
                        <span className="h-px w-0 bg-primary-600 transition-all duration-300 group-hover/link:w-3" />
                        {link.label}
                        <ArrowRight
                          aria-hidden
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
