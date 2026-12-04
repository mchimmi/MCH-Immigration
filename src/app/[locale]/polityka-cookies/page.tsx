import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { CookieSettingsButton } from "@/components/cookie-banner";

type Props = { params: Promise<{ locale: string }> };

type Category = { title: string; body: string };

// Browser vendors' own help pages; they redirect to the visitor's language.
const browserGuides = [
  { name: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
  {
    name: "Mozilla Firefox",
    url: "https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox",
  },
  {
    name: "Safari",
    url: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac",
  },
  {
    name: "Microsoft Edge",
    url: "https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cookiePolicy" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false },
    alternates: { canonical: "/polityka-cookies" },
  };
}

/**
 * TODO — HAVE A LAWYER REVIEW BEFORE LAUNCH (with the privacy policy).
 *
 * The categories are described in plain words, without individual cookie
 * names. Keep them true to what the site actually sets: src/lib/consent.ts
 * (mch_consent), next-intl's locale cookie (NEXT_LOCALE) and the Google
 * Calendar embed in src/components/booking-embed.tsx. When a new optional
 * category is added, bump CONSENT_VERSION as well.
 */
export default async function CookiePolicyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cookiePolicy");

  const categories = [
    { ...(t.raw("types.necessary") as Category), required: true },
    { ...(t.raw("types.embedded") as Category), required: false },
  ];

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14">
      <h1 className="text-title">{t("title")}</h1>
      <p className="mt-3 text-sm text-muted">{t("updated")}</p>
      <p className="mt-6 leading-relaxed text-muted">{t("intro")}</p>

      <aside className="mt-8 rounded-2xl border border-burgundy/30 bg-beige-pale p-6">
        <h2 className="font-display text-lg text-burgundy-deep">{t("glance.heading")}</h2>
        <ul className="mt-3 space-y-2 leading-relaxed text-ink">
          {(t.raw("glance.items") as string[]).map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-burgundy" />
              {item}
            </li>
          ))}
        </ul>
      </aside>

      <div className="mt-12 divide-y divide-rule border-y border-rule leading-relaxed">
        <Question id="what" heading={t("what.heading")}>
          <Paragraphs items={t.raw("what.paragraphs") as string[]} />
        </Question>

        <Question id="uses" heading={t("uses.heading")}>
          <Paragraphs items={t.raw("uses.paragraphs") as string[]} />
          <ul className="mt-4 space-y-2">
            {(t.raw("uses.items") as string[]).map((item) => (
              <li key={item} className="border-l-2 border-beige pl-4 text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Question>

        <Question id="advertising" heading={t("advertising.heading")}>
          <Paragraphs items={t.raw("advertising.paragraphs") as string[]} />
        </Question>

        <Question id="types" heading={t("types.heading")}>
          <p className="mt-3 text-muted">{t("types.intro")}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {categories.map((category) => (
              <div key={category.title} className="rounded-xl border border-rule p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-base font-medium text-ink">{category.title}</h3>
                  <span
                    className={
                      category.required
                        ? "rounded-full bg-beige-pale px-3 py-0.5 text-xs text-ink"
                        : "rounded-full border border-burgundy/40 px-3 py-0.5 text-xs text-burgundy"
                    }
                  >
                    {category.required ? t("types.alwaysOn") : t("types.withConsent")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{category.body}</p>
              </div>
            ))}
          </div>
        </Question>

        <Question id="manage" heading={t("manage.heading")}>
          <Paragraphs items={t.raw("manage.paragraphs") as string[]} />

          <p className="mt-6">
            <span className="inline-block rounded-lg border border-burgundy px-5 py-2.5 text-sm font-medium text-burgundy hover:bg-beige-pale">
              <CookieSettingsButton label={t("manage.settingsButton")} />
            </span>
          </p>

          <h3 className="mt-8 text-base font-medium text-ink">{t("manage.browsersHeading")}</h3>
          <p className="mt-2 text-muted">{t("manage.browsersIntro")}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {browserGuides.map((browser) => (
              <li key={browser.name}>
                <a
                  href={browser.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-rule px-4 py-2.5 text-sm text-ink hover:border-burgundy hover:text-burgundy"
                >
                  {browser.name} →
                </a>
              </li>
            ))}
          </ul>
        </Question>

        <Question id="contact" heading={t("contact.heading")}>
          <p className="mt-3 text-muted">
            {t("contact.body", {
              entity: site.legal.entity,
              street: site.contact.street,
              postcode: site.contact.postcode,
              city: site.contact.city,
              email: site.contact.email,
            })}
          </p>
          <p className="mt-3">
            <Link
              href="/polityka-prywatnosci"
              className="text-burgundy underline underline-offset-4"
            >
              {t("contact.privacyLink")}
            </Link>
          </p>
        </Question>

        <Question id="changes" heading={t("changes.heading")}>
          <p className="mt-3 text-muted">{t("changes.body")}</p>
        </Question>
      </div>
    </div>
  );
}

/** One expandable question, styled like the FAQ on the home page. */
function Question({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <details id={id} className="group scroll-mt-24 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-burgundy-deep">
        <h2 className="text-lg">{heading}</h2>
        <span
          aria-hidden="true"
          className="shrink-0 text-burgundy-soft group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="max-w-2xl pb-1">{children}</div>
    </details>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => (
    <p key={p} className="mt-3 text-muted">
      {p}
    </p>
  ));
}
