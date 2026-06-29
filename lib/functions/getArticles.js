// lib/functions/getArticles.js
import { promises as fs } from 'fs'
import path from 'path'

export async function getArticleEntries(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return entries.filter((e) => e.isDirectory())
}

export async function buildArticleMeta(folder, mod, articlesDir,thisArticle) {
  const stats = await fs.stat(path.join(articlesDir, folder.name, 'page.jsx'))
  return {
    href: `/${thisArticle}/${folder.name}`,
    title: mod.metadata?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
    tag: mod.articleMeta?.tag ?? 'អត្ថបទ',
    description: mod.articleMeta?.description ?? '',
    modifiedAt: stats.mtime,
  }
}