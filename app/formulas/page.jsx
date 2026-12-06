import { promises as fs } from 'fs'
import path from 'path'
import { getArticleEntries, buildArticleMeta } from '../../lib/functions/getArticles'
import PageShell from '../../components/PageShell'
import ListingPage from '../../components/ListingPage'

export const metadata = { title: 'រូបមន្ត | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: 'រូបមន្តផ្សេងៗ​ រួមសេចក្ដីអថ្ថាធិប្បាយ និងឧទាហរណ៍ខ្លីៗអំពីរបៀបប្រើប្រាស់​​ ជាភាសារខ្មែរ',
}

async function getArticles() {
  const articlesDir = path.join(process.cwd(), 'app/formulas')
  const folders = await getArticleEntries(articlesDir)
  const thisArticle = 'Formulas'
  
  const articles = await Promise.all(
    folders.map(async (folder) => {
      const mod = await import(`./${folder.name}/page.jsx`) // ✅ relative, safe
      
      return buildArticleMeta(folder, mod, articlesDir,thisArticle)
    })
  )

  return articles.sort((a, b) => b.modifiedAt - a.modifiedAt)
}


export default async function FunctionsPage() {
  const functions = await getArticles()
  return (
    <PageShell breadcrumb={[{ label: 'រូបមន្ត', href:'/formulas'   }]}>
      <ListingPage
        title="រូបមន្ត Excel"
        description="រូបមន្តផ្សេងៗ​ រួមសេចក្ដីអថ្ថាធិប្បាយ និងឧទាហរណ៍ខ្លីៗអំពីរបៀបប្រើប្រាស់​​ ជាភាសារខ្មែរ"
        tag="រូបមន្ត"
        items={functions}
      />
    </PageShell>
  )
}
