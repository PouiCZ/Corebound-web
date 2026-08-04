import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryBadge, Panel } from "@/components/ui";
import { Divider } from "@/components/ornaments";
import { prisma } from "@/lib/prisma";
import { newsPage } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/news/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });

  if (!post) return { title: "Novinka nenalezena" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function NewsDetailPage(props: PageProps<"/news/[slug]">) {
  const { slug } = await props.params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });

  if (!post) notFound();

  const related = await prisma.newsPost.findMany({
    where: { id: { not: post.id } },
    orderBy: { publishedAt: "desc" },
    take: 2,
  });

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/news"
        className="cb-display text-xs uppercase tracking-[0.22em] text-mist hover:text-gold-300"
      >
        {newsPage.backLink}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CategoryBadge category={post.category} />
        <time
          dateTime={post.publishedAt.toISOString()}
          className="text-xs text-mist/70"
        >
          {post.publishedAt.toLocaleDateString("cs-CZ", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      </div>

      <h1 className="cb-display cb-gold-text mt-5 text-3xl font-bold leading-tight sm:text-5xl">
        {post.title}
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-parchment/90">
        {post.excerpt}
      </p>

      <Divider className="my-10" />

      <div className="space-y-5 text-[0.97rem] leading-[1.85] text-mist">
        {post.body
          .split("\n")
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, index) =>
            paragraph.startsWith("- ") ? (
              <p key={index} className="flex gap-3.5 text-parchment/90">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" />
                <span>{paragraph.slice(2)}</span>
              </p>
            ) : (
              <p key={index}>{paragraph}</p>
            ),
          )}
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-gold-500/15 pt-10">
          <h2 className="cb-eyebrow">{newsPage.relatedTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link key={item.id} href={`/news/${item.slug}`} className="group">
                <Panel className="cb-clip h-full p-6 transition-transform duration-300 group-hover:-translate-y-1">
                  <CategoryBadge category={item.category} />
                  <h3 className="cb-display mt-4 text-base font-bold text-gold-200 group-hover:text-gold-300">
                    {item.title}
                  </h3>
                </Panel>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
