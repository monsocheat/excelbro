import { promises as fs } from 'fs'
import path from 'path'
import { getArticleEntries, buildArticleMeta } from '../../../lib/functions/getArticles'
import PageShell from '../../../components/PageShell'
import ListingPage from '../../../components/ListingPage'

export const metadata = { title: 'ក្រុមមុខងារ LOOKUP | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'ក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions)',
}

async function getArticles() {
  const articlesDir = path.join(process.cwd(), 'app/functions/look-up-and-reference-function')
  const folders = await getArticleEntries(articlesDir)
  const thisArticle = 'functions/look-up-and-reference-function'
  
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
    <PageShell breadcrumb={[{ label: 'មុខងារ', href:'/functions'   }, {label:'ក្រុមមុខងារស្វែងរក និងយោង', href:'/functions/look-up-and-reference-function'}]}>
      <ListingPage
        title="មុខងារ Excel"
        description="ក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions)"
        tag="មុខងារ"
        items={functions}
      />
    </PageShell>
  )
}
