import Link from "next/link";
import styles from "./overview.module.css";

/** The button opens the project page and its click area covers the whole card. The web address sits on top, as its own link. */
export function Actions({ slug, name, url }: { slug: string; name: string; url?: string }) {
  return (
    <div className={styles.actions}>
      <Link className={styles.go} href={`/work/${slug}`} aria-label={`See the project: ${name}`}>
        See the project
        <span aria-hidden>→</span>
      </Link>
      {url ? (
        <a className={styles.url} href={url} target="_blank" rel="noreferrer">
          {url.replace("https://", "")}
          <span aria-hidden>&nbsp;↗</span>
        </a>
      ) : null}
    </div>
  );
}
