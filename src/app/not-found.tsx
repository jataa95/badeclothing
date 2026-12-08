import { ArrowIcon } from "@/components/Icons";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound">
      <p className="eyebrow">404</p>
      <h1 className="h2">This page isn&apos;t in the collection.</h1>
      <Link href="/shop" className="btn btn--solid">
        Back to the shop <ArrowIcon />
      </Link>
    </div>
  );
}
