import Link from "next/link";
import { ArrowRight, ChartColumn, ClipboardCheck, FileCheck, Users } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  {
    icon: ClipboardCheck,
    title: "Online Examination Management",
    description:
      "End-to-end conduct of online examinations with scheduling, security controls and a smooth candidate experience.",
    href: "/solutions/online-exams",
  },
  {
    icon: Users,
    title: "Corporate Assessments",
    description:
      "Tailored assessment tests for hiring, onboarding and workforce development — aligned to your roles and competency models.",
    href: "/sectors/recruitment-campus-hiring",
  },
  {
    icon: FileCheck,
    title: "Registration & Scheduling",
    description:
      "Candidate onboarding, eligibility verification, slot allocation and communication — handled at any scale.",
    href: "/solutions/pre-examination",
  },
  {
    icon: ChartColumn,
    title: "Result Processing & Analytics",
    description:
      "Evaluation, normalisation, publication and clear reporting so every decision is backed by defensible data.",
    href: "/solutions/post-examination",
  },
];

export function ServicesPreview() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="One platform, every stage of the examination journey"
            description="From first registration to final result, our solutions are customised to the way your organisation actually operates."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <StaggerItem key={service.title} className="h-full">
              <Link
                href={service.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-linear-to-r from-primary-500 to-primary-700 transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                  <service.icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-strong">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-body">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
                  Learn more
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
