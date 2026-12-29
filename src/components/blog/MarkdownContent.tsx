"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// Full markdown renderer for article bodies. Replaces the previous inline
// markdown-lite parser (split-on-blank-line + prefix checks) which only
// handled `## `/`### ` headings, `- ` bullets and paragraphs. This renders
// the complete GFM surface: tables, fenced code blocks, images, inline
// links, nested lists, blockquotes, inline code and horizontal rules, while
// keeping the site's dark-tech visual language.
const components: Components = {
  h2: ({ children }) => (
    <h2 className="font-bold text-xl text-white/70 mt-10 mb-4">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-bold text-lg text-white/60 mt-8 mb-3">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="font-bold text-base text-white/60 mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-white/40 leading-relaxed my-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2 list-none pl-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 space-y-1 list-decimal pl-5 text-white/40 text-sm">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="relative pl-5 text-white/40 text-sm leading-relaxed before:absolute before:left-0 before:top-0 before:text-[#00D4FF]/40 before:content-['+']">
      {children}
    </li>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-[#00D4FF] no-underline hover:underline">
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="text-white/60 font-bold">{children}</strong>
  ),
  em: ({ children }) => <em>{children}</em>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-[#00D4FF]/40 pl-4 my-6 text-white/50 italic">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="bg-white/[0.06] px-1.5 py-0.5 rounded text-[13px] font-mono text-[#00D4FF]/80">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-white/[0.04] border border-white/10 rounded p-4 overflow-x-auto my-6 text-sm font-mono text-white/70 [&_code]:bg-transparent [&_code]:px-0 [&_code]:py-0 [&_code]:text-white/70">
      {children}
    </pre>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || "100UAV technical engineering diagram"}
      loading="lazy"
      className="rounded border border-white/10 my-6 max-w-full h-auto"
    />
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-white/10">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="text-left font-bold text-white/60 px-3 py-2">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 text-white/40 border-b border-white/5">
      {children}
    </td>
  ),
  hr: () => <hr className="border-white/10 my-8" />,
};

export default function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose prose-invert prose-headings:text-white/80 prose-headings:font-bold prose-p:text-white/40 prose-p:leading-relaxed prose-li:text-white/40 prose-strong:text-white/60 prose-a:text-[#00D4FF] prose-a:no-underline hover:prose-a:underline max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
