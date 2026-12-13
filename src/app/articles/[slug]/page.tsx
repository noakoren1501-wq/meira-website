import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { ChevronIcon } from "@/components/shared/icons";
import { articlePath, getAllArticles, getArticleBySlug, safeDecodeSlug } from "@/lib/data/articles";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(safeDecodeSlug(slug));
  if (!article) return {};
  return {
    title: { absolute: article.seoTitle },
    description: article.description,
    alternates: { canonical: articlePath(article.slug) },
    openGraph: {
      title: article.seoTitle,
      description: article.description,
      type: "article",
      url: articlePath(article.slug),
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(safeDecodeSlug(slug));
  if (!article) notFound();

  const otherArticles = getAllArticles().filter((other) => other.slug !== article.slug);

  const breadcrumbItems = [
    { label: "בית", href: "/" },
    { label: "מאמרים", href: "/articles" },
    { label: article.title, href: articlePath(article.slug) },
  ];

  return (
    <Container className="py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleJsonLd(article)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)) }}
      />
      <article className="mx-auto max-w-3xl">
        <Breadcrumbs items={breadcrumbItems} />
        <header>
          <Eyebrow className="mb-3">מאמר</Eyebrow>
          <h1 className="text-3xl font-light leading-tight tracking-tight text-balance text-brand-black sm:text-4xl">
            {article.title}
          </h1>
        </header>

        <div className="mt-12 space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-light tracking-tight text-brand-black">{section.heading}</h2>
              <div className="mt-4 space-y-5">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg leading-relaxed text-brand-gray-dark">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-16 rounded-2xl bg-brand-gray/40 p-8 sm:p-10" aria-labelledby="related-links-heading">
          <h2 id="related-links-heading" className="text-2xl font-light tracking-tight text-brand-black">
            להמשך השראה – קישורים ליצירות באתר
          </h2>
          <p className="mt-3 text-base text-brand-gray-dark">מוזמנים להכיר את הקטגוריות והיצירות של מאירה קורן:</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {article.relatedLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-black bg-brand-white px-6 py-3 text-sm font-medium text-brand-black transition-colors duration-300 hover:bg-brand-black hover:text-brand-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      <section className="mx-auto mt-20 max-w-3xl border-t border-brand-gray pt-12" aria-labelledby="more-articles-heading">
        <h2 id="more-articles-heading" className="text-2xl font-light tracking-tight text-brand-black">
          מאמרים נוספים
        </h2>
        <ul className="mt-6 divide-y divide-brand-gray">
          {otherArticles.map((other) => (
            <li key={other.slug}>
              <Link
                href={articlePath(other.slug)}
                className="group flex items-center justify-between gap-4 py-4 text-base text-brand-black transition-opacity hover:opacity-60"
              >
                {other.title}
                <ChevronIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
