import { promises as fs } from 'fs'
import path from 'path'
// import getArticles from "../../lib/functions/getArticles"
import PageShell from "../../components/PageShell"
import ArticleRow from "../../components/ArticleRow"

async function getArticles() {
  const articlesDir = path.join(process.cwd(), 'app/articles')
  const entries = await fs.readdir(articlesDir, { withFileTypes: true })

  const articles = await Promise.all(
    entries
      .filter(e => e.isDirectory())
      .map(async (folder) => {
        const mod = await import(`./${folder.name}/page.jsx`)

        return {
          href: `/articles/${folder.name}`,
          title: mod.metadata?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
          tag: mod.articleMeta?.tag ?? 'អត្ថបទ',
          description: mod.articleMeta?.description ?? '',
         
        }
      })
  )

  return articles
}

export const metadata = { title: 'អត្ថបទ Excel | Excel-bro ភាសារខ្មែរ' }

export default async function ArticlesPage() {
    const articles = await getArticles()
    return (
        <PageShell breadcrumb={[{ lebel: 'អត្ថបទ'}]}>
            <div className="py-6 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-5 border-b border-gray-200 pb-6">
                        <span className="tag mb-0.5 inline-block">អត្ថបទ</span>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">អត្ថបទ Excel</h1>
                        <p className="text-gray-500 text-sm max-w-xl">
                            មគ្គុទ្ទេសក៍ស្ដីពី Excel ជាភាសាខ្មែរ ដែលគ្របដណ្ដប់ប្រធានបទចម្រុះ
                        </p>
                    </div>
                    <div className="flex flex-col">
                                {
                                    articles.map((a) => (
                                        <ArticleRow key={a.href} {...a} />
                                    ))
                                }
                    </div>
                </div>
            </div>
        </PageShell>
    )
}