import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";

type Props = { params: Promise<{ locale: string }> };

type Section = {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    robots: { index: false },
    alternates: { canonical: "/polityka-prywatnosci" },
  };
}

/**
 * TODO — HAVE A LAWYER REVIEW BEFORE LAUNCH.
 *
 * The text follows the GDPR Art. 13 information duties and the ePrivacy
 * cookie rules, but the retention periods, the processor list (email
 * provider, accounting) and the legal form of the controller are the firm's
 * facts to confirm. The cookie details live on the cookie policy page
 * (polityka-cookies); this page only points to it.
 */
export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");

  const sections = t.raw("sections") as Section[];
  const cookieParagraphs = t.raw("cookies.paragraphs") as string[];

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14">
      <h1 className="text-title">{t("title")}</h1>
      <p className="mt-3 text-sm text-muted">{t("updated")}</p>
      <p className="mt-6 leading-relaxed text-muted">{t("intro")}</p>

      <div className="mt-10 space-y-10 leading-relaxed text-ink">
        <section>
          <h2 className="text-xl">{t("administrator.heading")}</h2>
          <p className="mt-3 text-muted">
            {t("administrator.body", {
              entity: site.legal.entity,
              street: site.contact.street,
              postcode: site.contact.postcode,
              city: site.contact.city,
              nip: site.legal.nip,
              regon: site.legal.regon,
              email: site.contact.email,
            })}
          </p>
        </section>

        {sections.map((section) => (
          <PolicySection key={section.id} section={section} />
        ))}

        <section id="cookies">
          <h2 className="text-xl">{t("cookies.heading")}</h2>
          {cookieParagraphs.map((p) => (
            <p key={p} className="mt-3 text-muted">
              {p}
            </p>
          ))}
          <p className="mt-3">
            <Link
              href="/polityka-cookies"
              className="text-burgundy underline underline-offset-4"
            >
              {t("cookies.link")}
            </Link>
          </p>
        </section>

        <PolicySection
          section={{
            id: "changes",
            heading: t("changes.heading"),
            paragraphs: [t("changes.body")],
          }}
        />
      </div>
    </div>
  );
}

function PolicySection({ section }: { section: Section }) {
  return (
    <section id={section.id}>
      <h2 className="text-xl">{section.heading}</h2>
      {section.paragraphs?.map((p) => (
        <p key={p} className="mt-3 text-muted">
          {p}
        </p>
      ))}
      {section.items && (
        <ul className="mt-4 space-y-2">
          {section.items.map((item) => (
            <li key={item} className="border-l-2 border-beige pl-4 text-muted">
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
