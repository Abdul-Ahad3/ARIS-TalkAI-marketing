import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { privacyIntro, privacySections, type Block } from "@/lib/policy";

export const metadata: Metadata = {
  title: "Privacy Policy | ARIS TalkAI",
  description:
    "How MHTechFusion processes information in the ARIS TalkAI Android app.",
};

const linkClass =
  "font-medium underline underline-offset-4 decoration-current/40 transition-colors hover:decoration-current";

function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={linkClass}>{children}</Link>
  ) : (
    <a href={href} className={linkClass}>{children}</a>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "p") {
    return <p className="leading-7 opacity-80">{block.text}</p>;
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-6 leading-7 opacity-80 marker:opacity-60">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="leading-7 opacity-80">
      {block.text} <InlineLink href={block.href}>{block.label}</InlineLink>
    </p>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <NavBar />

      <div className="relative overflow-hidden pb-24 pt-28 md:pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-1/3 h-[32rem] w-[32rem] rounded-full bg-teal-300/20 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8">
          <header className="border-b border-current/10 pb-8">
            <p className="text-sm font-medium uppercase tracking-widest opacity-60">
              ARIS TalkAI
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg leading-8 opacity-80">{privacyIntro}</p>
          </header>

          <nav
            aria-label="Privacy policy contents"
            className="mt-8 rounded-2xl border border-current/10 bg-current/5 p-6 sm:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-wider opacity-70">
              Contents
            </p>
            <ol className="mt-4 grid gap-x-10 gap-y-2.5 text-sm sm:grid-cols-2">
              {privacySections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="opacity-80 underline-offset-4 transition-opacity hover:underline hover:opacity-100"
                  >
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-14 space-y-14">
            {privacySections.map((section, i) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {i + 1}. {section.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.blocks.map((block, j) => (
                    <BlockView key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}