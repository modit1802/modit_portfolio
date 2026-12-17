import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container not-found">
      <span className="detail-label">404 / NOT FOUND</span>
      <h1>This page doesn&apos;t exist.</h1>
      <p>The page may have moved, or the link may be incorrect.</p>
      <Link href="/" className="button button-primary"><ArrowLeft size={15} /> Back to home</Link>
    </section>
  );
}
