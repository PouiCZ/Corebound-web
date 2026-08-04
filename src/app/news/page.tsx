import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBadge, PageHeader, Panel, Section } from "@/components/ui";
import { prisma } from "@/lib/prisma";
import { newsPage } from "@/lib/site-config";

export const metadata: Metadata = {
  title: newsPage.title,
  description: newsPage.description,
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const posts = await prisma.newsPost.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <PageHeader
        eyebrow={newsPage.eyebrow}
        title={newsPage.title}
        description={newsPage.description}
      />

      <Section className="pt-4">
        {posts.length === 0 ? (
          <Panel className="cb-clip mx-auto max-w-lg p-12 text-center">
            <p className="cb-display text-lg font-bold text-gold-200">
              {newsPage.emptyTitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Naplň databázi příkazem{" "}
              <code className="text-gold-400">npm run db:seed</code>, nebo přidej
              první zápis do tabulky <code className="text-gold-400">NewsPost</code>.
            </p>
          </Panel>
        ) : (
          <div className="mx-auto max-w-4xl space-y-4">
            {posts.map((post) => (
              <Link key={post.id} href={`/news/${post.slug}`} className="group block">
                <Panel className="cb-clip p-8 transition-transform duration-300 group-hover:-translate-x-1">
                  <div className="flex flex-wrap items-center gap-3">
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

                  <h2 className="cb-display mt-5 text-2xl font-bold text-gold-200 transition-colors group-hover:text-gold-300">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {post.excerpt}
                  </p>
                  <span className="cb-display mt-6 inline-block text-xs uppercase tracking-[0.22em] text-gold-400">
                    Číst dál →
                  </span>
                </Panel>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
