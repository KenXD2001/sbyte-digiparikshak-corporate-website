import Link from "next/link";
import { Container, btnPrimary, btnSecondary } from "@/components/ui";

export default function NotFound() {
  return (
    <section>
      <Container className="py-24 text-center lg:py-32">
        <p className="font-serif text-[5rem] font-medium leading-none text-brand">404</p>
        <h1 className="mt-6 text-[clamp(1.9rem,3.4vw,2.7rem)]">This page is not on the answer sheet.</h1>
        <p className="mx-auto mt-4 max-w-[55ch] leading-relaxed text-body">
          The page you asked for does not exist or has moved. Head back home, or tell us
          what you were looking for — we will point you to it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className={btnPrimary}>Go to homepage</Link>
          <Link href="/contact" className={btnSecondary}>Contact us</Link>
        </div>
      </Container>
    </section>
  );
}
