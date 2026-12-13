import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SlideUp } from "@/components/shared/SlideUp";
import { ChevronIcon } from "@/components/shared/icons";
import { articlePath, getAllArticles } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "מאמרים",
  description:
    "מאמרים והשראה לעיצוב הבית מאת מאירה קורן: שלטים מעוצבים, תמונות מיוחדות, פריטי נוי בעבודת יד ורעיונות למתנות.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="השראה"
        title="מאמרים"
        subtitle="רעיונות, טיפים והשראה לעיצוב הבית עם יצירות בעבודת יד."
        as="h1"
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {articles.map((article, index) => (
          <SlideUp key={article.slug} delay={(index % 2) * 0.08}>
            <Link
              href={articlePath(article.slug)}
              className="group flex h-full flex-col rounded-2xl border border-brand-gray p-8 transition-colors duration-300 hover:border-brand-black"
            >
              <h2 className="text-xl font-light leading-snug text-balance text-brand-black sm:text-2xl">
                {article.title}
              </h2>
              <p className="mt-4 flex-1 text-base leading-relaxed text-brand-gray-dark">{article.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-black">
                לקריאת המאמר
                <ChevronIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </span>
            </Link>
          </SlideUp>
        ))}
      </div>
    </Container>
  );
}
