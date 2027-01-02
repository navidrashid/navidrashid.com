"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { home } from "@/content/home";
import { MapleSeal } from "@/components/ui/maple-seal";
import { Dubai, Skyline, Toronto } from "./skyline";
import styles from "./hero.module.css";

type HeroProps = {
  /** What I do. `suit` and `shirt` are the parts of it that light up with each outfit. */
  line: string;
  suit: string;
  shirt: string;
  place: string;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function Hero({ line, suit, shirt, place }: HeroProps) {
  const { hero } = home;
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [firstName, ...rest] = hero.name.split(" ");
  const lastName = rest.join(" ");

  // The line, cut where each role starts and ends, so a role can light up on its own.
  const parts = line.split(new RegExp(`(${suit}|${shirt})`));

  useEffect(() => {
    const heroEl = heroRef.current;
    const media = mediaRef.current;
    if (!heroEl || !media) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 900px)");
    let frame = 0;

    const wear = (suited: boolean) => heroEl.toggleAttribute("data-suit", suited);

    // --p: 0 at the top of the hero, 1 when the sticky stage lets go.
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = heroEl.getBoundingClientRect();
        const scrollable = Math.max(heroEl.offsetHeight - window.innerHeight, 1);
        const progress = reduced ? 0 : clamp(-rect.top / scrollable);
        heroEl.style.setProperty("--p", progress.toFixed(4));
        const swap = mobile.matches && !reduced ? progress : 0;
        media.style.setProperty("--swap", swap.toFixed(4));
        if (mobile.matches) wear(swap > 0.5);
      });
    };

    const onMove = (event: PointerEvent) => {
      if (mobile.matches) return;
      const rect = media.getBoundingClientRect();
      media.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      media.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };
    const reveal = (on: boolean) => {
      media.style.setProperty("--reveal", on ? "1" : "0");
      wear(on);
    };
    let touched = false;
    const onEnter = () => {
      touched = true;
      if (!mobile.matches) reveal(true);
    };
    const onLeave = () => {
      if (!mobile.matches) reveal(false);
    };

    // Once, a moment after the page opens, the suit shows itself, so people find out it's there.
    let hideHint = 0;
    const hint = window.setTimeout(() => {
      if (touched || reduced || mobile.matches || window.scrollY > 40 || document.hidden) return;
      reveal(true);
      hideHint = window.setTimeout(() => {
        if (!touched) reveal(false);
      }, 1300);
    }, 2200);

    // Depth: each layer leans away from the mouse by its own amount, easing into place.
    const aim = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let drift = 0;
    const ease = () => {
      at.x += (aim.x - at.x) * 0.07;
      at.y += (aim.y - at.y) * 0.07;
      heroEl.style.setProperty("--tx", at.x.toFixed(4));
      heroEl.style.setProperty("--ty", at.y.toFixed(4));
      drift =
        Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) > 0.002 ? requestAnimationFrame(ease) : 0;
    };
    const onDrift = (event: PointerEvent) => {
      if (reduced || mobile.matches || event.pointerType !== "mouse") return;
      aim.x = (event.clientX / window.innerWidth) * 2 - 1;
      aim.y = (event.clientY / window.innerHeight) * 2 - 1;
      if (!drift) drift = requestAnimationFrame(ease);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mobile.addEventListener("change", onScroll);
    heroEl.addEventListener("pointermove", onDrift);
    media.addEventListener("pointermove", onMove);
    media.addEventListener("pointerenter", onEnter);
    media.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(drift);
      window.clearTimeout(hint);
      window.clearTimeout(hideHint);
      heroEl.removeEventListener("pointermove", onDrift);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mobile.removeEventListener("change", onScroll);
      media.removeEventListener("pointermove", onMove);
      media.removeEventListener("pointerenter", onEnter);
      media.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`${styles.hero} ${styles.light}`}
      aria-label="Introduction"
    >
      <div className={styles.stage}>
        <div className={styles.city} aria-hidden>
          <div className={styles.sky}>
            <div className={styles.sun} />
            <Skyline layer="far" className={styles.far} />
            <Toronto className={`${styles.metro} ${styles.toronto}`} />
            <Dubai className={`${styles.metro} ${styles.dubai}`} />
          </div>
        </div>

        <h1 className={styles.name} aria-label={hero.name}>
          <span className={`${styles.word} ${styles.first}`} aria-hidden>
            <span className={styles.rise}>{firstName}</span>
          </span>
          <span className={`${styles.word} ${styles.last}`} aria-hidden>
            <span className={styles.rise}>{lastName}</span>
          </span>
        </h1>

        <div className={styles.media} ref={mediaRef} aria-hidden>
          <Image
            src={hero.image.src}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 90vw, 48vw"
            className={`${styles.image} ${styles.imagePrimary}`}
          />
          <Image
            src={hero.imageHover.src}
            alt=""
            fill
            sizes="(max-width: 900px) 90vw, 48vw"
            className={`${styles.image} ${styles.imageAlt}`}
          />
        </div>

        <div className={styles.foot}>
          <div className={`container ${styles.footRow}`}>
            <p className={styles.tag}>
              <span className={styles.flag}>
                <MapleSeal />
              </span>
              <span>
                <span className={styles.line}>
                  {parts.map((part) =>
                    part === suit ? (
                      <span key={part} className={styles.suitRole}>
                        {part}
                      </span>
                    ) : (
                      <span key={part} className={styles.shirtRole}>
                        {part}
                      </span>
                    ),
                  )}
                </span>
                <span className={styles.place}>{place}</span>
              </span>
            </p>
            <Link className={styles.cta} href="/work">
              See my work
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
