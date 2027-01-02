import Image from "next/image";
import Link from "next/link";
import styles from "./revamp.module.css";
import { Actions } from "./work/actions";
import { workPage } from "./work/content";
import cards from "./work/overview.module.css";

/** The Work page in miniature: same pictures, words and cards, four projects, no numbers. */
export function WorkPreview() {
  const { hero, keybox, paybill, vessbook, tools, projects } = workPage;
  const jw = projects.find((project) => project.id === "jw-marriott")!;
  const small = [
    { slug: paybill.slug, name: `${paybill.name} ${paybill.nameEnd}`, line: paybill.line, image: paybill.title, look: cards.game },
    { slug: vessbook.slug, name: vessbook.name, line: vessbook.line, image: vessbook.image, look: "" },
    { slug: jw.id, name: jw.name, line: `${jw.role} for ${jw.headline.replace(/^The/, "the")}`, image: jw.photos[0], look: "" },
  ];

  const unseen = projects.filter((project) => project.id !== "jw-marriott").map((project) => project.photos[0]);
  const more = [unseen[0], tools.image, unseen[1]];

  return (
    <section id="work" className={`${styles.block} ${styles.light} ${styles.work}`} aria-labelledby="work-title">
      <div className={`container ${styles.wide}`}>
        <h2 id="work-title" className={styles.title}>
          {hero.title} <span>{hero.subtitle}</span>
        </h2>

        <div className={styles.workGrid}>
          <article className={`${cards.card} ${cards.open} ${cards.feature}`}>
            <div className={cards.featureText}>
              <div>
                <h3 className={cards.nameBig}>{keybox.name}</h3>
                <p className={cards.line}>{keybox.line}</p>
              </div>
              <Actions slug={keybox.slug} name={keybox.name} />
            </div>
            <div className={cards.featurePhoto}>
              <Image
                src={keybox.card.src}
                alt={keybox.card.alt}
                fill
                loading="eager"
                sizes="(max-width: 800px) 92vw, 760px"
                className={cards.cover}
              />
            </div>
          </article>

          {small.map((project) => (
            <article key={project.slug} className={`${cards.card} ${cards.open} ${project.look}`}>
              <div className={cards.photo}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 800px) 92vw, 400px"
                  className={cards.cover}
                />
              </div>
              <div className={cards.text}>
                <h3 className={cards.nameSmall}>{project.name}</h3>
                <p className={`${cards.line} ${styles.workLine}`}>{project.line}</p>
                <Actions slug={project.slug} name={project.name} />
              </div>
            </article>
          ))}
        </div>

        {/* Everything the cards above leave out, so there's a reason to open the Work page too. */}
        <Link className={styles.workMore} href="/work">
          <span className={styles.workMoreText}>
            <span className={styles.workMoreTitle}>That&apos;s only half of it.</span>
            <span className={styles.workMoreLine}>
              The rest is better seen than explained.
            </span>
            <span className={`${styles.pill} ${styles.pillLight}`}>
              See all work
              <span aria-hidden>→</span>
            </span>
          </span>
          <span className={styles.workMorePhotos} aria-hidden>
            {more.map((photo) => (
              <span key={photo.src}>
                <Image src={photo.src} alt="" fill sizes="(max-width: 800px) 45vw, 260px" className={cards.cover} />
              </span>
            ))}
          </span>
        </Link>
      </div>
    </section>
  );
}
