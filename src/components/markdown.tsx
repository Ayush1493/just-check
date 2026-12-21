import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

/** Renders admin-authored Markdown. Raw HTML is not allowed (react-markdown default). */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div
      className={cn(
        "prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-ink prose-p:text-ink/80 prose-a:text-brand-700 prose-a:font-medium prose-strong:text-ink prose-li:text-ink/80 prose-li:marker:text-brand-500 prose-blockquote:border-brand-400 prose-blockquote:text-ink/70 prose-img:rounded-2xl prose-hr:border-brand-100 prose-code:text-brand-800",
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
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
