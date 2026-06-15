import fs from 'fs/promises'
import path from 'path'
import { pathToFileURL } from 'url'

export default async function getArticles() {

    const articlesDir = path.join(process.cwd(), 'app/articles')
    const entries = await fs.readdir(articlesDir, { withFileTypes: true })

    const articles = await Promise.all(
        entries
        .filter((e) => e.isDirectory())
        .map(async (folder) => {
            const pagePath = path.join(
                articlesDir,folder.name,
                'page.jsx'
            )

            const stats = await fs.stat(pagePath)

            const mod = await import (
                pathToFileURL(pagePath).href
            )

            return {
                href: `/articles/${folder.name}`,
                title: mod.metadata?.title?.replace( ' | Excel-bro ភាសារខ្មែរ','') ?? folder.name,
                tag: mod.articleMeta?.tag ?? 'អត្ថបទ',
                description: mod.articleMeta?.description ?? '',
                modifiedAt: stats.mtime,
            }
        })
    )

    return articles.sort(
        ( a, b ) => b.modifiedAt - a.modifiedAt
    )
}