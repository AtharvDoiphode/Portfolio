"use client";

import { useRef } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { introText } from "@/lib/data";
import { useSite } from "@/components/SiteContext";
import { Reveal } from "@/components/motion/Reveal";
import { useTypeOnce } from "@/components/motion/hooks";
import { Photo } from "@/components/ui/Photo";

export function Intro() {
  const { profile, resumeHref } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const typed = useTypeOnce(introText, inView);

  return (
    <section data-screen-label="02 Intro" className="sec z-[2] bg-blush text-navy">
      <div className="wrap grid items-center gap-[clamp(40px,6vw,96px)] [grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
        {/* portrait (from /admin, or the bundled default) */}
        <Reveal className="relative aspect-[5/4] w-full max-w-[620px]">
          <Photo url={profile.introPhotoUrl} alt="Atharv Doiphode in a tan blazer, sitting with a tablet" position="50% 30%" a="#DDBFD1" b="#E6C9DA" step={10} className="absolute top-0 left-0 flex h-full w-[68%] items-end rounded-[28px] p-4 font-mono text-xs text-mute-l">
            photo of Atharv · portrait
          </Photo>
        </Reveal>

        <div ref={ref} className="flex flex-col gap-7">
          <Reveal className="mono-label text-mute-l">HELLO — I&apos;M ATHARV</Reveal>
          <h1
            aria-label={introText}
            className="m-0 grid text-balance font-display text-[clamp(48px,6.4vw,104px)] font-extrabold leading-[0.92] tracking-[-0.04em]"
          >
            <span aria-hidden="true" className="invisible [grid-area:1/1]">{introText}</span>
            <span aria-hidden="true" className="[grid-area:1/1]">
              {typed}
              <span className="ml-[0.04em] inline-block h-[0.8em] w-[0.08em] bg-ultra align-[-0.05em]" />
            </span>
          </h1>
          <Reveal as="p" i={1} className="m-0 max-w-[520px] text-pretty text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-ink-2">
            I design, build and ship full-stack web apps with Next.js, Node and MongoDB, from Figma to production.
          </Reveal>
          <Reveal i={2} className="flex flex-wrap gap-3">
            <Link href="/#work" className="btn bg-navy text-paper hover:bg-ultra">See my work →</Link>
            <a href={resumeHref} download className="btn border-[1.5px] border-navy hover:bg-navy hover:text-paper">Download résumé</a>
          </Reveal>
          <Reveal i={3}>
            <a href="https://naileditbro.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-mono text-sm text-ink-2 underline underline-offset-4 hover:text-ultra">
              NailedItBro ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
