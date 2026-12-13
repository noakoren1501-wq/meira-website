import Link from "next/link";
import type { Category, Product } from "@/lib/types";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Price } from "@/components/shared/Price";

// An artwork shown inside an article; the image and the caption both link to the product page.
export function ArticleProductFigure({ product, category }: { product: Product; category: Category }) {
  const href = `/${product.categorySlug}/${product.slug}`;
  const coverImage = product.images.find((image) => image.src === product.coverImage);
  // Inside an article each artwork keeps its own proportions (no extra padding around landscape pieces).
  const aspectRatio = coverImage ? `${coverImage.width} / ${coverImage.height}` : undefined;

  return (
    <figure className="mx-auto mt-8 w-full max-w-xs sm:max-w-sm">
      <Link href={href} className="group block" aria-label={`לצפייה ביצירה: ${product.title}`}>
        <ZoomImage
          src={product.coverImage}
          alt={`${product.title} – ${category.title} בעבודת יד מאת מאירה קורן`}
          sizes="(min-width: 640px) 384px, 320px"
          aspectRatio={aspectRatio}
        />
      </Link>
      <figcaption className="mt-3 text-center">
        <Link href={href} className="block text-base font-light text-brand-black transition-opacity hover:opacity-60">
          {product.title}
        </Link>
        <Price product={product} className="mt-1 text-sm text-brand-gray-dark" />
      </figcaption>
    </figure>
  );
}
