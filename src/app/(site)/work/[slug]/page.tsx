import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { workPage, workSlugs, workSummary, type Highlight } from "../content";
import styles from "../work.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => workSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const summary = workSummary(slug);
  if (!summary) return {};
  return {
    title: summary.name,
    description: `${summary.line} Work by Navid Rashid.`,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: summary.name, description: summary.line, url: `${site.url}/work/${slug}` },
  };
}

type Photo = { src: string; alt: string; width: number; height: number };

const ratio = (photo: Photo) => Math.min(1.8, Math.max(0.6, photo.width / photo.height));

const HALF = "(max-width: 800px) 90vw, 560px";

function Shot({ photo, sizes, className = "", first = false }: { photo: Photo; sizes: string; className?: string; first?: boolean }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading={first ? "eager" : "lazy"}
      className={`${styles.shot} ${className}`}
    />
  );
}

function Out({ href, label, className }: { href: string; label: string; className: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {label}
      <span aria-hidden>↗</span>
    </a>
  );
}

function Did({ items }: { items: readonly string[] }) {
  return (
    <div className={styles.did}>
      <h2 className={styles.didTitle}>What I did</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Highlights({ title, items }: { title: string; items: readonly Highlight[] }) {
  const pictured = items.filter((item) => item.image);
  const written = items.filter((item) => !item.image);
  return (
    <section className={styles.highlights}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {pictured.length > 0 ? (
        <div className={styles.pictured}>
          {pictured.map((item) => (
            <div key={item.title} className={styles.tile}>
              <div className={styles.tilePhoto}>
                <Image src={item.image!.src} alt={item.image!.alt} fill sizes={HALF} className={styles.tileImage} />
                {item.label ? <span>{item.label}</span> : null}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      ) : null}
      <div className={styles.written}>
        {written.map((item) => (
          <div key={item.title} className={styles.tile}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Keybox() {
  const { keybox } = workPage;
  return (
    <article className={`${styles.project}`}>
      <header>
        <h1 className={styles.nameBig}>
          {keybox.name}
        </h1>
        <p className={styles.headline}>{keybox.line}</p>
        <p className={styles.role}>
          <span>{keybox.role}</span>
          <span>{keybox.period}</span>
        </p>
      </header>

      <div className={styles.screens}>
        <Shot photo={keybox.map} sizes="(max-width: 1216px) 92vw, 1120px" className={styles.onWide} />
        <Shot photo={keybox.mapPhone} sizes="90vw" className={styles.onPhone} />
      </div>

      <div className={styles.body}>
        <div>
          <h2 className={styles.didTitle}>The problem</h2>
          <p className={styles.problem}>{keybox.problem}</p>
          <Out {...keybox.cta} className={`${styles.pill} ${styles.pillDark}`} />
        </div>
        <Did items={keybox.did} />
      </div>

      <Highlights title="What sets it apart" items={keybox.highlights} />

      <section className={styles.outcome}>
        <h2 className={styles.sectionTitle}>The result</h2>
        <ul className={styles.results}>
          {keybox.results.map((result) => (
            <li key={result.label}>
              <p className={styles.resultValue}>{result.value}</p>
              <p className={styles.statLabel}>{result.label}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function PayBill() {
  const { paybill } = workPage;
  return (
    <article className={`${styles.project} ${styles.game}`}>
      <header>
        <h1 className={styles.gameName}>
          {paybill.name} <span>{paybill.nameEnd}</span>
        </h1>
        <p className={styles.gameLine}>{paybill.line}</p>
        <p className={styles.role}>
          <span>{paybill.role}</span>
          <span>{paybill.period}</span>
        </p>
      </header>

      <div className={styles.screens}>
        <Shot first photo={paybill.title} sizes="(max-width: 1216px) 92vw, 1120px" className={styles.wideShot} />
      </div>

      <div className={styles.body}>
        <div>
          <h2 className={styles.didTitle}>The idea</h2>
          <p className={styles.problem}>{paybill.idea}</p>
          <Out {...paybill.cta} className={styles.slab} />
        </div>
        <Did items={paybill.did} />
      </div>

      <Highlights title="What sets it apart" items={paybill.highlights} />

      <section className={styles.outcome}>
        <h2 className={styles.sectionTitle}>The result</h2>
        <p>{paybill.outcome}</p>
      </section>
    </article>
  );
}

function Vessbook() {
  const { vessbook } = workPage;
  return (
    <article className={`${styles.project}`}>
      <header>
        <h1 className={styles.nameBig}>
          {vessbook.name}
        </h1>
        <p className={styles.headline}>{vessbook.line}</p>
        <p className={styles.role}>
          <span>{vessbook.role}</span>
          <span>{vessbook.period}</span>
        </p>
      </header>

      <div className={styles.screens}>
        <Shot first photo={vessbook.image} sizes="(max-width: 1216px) 92vw, 1120px" />
      </div>

      <div className={styles.body}>
        <div>
          <h2 className={styles.didTitle}>The problem</h2>
          <p className={styles.problem}>{vessbook.problem}</p>
          <Out {...vessbook.cta} className={`${styles.pill} ${styles.pillDark}`} />
        </div>
        <Did items={vessbook.did} />
      </div>

      <Highlights title="What sets it apart" items={vessbook.highlights} />

      <section className={styles.outcome}>
        <h2 className={styles.sectionTitle}>The result</h2>
        <p>{vessbook.outcome}</p>
      </section>
    </article>
  );
}

function Launch({ project }: { project: (typeof workPage.projects)[number] }) {
  return (
    <article className={styles.project}>
      <header>
        <p className={styles.meta}>
          {project.place} · {project.client}
        </p>
        <h1 className={styles.name}>
          {project.name}
        </h1>
        <p className={styles.headline}>{project.headline}</p>
        <p className={styles.role}>
          <span>{project.role}</span>
          <span>{project.period}</span>
        </p>
      </header>

      <div className={styles.content}>
      {project.photos.length > 0 ? (
        <div
          className={styles.media}
          style={{ "--cols": project.photos.length } as React.CSSProperties}
        >
          {project.photos.map((photo) => (
            <figure
              key={photo.src}
              className={styles.figure}
              style={{ "--ratio": ratio(photo) } as React.CSSProperties}
            >
              {/* Soft blurred copy fills the tile; the whole photo sits on top, uncropped. */}
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="20vw"
                className={styles.backdrop}
                aria-hidden
              />
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                loading="eager"
                className={styles.photo}
              />
            </figure>
          ))}
        </div>
      ) : null}

      <ul className={styles.stats}>
        {project.stats.map((stat) => (
          <li key={stat.value} className={styles.stat}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </li>
        ))}
      </ul>
      <Highlights title="What I did" items={project.highlights} />
      </div>
    </article>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { keybox, paybill, vessbook, projects } = workPage;
  const launch = projects.find((project) => project.id === slug);
  const next = workSlugs[(workSlugs.indexOf(slug as (typeof workSlugs)[number]) + 1) % workSlugs.length];

  let story: React.ReactNode = null;
  if (slug === keybox.slug) story = <Keybox />;
  else if (slug === paybill.slug) story = <PayBill />;
  else if (slug === vessbook.slug) story = <Vessbook />;
  else if (launch) story = <Launch project={launch} />;
  else notFound();

  return (
    <main className={styles.page} data-page="work">
      <div className={`container ${styles.wide}`}>
        <Link className={styles.back} href="/work">
          <span aria-hidden>←</span> All work
        </Link>
        {story}
        <Link className={styles.next} href={`/work/${next}`}>
          <span className={styles.nextLabel}>Next project</span>
          <span className={styles.nextName}>
            {workSummary(next)?.name}
            <span aria-hidden> →</span>
          </span>
        </Link>
      </div>
    </main>
  );
}
