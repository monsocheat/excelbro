// lib/seo.js

export function generateMetadata(meta) {
  return {
    title: meta.tabTitle,
    description: meta.description,
    keywords: meta.keywords,
    authors: meta.authors,
    creator: meta.creator,
    publisher: meta.publisher,
    robots: meta.robots,
    openGraph: meta.openGraph,
    twitter: meta.twitter,
  }
}