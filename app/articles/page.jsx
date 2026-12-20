import { promises as fs } from 'fs'
import path from 'path'
import { getArticleEntries, buildArticleMeta } from "../../lib/functions/getArticles"
import PageShell from "../../components/PageShell"
import ArticleListingPage from "../../components/ArticleListingPage"

export const metadata = { title: 'អត្ថបទ Excel | Excel-bro ភាសារខ្មែរ' }

async function getArticles() {
  const articlesDir = path.join(process.cwd(), 'app/articles')
  const folders = await getArticleEntries(articlesDir)
  const articles = await Promise.all(
    folders.map(async (folder) => {
      const mod = await import(`./${folder.name}/page.jsx`)
      const article = await buildArticleMeta(folder, mod, articlesDir, 'articles')
      return { ...article, modifiedAt: new Date(article.modifiedAt).toISOString() }
    })
  )
  return articles.sort((a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt))
}

export default async function ArticlesPage() {
  const articles = await getArticles()

  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ' }]}>
      <ArticleListingPage articles={articles} />
    </PageShell>
  )
}
