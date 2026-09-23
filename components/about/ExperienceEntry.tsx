import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import type { ExperienceItem, ExperienceTag } from "@/content/experience";

const TAG_CLASSES =
  "inline-flex items-center gap-1 rounded-full border border-ink-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink";

/**
 * External tags use a plain `<a target="_blank">`. Internal tags use
 * next/link so navigating there and back stays client-side — a full
 * document navigation (plain `<a>`) gets bfcache-restored on browser
 * Back, which leaves `:hover` stuck on the card until the pointer moves.
 */
function TagLink({ tag }: { tag: ExperienceTag }) {
  if (tag.external) {
    return (
      <a href={tag.href} target="_blank" rel="noopener noreferrer" className={TAG_CLASSES}>
        {tag.label}
        <IconArrowUpRight size={10} className="shrink-0" />
      </a>
    );
  }

  return (
    <Link href={tag.href} className={TAG_CLASSES}>
      {tag.label}
    </Link>
  );
}

/**
 * One row (role / org / date range) in the About page's Experience list.
 * On hover/focus, expands below the role/org/date to reveal hyperlinked
 * tag pills, staggered in on top of the existing background highlight.
 */
export function ExperienceEntry({ role, org, start, end, tags }: ExperienceItem) {
  return (
    <li className="group border border-rule bg-raised px-4 py-3 transition-colors duration-150 hover:bg-support/15 focus-within:bg-support/15">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-sans font-medium text-ink">{role}</p>
          <p className="mt-0.5 text-sm text-ink-muted">{org}</p>
        </div>
        <p className="shrink-0 whitespace-nowrap font-mono text-xs uppercase tracking-wide text-ink-muted">
          {start} – {end}
        </p>
      </div>

      {tags && tags.length > 0 && (
        <div
          className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out
            group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100
            motion-reduce:transition-none"
        >
          <ul className="flex flex-wrap gap-2 overflow-hidden pt-3">
            {tags.map((tag, i) => (
              <li
                key={tag.label}
                className="translate-y-1 opacity-0 transition-[opacity,transform] duration-200 ease-out
                  group-hover:translate-y-0 group-hover:opacity-100
                  group-focus-within:translate-y-0 group-focus-within:opacity-100
                  motion-reduce:transition-none"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <TagLink tag={tag} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
