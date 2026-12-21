import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { getPost, getPosts, getSettings } from "@/lib/data";
import { Markdown, headingsOf } from "@/components/markdown";
import { InquirySection } from "@/components/sections/inquiry-section";
import { LinkedinIcon, WhatsAppIcon } from "@/components/icons";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { absoluteUrl, digits, formatDate, jsonLd, whatsappLink } from "@/lib/utils";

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

function readingMinutes(markdown: string) {
  return Math.max(1, Math.round(markdown.split(/\s+/).filter(Boolean).length / 200));
}

async function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, settings, all] = await Promise.all([getPost(slug), getSettings(), getPosts()]);
  if (!post) notFound();

  // Related: posts sharing a tag first, then the most recent others.
  const others = all.filter((p) => p.slug !== post.slug);
  const shared = (p: (typeof others)[number]) => (p.tags ?? []).filter((t) => post.tags?.includes(t)).length;
  const related = [...others].sort((a, b) => shared(b) - shared(a)).slice(0, 3);

  const toc = headingsOf(post.content);
  const minutes = readingMinutes(post.content);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const author = post.author || settings.name;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo_description || post.excerpt,
    image: post.cover_url || undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { "@type": "Organization", name: author },
    publisher: { "@type": "Organization", name: settings.name, ...(settings.logoUrl ? { logo: { "@type": "ImageObject", url: settings.logoUrl } } : {}) },
    mainEntityOfPage: url,
  };

  const share = [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`, icon: <WhatsAppIcon className="h-4 w-4" /> },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, icon: <LinkedinIcon className="h-4 w-4" /> },
    { label: "Share on X", href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`, icon: <span className="text-sm font-bold leading-none">𝕏</span> },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <article>
        {/* Header */}
        <header className="container-x pb-12 pt-10 sm:pt-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
            <Link href="/blog" className="group inline-flex items-center gap-2 font-medium text-ink hover:text-brand-700">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Blog
            </Link>
            {post.tags?.[0] && (
              <>
                <span aria-hidden>/</span>
                <span>{post.tags[0]}</span>
              </>
            )}
          </nav>

          <h1 className="mt-8 max-w-5xl text-balance font-display text-[2.4rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
            {post.title}
          </h1>

          <div className="mt-10 grid gap-8 border-t border-ink/10 pt-8 lg:grid-cols-12">
            {post.excerpt && <p className="text-pretty text-lg leading-relaxed text-muted sm:text-xl lg:col-span-7">{post.excerpt}</p>}
            <dl className="grid grid-cols-3 gap-4 text-sm lg:col-span-4 lg:col-start-9">
              <div>
                <dt className="text-muted">Written by</dt>
                <dd className="mt-1 font-semibold text-ink">{author}</dd>
              </div>
              {post.published_at && (
                <div>
                  <dt className="text-muted">Published</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-muted">Reading time</dt>
                <dd className="mt-1 font-semibold text-ink">{minutes} min</dd>
              </div>
            </dl>
          </div>
        </header>

        {post.cover_url && (
          <div className="container-x">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-lavender">
              <Image src={post.cover_url} alt="" fill priority sizes="(min-width: 1320px) 1320px, 100vw" className="object-cover" />
            </div>
          </div>
        )}

        {/* Body: contents | article | help */}
        <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              {toc.length > 1 && (
                <nav aria-label="On this page">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">On this page</p>
                  <ol className="mt-4 space-y-1 border-l border-ink/10">
                    {toc.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-muted transition hover:border-brand-500 hover:text-ink">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <ShareRow share={share} className="mt-8" />
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-6">
            <Markdown>{post.content}</Markdown>

            {post.tags && post.tags.length > 0 && (
              <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-8">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full bg-lavender px-3.5 py-1.5 text-sm font-medium text-brand-800">
                    {t}
                  </span>
                ))}
              </div>
            )}
            <ShareRow share={share} className="mt-6 lg:hidden" />
          </div>

          <aside className="lg:col-span-3">
            <div className="sticky top-28 overflow-hidden rounded-[1.75rem] bg-night p-7 text-white">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgb(118_55_235/0.7),transparent)]" />
              <p className="relative text-xs font-semibold uppercase tracking-[0.14em] text-zest">Need a hand?</p>
              <p className="relative mt-3 font-display text-2xl font-bold leading-tight">
                Let&apos;s put this to work for <span className="accent text-zest">your</span> business.
              </p>
              <p className="relative mt-3 text-sm leading-relaxed text-white/65">Free consultation. We call you back within one business day.</p>
              <div className="relative mt-6 grid gap-2.5">
                <a href="#consultation" className="inline-flex items-center justify-center gap-2 rounded-full bg-zest px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-95 active:scale-[0.98]">
                  Get a free consultation <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappLink(settings.whatsapp, `Hi Advolv Media, I just read "${post.title}" and would like to talk.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
                </a>
                <a href={`tel:+${digits(settings.phone)}`} className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm text-white/70 transition hover:text-white">
                  <Phone className="h-4 w-4" /> {settings.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <InquirySection title="Ready to grow? Let's talk." />

      {related.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display-md">
                Keep <span className="accent">reading</span>
              </h2>
              <Link href="/blog" className="group hidden items-center gap-2 font-semibold text-ink hover:text-brand-700 sm:inline-flex">
                All articles <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-lavender">
                    {p.cover_url && (
                      <Image src={p.cover_url} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    )}
                  </div>
                  {p.tags?.[0] && <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">{p.tags[0]}</p>}
                  <h3 className="mt-2 text-balance font-display text-xl font-bold leading-snug text-ink transition group-hover:text-brand-700">{p.title}</h3>
                  {p.published_at && <p className="mt-2 text-sm text-muted">{formatDate(p.published_at)}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ShareRow({ share, className }: { share: { label: string; href: string; icon: ReactNode }[]; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <span className="mr-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Share</span>
      {share.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
