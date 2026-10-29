// lib/functions/getArticles.js
import { promises as fs } from 'fs'
import path from 'path'
import { jsxToText } from './jsxToText'

export async function getArticleEntries(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return entries.filter((e) => e.isDirectory())
}

export async function buildArticleMeta(folder, mod, articlesDir,thisArticle) {
  const stats = await fs.stat(path.join(articlesDir, folder.name, 'page.jsx'))
  const rawDesc = mod.articleMeta?.metaDescription ?? mod.articleMeta?.description ?? ''
  const description =(typeof rawDesc === 'string' ? rawDesc : jsxToText(rawDesc))
    .replace(/\s+/g, ' ')
    .trim()
  
  return {
    href: `/${thisArticle}/${folder.name}`,
    title: mod.metadata?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
    tag: mod.articleMeta?.tag ?? 'អត្ថបទ',
    description,
    modifiedAt: stats.mtime,
  }
}