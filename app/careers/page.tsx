import type { Metadata } from "next";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { careers, company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers — Job Openings at Digi Parikshak",
  description:
    "Explore current openings at Digi Parikshak — software engineering, web development, UI/UX development and data analyst roles. Gurgaon (remote).",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join the team building secure examinations"
        text="We foster a collaborative environment built on cutting-edge technology, continuous learning and open communication — where every team member's voice is heard and growth is supported."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Current openings" title="We are hiring" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {careers.map((job, i) => (
              <Reveal key={job.title} delay={i * 0.05}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Briefcase className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100">
                      {job.experience}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-primary-950">{job.title}</h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-4 w-4 text-primary-600" aria-hidden />
                    Digi Parikshak · {job.location}
                  </p>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{job.focus}</p>
                  <a
                    href={`mailto:${company.email}?subject=${encodeURIComponent(`Application — ${job.title}`)}&body=${encodeURIComponent(`Hello Digi Parikshak team,\n\nI would like to apply for the ${job.title} role (${job.experience}, ${job.location}).\n\nName:\nPhone:\nExperience summary:\nEducation:\nCertifications:\n\nPlease find my resume attached.\n\nThank you.`)}`}
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"
                  >
                    Apply now <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Life at Digi Parikshak" title="Balanced, vibrant, collaborative" />
          <Reveal className="mt-6 max-w-3xl">
            <p className="leading-relaxed text-muted">
              We believe in a balanced and vibrant work-life culture: an inspiring environment where
              creativity and innovation flourish, collaboration is key, achievements are celebrated
              and personal growth is supported — through team-building, flexible working and space to
              explore new ideas. Life here is about working with passion while enjoying the journey.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Don't see your role?"
        text="We are always glad to hear from talented people in examination technology, engineering and design. Write to us with your profile."
      />
    </>
  );
}
