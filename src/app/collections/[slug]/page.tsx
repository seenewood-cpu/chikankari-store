import { collections } from "@/lib/data";
import CollectionPageClient from "./CollectionPageClient";

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CollectionPageClient slug={slug} />;
}
