import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { NewsDetailModule, getNewsArticle, getNewsList } from "@/modules/news";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getNewsArticle(id);

  if (!article) {
    return {
      title: "News Not Found | P3MI",
    };
  }

  return {
    title: `${article.title} | P3MI`,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | P3MI`,
      description: article.excerpt,
    },
  };
}

async function NewsDetailLoader({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) {
  const { id } = await paramsPromise;
  const [article, allNews] = await Promise.all([getNewsArticle(id), getNewsList()]);

  if (!article) {
    notFound();
  }

  const relatedArticles = allNews
    .filter((item) => String(item.id) !== String(article.id) && item.slug !== article.slug)
    .slice(0, 3);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://p3mi.aqnesia.com";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: article.image.startsWith("http")
      ? article.image
      : `${siteUrl}${article.image}`,
    publisher: {
      "@type": "Organization",
      name: "PT. AQNESIA MULTI USAHA",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo/logo.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <NewsDetailModule article={article} relatedArticles={relatedArticles} />
    </>
  );
}

export default function NewsDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-[#111729] text-sm">
          Loading article...
        </div>
      }
    >
      <NewsDetailLoader paramsPromise={params} />
    </Suspense>
  );
}
