import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { ChevronIcon } from "@/components/shared/icons";
import { ArticleProductFigure } from "@/components/articles/ArticleProductFigure";
import { getAllProducts, getCategoryBySlug } from "@/lib/catalog";
import { articlePath, getAllArticles, getArticleBySlug, safeDecodeSlug } from "@/lib/data/articles";
import type { Article } from "@/lib/types";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";

// Resolve each section's featured product (skipping any id that is no longer in the catalog).
function getArticleProducts(article: Article) {
  const products = getAllProducts();
  return article.sections.map((section) => {
    const product = section.productId ? products.find((item) => item.id === section.productId) : undefined;
    const category = product ? getCategoryBySlug(product.categorySlug) : undefined;
    return product && category ? { product, category } : null;
  });
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(safeDecodeSlug(slug));
  if (!article) return {};
  const firstProduct = getArticleProducts(article).find(Boolean)?.product;
  const coverImage = firstProduct?.images.find((image) => image.src === firstProduct.coverImage);
  return {
    title: { absolute: article.seoTitle },
    description: article.description,
    alternates: { canonical: articlePath(article.slug) },
    openGraph: {
      title: article.seoTitle,
      description: article.description,
      type: "article",
      url: articlePath(article.slug),
      ...(firstProduct && coverImage && {
        images: [{ url: coverImage.src, width: coverImage.width, height: coverImage.height, alt: firstProduct.title }],
      }),
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(safeDecodeSlug(slug));
  if (!article) notFound();

  const sectionProducts = getArticleProducts(article);
  const otherArticles = getAllArticles().filter((other) => other.slug !== article.slug);

  const breadcrumbItems = [
    { label: "בית", href: "/" },
    { label: "מאמרים", href: "/articles" },
    { label: article.title, href: articlePath(article.slug) },
  ];

  return (
    <Container className="py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleJsonLd(article, sectionProducts.flatMap((entry) => (entry ? [entry.product.coverImage] : [])))) }} />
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
          {article.sections.map((section, index) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-light tracking-tight text-brand-black">{section.heading}</h2>
              <div className="mt-4 space-y-5">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg leading-relaxed text-brand-gray-dark">
                    {paragraph}
                  </p>
                ))}
              </div>
              {sectionProducts[index] && (
                <ArticleProductFigure product={sectionProducts[index].product} category={sectionProducts[index].category} />
              )}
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
