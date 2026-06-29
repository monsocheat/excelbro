import { promises as fs } from 'fs'
import path from 'path'

export default async function getArticles(params) {
    const articlesDir = path.join(process.cwd(), `app/${params}`)
    const entries = await fs.readdir( articlesDir, {withFileTypes: true})

    const articles = await Promise.all(
        entries
        .filter((e) => e.isDirectory())
        .map( async (folder) => {
            const stats = await fs.stat(
                path.join(articlesDir, folder.name, 'page.jsx')
            )
            const mod = await import(`../../app/${params}/${folder.name}/page.jsx`)

            return {
                href: `/${params}/${folder.name}`,
                title: mod.articlesMeta?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
                tag: mod.articlesMeta?.tag ?? 'អត្ថបទ',
                description: mod.articlesMeta?.description ?? '',
                modifiedAt: stats.mtime,
            }
        })
    )
    return articles.sort((a, b) => b.modifiedAt - a.modifiedAt)
}