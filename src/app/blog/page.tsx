import { getPortfolioData } from "@/lib/portfolioService";
import { BlogPageClient } from "./BlogPageClient";
import Link from "next/link";

export const metadata = {
  title: "Blog & Artikel - Portfolio",
  description: "Kumpulan artikel, tutorial, dan pemikiran seputar web development dan teknologi",
};

export default async function BlogPage() {
  const data = await getPortfolioData();
  const posts = data.blogs || [];

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <header className="border-b border-[var(--line)]">
        <div className="shell py-16 md:py-24">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Beranda
          </Link>
          
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">
            Blog & Artikel
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Kumpulan {posts.length} artikel tentang web development, tips & trik, 
            dan berbagi pengalaman dalam dunia teknologi.
          </p>
        </div>
      </header>

      <BlogPageClient posts={posts} />
    </div>
  );
}
