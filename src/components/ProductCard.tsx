import Image from "next/image";
import Link from "next/link";
import { collectionName, focusOf, type Product } from "@/content/site";

export function ProductCard({ product, preload = false }: { product: Product; preload?: boolean }) {
  const [first, second] = product.images;
  const tag = product.tags?.includes("new") ? "New" : product.tags?.includes("his-and-hers") ? "His & Hers" : null;
  return (
    <Link href={`/shop/${product.slug}`} className="card">
      <div className="card__media">
        {tag && <span className="card__tag">{tag}</span>}
        <Image src={first} alt={product.name} style={{ objectPosition: focusOf(first) }} fill sizes="(max-width: 560px) 78vw, (max-width: 900px) 50vw, 33vw" preload={preload} />
        {second && <Image src={second} alt="" style={{ objectPosition: focusOf(second) }} fill sizes="(max-width: 560px) 78vw, (max-width: 900px) 50vw, 33vw" />}
      </div>
      <div>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__meta">{collectionName(product.collection)}</p>
      </div>
    </Link>
  );
}
