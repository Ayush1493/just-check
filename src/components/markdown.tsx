import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn, slugify } from "@/lib/utils";

/** Plain text of rendered markdown children (for heading anchors). */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

/** The "## " headings of a markdown document, for a table of contents. */
export function headingsOf(markdown: string) {
  return [...markdown.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text };
  });
}

/** Renders admin-authored Markdown. Raw HTML is not allowed (react-markdown default). */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div
      className={cn(
        "prose prose-lg max-w-none text-ink/80",
        "prose-headings:font-display prose-headings:tracking-tight prose-headings:text-ink",
        "prose-h2:mb-5 prose-h2:mt-14 prose-h2:scroll-mt-28 prose-h2:text-3xl prose-h2:font-bold",
        "prose-h3:scroll-mt-28 prose-h3:font-semibold",
        "prose-p:leading-[1.8] prose-li:my-1.5 prose-li:leading-[1.75] prose-li:marker:text-brand-500",
        "prose-strong:font-semibold prose-strong:text-ink",
        "prose-a:font-medium prose-a:text-brand-700 prose-a:decoration-brand-300 prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:decoration-brand-600",
        "prose-blockquote:border-l-4 prose-blockquote:border-zest prose-blockquote:bg-lavender/60 prose-blockquote:py-1 prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-ink/80",
        "prose-img:rounded-2xl prose-hr:border-brand-100 prose-code:text-brand-800",
        "prose-th:bg-lavender prose-th:px-4 prose-th:py-3 prose-th:text-left prose-th:text-sm prose-th:font-semibold prose-th:text-ink prose-td:px-4 prose-td:py-3 prose-td:text-base",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
          table: ({ children }) => (
            <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-brand-100">
              <table className="w-full border-collapse text-left text-[0.95rem] [&_td]:border-t [&_td]:border-brand-100 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_td]:text-ink/80 [&_th]:bg-lavender [&_th]:px-4 [&_th]:py-3 [&_th]:text-sm [&_th]:font-semibold [&_th]:text-ink">
                {children}
              </table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
