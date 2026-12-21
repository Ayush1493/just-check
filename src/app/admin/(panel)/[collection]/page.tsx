import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { collections, type CollectionKey } from "@/lib/admin/collections";
import { ContentManager } from "@/components/admin/content-manager";

export async function generateMetadata({ params }: PageProps<"/admin/[collection]">): Promise<Metadata> {
  const { collection } = await params;
  return { title: collections[collection as CollectionKey]?.label ?? "Admin" };
}

export default async function CollectionPage({ params }: PageProps<"/admin/[collection]">) {
  const { collection: key } = await params;
  const collection = collections[key as CollectionKey];
  if (!collection) notFound();

  const { db } = await requireAdmin();
  let query = db.from(collection.table).select("*");
  for (const o of collection.order) query = query.order(o.column, { ascending: o.ascending });
  const { data, error } = await query;

  return <ContentManager collection={collection} rows={(data as (Record<string, unknown> & { id: string })[]) ?? []} error={error?.message} />;
}
