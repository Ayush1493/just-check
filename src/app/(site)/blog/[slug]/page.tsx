import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import { getPost, getPosts, getSettings } from "@/lib/data";
import { services } from "@/lib/content/services";
import { Markdown } from "@/components/markdown";
import { CtaBand } from "@/components/sections/cta-band";
import { QuickInquiryForm } from "@/components/forms/quick-inquiry-form";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { absoluteUrl, formatDate, jsonLd } from "@/lib/utils";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found" };
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt || undefined;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.published_at ?? undefined,
      images: post.cover_url ? [post.cover_url] : undefined,
    },
  };
}

export default function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PostContent params={props.params} />
    </Suspense>
  );
}

async function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, settings, all] = await Promise.all([getPost(slug), getSettings(), getPosts(4)]);
  if (!post) notFound();
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo_description || post.excerpt,
    image: post.cover_url || undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { "@type": post.author ? "Person" : "Organization", name: post.author || settings.name },
    publisher: { "@type": "Organization", name: settings.name, ...(settings.logoUrl ? { logo: { "@type": "ImageObject", url: settings.logoUrl } } : {}) },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <article>
        <header className="bg-gradient-to-b from-lavender to-white">
          <div className="container-x max-w-4xl pb-10 pt-10 sm:pt-14">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="eyebrow">
                    {t}
                  </span>
                ))}
              </div>
            )}
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
            {post.excerpt && <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>}
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-muted">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" /> {post.author || settings.name}
              </span>
              {post.published_at && (
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" /> {formatDate(post.published_at)}
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="container-x grid max-w-6xl gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {post.cover_url && (
              <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl shadow-lift">
                <Image src={post.cover_url} alt={post.title} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
              </div>
            )}
            <Markdown>{post.content}</Markdown>
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="card sticky top-24 p-6">
              <h2 className="text-lg font-bold">Let&apos;s grow your business</h2>
              <p className="mb-5 mt-1 text-sm text-muted">Get a free consultation from our team.</p>
              <QuickInquiryForm idPrefix="blog" compact />
            </div>
            <div className="card p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Our services</h2>
              <ul className="mt-3 space-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-sm font-medium text-ink hover:text-brand-700">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-lavender py-16">
          <div className="container-x">
            <h2 className="text-2xl font-bold">Keep reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="card group p-6 transition hover:shadow-lift">
                  <h3 className="font-bold leading-snug group-hover:text-brand-700">{p.title}</h3>
                  {p.excerpt && <p className="mt-2 line-clamp-2 text-sm text-muted">{p.excerpt}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
