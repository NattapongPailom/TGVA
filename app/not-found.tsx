import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ActionLink } from "@/components/ui/ActionLink";
import { notFound } from "@/content/site";

/**
 * Next.js adds its own `noindex` to this page. `robots: null` drops the
 * layout's `index, follow`, so that `noindex` is the page's only robots tag.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: null,
};

/**
 * Any address the site does not have. It wears the same header and footer as
 * every other page and borrows the Events page's empty-state layout, so a
 * mistyped link still lands somewhere that is plainly TGVA, with a way on.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="tgva-gutter min-h-[62svh] bg-white">
        <section className="tgva-soon" aria-labelledby="not-found-title">
          <p className="tgva-soon-eyebrow">{notFound.eyebrow}</p>
          <h1 id="not-found-title" className="tgva-soon-title">
            {notFound.heading}
          </h1>
          <p className="tgva-soon-body">{notFound.body}</p>

          <div className="tgva-soon-actions">
            {notFound.actions.map((action) => (
              <ActionLink key={action.label} href={action.href} variant={action.variant}>
                {action.label}
              </ActionLink>
            ))}
          </div>
        </section>
      </main>

      {/* No Join Us above it here, so nothing for the footer to stick behind. */}
      <SiteFooter sticky={false} />
    </>
  );
}
