import Link from "next/link";
import { site } from "@/content";
import { Arrow } from "./Icon";
import { Reveal } from "./Reveal";

const tints = ["#EFEBFF", "#DDEBFF", "#FFF1C2", "#FFE1EC"];

/** The plain facts, for anyone who typed my name into a search box. */
export function WhoIs() {
  const { title, text, facts } = site.who;
  return (
    <section aria-labelledby="who-title" className="mx-auto max-w-[73.75rem] px-5 pt-36 sm:px-7">
      <Reveal className="text-center">
        <h2 id="who-title" className="title">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[31em] text-xl leading-[1.38] tracking-[-0.04em]">{text}</p>
      </Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {facts.map((fact, i) => (
          <li key={fact.title}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] p-7" style={{ background: tints[i % tints.length] }}>
                <h3 className="text-[1.75rem] leading-[1.1] tracking-[-0.055em]">{fact.title}</h3>
                <p className="mt-3 mb-5 text-xl leading-[1.38] tracking-[-0.04em]">{fact.text}</p>
                <Link href={fact.link.href} className="group mt-auto inline-flex min-h-11 w-fit items-center gap-3 underline decoration-ink/30 underline-offset-4">
                  {fact.link.label}
                  <Arrow className="w-4.5 transition-transform duration-300 ease-soft group-hover:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
