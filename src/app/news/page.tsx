import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBadge, PageHeader, Panel, Section } from "@/components/ui";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Novinky",
  description:
    "Patch noty, eventy a oznámení ze serveru Corebound – kronika rozlomeného jádra.",
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const posts = await prisma.newsPost.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <PageHeader
        eyebrow="Z kroniky"
        title="Novinky"
        description="Co se ve světě Corebound děje, co se chystá a co jsme právě opravili."
      />

      <Section className="pt-4">
        {posts.length === 0 ? (
          <Panel className="cb-clip mx-auto max-w-lg p-12 text-center">
            <p className="cb-display text-lg font-bold text-gold-200">
              Kronika je zatím prázdná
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
