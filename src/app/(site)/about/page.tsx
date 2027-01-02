import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { PersonJsonLd } from "../person-jsonld";
import { workPage } from "../work/content";
import { aboutPage } from "./content";
import { OpenRoles } from "./open-roles";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Navid Rashid: from selling phones at 16 to leading property launches in Toronto and Dubai, and now building AI products.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Navid Rashid",
    description:
      "From selling phones at 16 to leading property launches in Toronto and Dubai, and now building AI products.",
    url: `${site.url}/about`,
  },
};

const whatsapp = (message: string) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

const roles = [
  {
    company: "Keybox",
    role: "CEO & Founder",
    location: "Dubai, UAE",
    period: "2025 — Now",
    summary:
      "The UAE's dedicated off-plan portal, with every project on an immersive 3D map of Dubai.",
    logo: "/images/logos/website-logo.jpg",
  },
  {
    company: "Vessbook",
    role: "CTO & Co-Founder",
    location: "Dubai, UAE",
    period: "2026 — Now",
    summary:
      "Building a platform for how oil tankers get chartered, bringing owners, brokers and traders into one place.",
    logo: "/images/logos/vessbook-whale.webp",
  },
  ...home.experience.groups.flatMap((group) =>
    // Keybox is already first in the list, with its current details.
    group.items.filter((item) => item.company !== "Keybox.ae").map((item) => ({
      company: item.company,
      role: item.role,
      location: item.location,
      period: item.period,
      summary: item.summary,
      logo: item.logo as string,
    })),
  ),
];

const channels = [
  { label: "Instagram", href: site.socials.instagram },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "YouTube", href: site.socials.youtube },
] as const;

export default function RevampAboutPage() {
  const { intro, chapters, building, beyond, record, close } = aboutPage;
  const products = [
    { slug: workPage.keybox.slug, name: "Keybox", image: workPage.keybox.card },
    { slug: workPage.vessbook.slug, name: "Vessbook", image: workPage.vessbook.image },
    { slug: workPage.paybill.slug, name: "Pay Bill", image: workPage.paybill.title },
  ];

  return (
    <main className={`${styles.page} revamp-about`}>
      <PersonJsonLd />
      <OpenRoles />
      <div className={`container ${styles.wide}`}>
        <section className={styles.intro} aria-labelledby="about-title">
          <div>
            <p className={styles.kicker}>{intro.kicker}</p>
            <h1 id="about-title" className={styles.h1}>
              {intro.title} <span>{intro.subtitle}</span>
            </h1>
            <p className={styles.introLead}>{intro.lead}</p>
            <dl className={styles.introFacts}>
              {intro.facts.map((fact) => (
                <div key={fact.value}>
                  <dt>{fact.value}</dt>
                  <dd>{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.introPhoto}>
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 42vw"
              className={styles.introImage}
            />
          </div>
        </section>

        <div className={styles.chapters}>
          {chapters.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              className={`${styles.chapter} ${styles.rise}`}
              aria-labelledby={`${chapter.id}-title`}
            >
              <div className={styles.chapterPhoto}>
                <Image
                  src={chapter.image.src}
                  alt={chapter.image.alt}
                  fill
                  sizes="(max-width: 800px) 92vw, 560px"
                  className={styles.photo}
                  style={{ objectPosition: chapter.image.position }}
                />
              </div>
              <div className={styles.chapterText}>
                <p className={styles.label}>{chapter.label}</p>
                <h2 id={`${chapter.id}-title`} className={styles.title}>
                  {chapter.title}
                </h2>
                {chapter.text.map((paragraph) => (
                  <p key={paragraph.slice(0, 30)} className={styles.prose}>
                    {paragraph}
                  </p>
                ))}
                {"facts" in chapter ? (
                  <ul className={styles.facts}>
                    {chapter.facts.map((fact) => (
                      <li key={fact.value}>
                        <strong>{fact.value}</strong>
                        <span>{fact.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}

          <section id="building" className={`${styles.building} ${styles.rise}`} aria-labelledby="building-title">
            <div>
              <p className={styles.label}>{building.label}</p>
              <h2 id="building-title" className={styles.buildingTitle}>
                {building.title} <span>{building.subtitle}</span>
              </h2>
              <p className={styles.prose}>{building.text}</p>
              <Link className={`${styles.pill} ${styles.pillLight}`} href={building.cta.href}>
                {building.cta.label}
                <span aria-hidden>→</span>
              </Link>
            </div>
            <div className={styles.products}>
              {products.map((product) => (
                <Link key={product.slug} href={`/work/${product.slug}`} className={styles.product}>
                  <span className={styles.productPhoto}>
                    <Image
                      src={product.image.src}
                      alt={product.image.alt}
                      fill
                      sizes="(max-width: 800px) 92vw, 380px"
                      className={styles.photo}
                    />
                  </span>
                  <span className={styles.productName}>
                    {product.name}
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <section className={styles.beyond} aria-labelledby="beyond-title">
          <h2 id="beyond-title" className={styles.title}>
            {beyond.title}
          </h2>
          <ul>
            {beyond.items.map((item) => (
              <li key={item.title} className={styles.rise}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <details id="roles" suppressHydrationWarning className={`${styles.record} ${styles.rise}`}>
          <summary className={styles.recordSummary}>
            <span>
              {record.title} <span>{record.subtitle}</span>
            </span>
            <i aria-hidden />
          </summary>
          <ul className={styles.roles}>
            {roles.map((role) => (
              <li key={`${role.company}-${role.role}`} className={styles.role}>
                <span className={styles.roleLogo}>
                  {role.logo ? (
                    <Image
                      src={role.logo}
                      alt=""
                      width={72}
                      height={72}
                      className={styles.roleLogoImage}
                    />
                  ) : (
                    <b aria-hidden>{role.company.slice(0, 1)}</b>
                  )}
                </span>
                <div className={styles.roleText}>
                  <p className={styles.roleTitle}>{role.role}</p>
                  <p className={styles.roleMeta}>
                    {role.company}
                    {role.location ? ` · ${role.location}` : ""}
                  </p>
                  <p className={styles.roleSummary}>{role.summary}</p>
                </div>
                <p className={styles.rolePeriod}>{role.period}</p>
              </li>
            ))}
          </ul>
        </details>

        <section className={styles.end} aria-labelledby="end-title">
          <h2 id="end-title" className={styles.h1}>
            {close.title}
          </h2>
          <p className={styles.introLead}>
            {close.lead}
          </p>
          <div className={styles.endLinks}>
            <a
              className={styles.pill}
              href={whatsapp("Hi Navid, I read your story and I'd like to talk.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
              <span aria-hidden>↗</span>
            </a>
            {channels.map((channel) => (
              <a
                key={channel.label}
                className={`${styles.pill} ${styles.pillSoft}`}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
              >
                {channel.label}
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
