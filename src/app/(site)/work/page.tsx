import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Actions } from "./actions";
import { workPage } from "./content";
import { MarketsIllustration } from "./markets-illustration";
import styles from "./overview.module.css";

const description =
  "Work by Navid Rashid: AI products, platforms, a game and three property launches. The problem, what I did and how it turned out.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work: built, launched and sold",
    description,
    url: `${site.url}/work`,
  },
};

/** A cut gem for the named awards, a star for the rankings. */
function Medal({ look }: { look: string }) {
  const gem = look === "diamond" || look === "emerald";
  return (
    <svg className={styles.medal} viewBox="0 0 64 64" aria-hidden>
      {gem ? (
        <>
          <path d="M16 10h32l12 16-28 30L4 26Z" fill="currentColor" opacity="0.28" />
          <path d="M16 10l8 16L32 10l8 16 8-16M4 26h56M24 26l8 30 8-30M16 10h32l12 16-28 30L4 26Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        </>
      ) : (
        <path d="M32 6l7.6 16.6 18 2.1-13.4 12.3 3.6 17.9L32 46l-15.8 8.9 3.6-17.9L6.4 24.7l18-2.1Z" fill="currentColor" />
      )}
    </svg>
  );
}

/** The overview: one picture, one line and one result per project. The full stories are in [slug]. */
export default function WorkPage() {
  const { hero, fan, built, keybox, paybill, tools, trading, vessbook, skills, sold, projects, record, experience, cta } = workPage;
  const [members] = keybox.results;

  return (
    <main className={styles.page} data-page="work">
      <div className={`container ${styles.wide}`}>
        <header className={styles.intro}>
          <div>
            <h1 className={styles.h1}>
              {hero.title} <span>{hero.subtitle}</span>
            </h1>
            <p className={styles.lead}>{hero.lead}</p>
          </div>
          {/* A taste of the work. Every picture appears again below with its own description. */}
          <div className={styles.fan} aria-hidden>
            {fan.map((src) => (
              <div key={src}>
                <Image src={src} alt="" fill preload sizes="(max-width: 800px) 46vw, 340px" className={styles.cover} />
              </div>
            ))}
          </div>
        </header>

        <section id={built.id} className={styles.part} aria-labelledby="built-title">
          <h2 id="built-title" className={styles.h2}>
            {built.title}
          </h2>

          <div className={styles.grid}>
            <article className={`${styles.card} ${styles.open} ${styles.feature}`}>
              <div className={styles.featureText}>
                <div>
                  <h3 className={styles.nameBig}>{keybox.name}</h3>
                  <p className={styles.line}>{keybox.line}</p>
                </div>
                <div>
                  <p className={styles.value}>{members.value}</p>
                  <p className={styles.label}>{members.label}</p>
                  <Actions slug={keybox.slug} name={keybox.name} url={keybox.cta.href} />
                </div>
              </div>
              <div className={styles.featurePhoto}>
                <Image
                  src={keybox.card.src}
                  alt={keybox.card.alt}
                  fill
                  preload
                  sizes="(max-width: 800px) 92vw, 760px"
                  className={styles.cover}
                />
              </div>
            </article>

            <article className={`${styles.card} ${styles.open} ${styles.game}`}>
              <div className={styles.photo}>
                <Image src={paybill.title.src} alt={paybill.title.alt} fill sizes="(max-width: 800px) 92vw, 600px" className={styles.cover} />
              </div>
              <div className={styles.text}>
                <h3 className={styles.name}>
                  {paybill.name} {paybill.nameEnd}
                </h3>
                <p className={styles.line}>{paybill.line}</p>
                <Actions slug={paybill.slug} name={paybill.nameEnd} url={paybill.cta.href} />
              </div>
            </article>

            <article className={`${styles.card} ${styles.open}`}>
              <div className={styles.photo}>
                <Image src={vessbook.image.src} alt={vessbook.image.alt} fill sizes="(max-width: 800px) 92vw, 600px" className={styles.cover} />
              </div>
              <div className={styles.text}>
                <h3 className={styles.name}>{vessbook.name}</h3>
                <p className={styles.line}>{vessbook.line}</p>
                <Actions slug={vessbook.slug} name={vessbook.name} url={vessbook.cta.href} />
              </div>
            </article>

            <article className={`${styles.card} ${styles.slim}`}>
              <div className={styles.slimText}>
                <h3 className={styles.nameSmall}>{tools.name}</h3>
                <p className={styles.line}>{tools.line}</p>
                <p className={styles.small}>{tools.did}</p>
                <span className={styles.tag}>{tools.tag}</span>
              </div>
              <figure className={styles.slimPhoto}>
                <Image src={tools.image.src} alt={tools.image.alt} fill sizes="260px" className={styles.corner} />
              </figure>
            </article>

            <article className={`${styles.card} ${styles.slim}`}>
              <div className={styles.slimText}>
                <h3 className={styles.nameSmall}>{trading.name}</h3>
                <p className={styles.line}>{trading.line}</p>
                <p className={styles.small}>{trading.did}</p>
                <span className={styles.tag}>{trading.tag}</span>
              </div>
              <figure className={styles.slimPhoto}>
                <MarketsIllustration label={trading.alt} className={styles.drawing} />
              </figure>
            </article>
          </div>
        </section>

        <section id={sold.id} className={styles.part} aria-labelledby="sold-title">
          <h2 id="sold-title" className={styles.h2}>
            {sold.title} <span>{sold.subtitle}</span>
          </h2>
          <div className={styles.launches}>
            {projects.map((project) => (
              <article key={project.id} className={`${styles.card} ${styles.open} ${styles.launch}`}>
                <div className={styles.launchPhoto}>
                  <Image
                    src={project.photos[0].src}
                    alt={project.photos[0].alt}
                    fill
                    sizes="(max-width: 800px) 40vw, 400px"
                    className={styles.cover}
                  />
                </div>
                <div className={styles.text}>
                  <h3 className={styles.nameSmall}>{project.name}</h3>
                  <p className={styles.small}>
                    {project.id === "jw-marriott" ? `${project.role} · ` : ""}
                    {project.place}
                  </p>
                  <p className={styles.launchValue}>{project.card.value}</p>
                  <p className={styles.label}>{project.card.label}</p>
                  <Actions slug={project.id} name={project.name} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id={record.id} className={styles.part} aria-labelledby="awards-title">
          <h2 id="awards-title" className={styles.h2}>
            {record.title} <span>{record.subtitle}</span>
          </h2>
          <ul className={styles.awards}>
            {record.items.map((item) => (
              <li key={item.value} className={styles[item.look]}>
                <Medal look={item.look} />
                <div>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id={skills.id} className={styles.part} aria-labelledby="skills-title">
          <h2 id="skills-title" className={styles.h2}>
            {skills.title} <span>{skills.subtitle}</span>
          </h2>
          <div className={styles.toolbox}>
            {skills.groups.map((group) => (
              <div key={group.name} className={`${styles.toolGroup} ${styles[group.size]}`}>
                <h3>{group.name}</h3>
                <ul>
                  {group.tools.map((tool) => (
                    <li key={tool.name}>
                      {"icon" in tool ? (
                        <svg width="20" height="20" aria-hidden>
                          <use href={`/images/work/tools.svg#${tool.icon}`} />
                        </svg>
                      ) : null}
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.experience} aria-labelledby="experience-title">
          <div>
            <h2 id="experience-title">{experience.title}</h2>
            <p>{experience.line}</p>
          </div>
          {/* A full page load on purpose: the About page unfolds the list when it opens at this address. */}
          <a href={experience.href}>
            {experience.label}
            <span aria-hidden>→</span>
          </a>
        </section>

        <section className={styles.final} aria-labelledby="final-title">
          <div className={styles.finalText}>
            <h2 id="final-title" className={styles.finalTitle}>
              {cta.title}
            </h2>
            <p className={styles.finalLine}>{cta.line}</p>
            <div className={styles.finalLinks}>
              <Link className={styles.pill} href={cta.href}>
                {cta.label}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className={styles.finalPhoto}>
            <Image
              src={cta.portrait.src}
              alt={cta.portrait.alt}
              width={cta.portrait.width}
              height={cta.portrait.height}
              sizes="(max-width: 800px) 300px, 400px"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
