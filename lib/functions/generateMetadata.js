// lib/generateMetadata.js
import { jsxToText } from "./jsxToText"

export function generateMetadata(meta = {}) {

  const raw =
    meta.metaDescription ??
    (typeof meta.description === 'string' ? meta.description : jsxToText(meta.description))

  const description = raw.replace(/\s+/g, ' ').trim().slice(0, 160)

  return {
    title: meta.tabTitle,
    description,
    keywords: meta.keywords,
    authors: meta.authors,
    creator: meta.creator,
    publisher: meta.publisher,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: meta.openGraph,
    twitter: meta.twitter,
  }
}