import { promises as fs } from 'fs'
import path from 'path'
import PageShell from '../../../components/PageShell'
import ListingPage from '../../../components/ListingPage'

async function getFunctionsPage() {
  const functionDir = path.join(process.cwd(), 'app/functions/look-up-and-reference-function')
  const entries = await fs.readdir( functionDir, { withFileTypes: true })

  const functionsPage = await Promise.all(
    entries
    .filter(e => e.isDirectory())
    .map(async (folder) => {
      const mod = await import(`./${folder.name}/page.jsx`)

      return{
        href: `/functions/look-up-and-reference-function/${folder.name}`,
        title: mod.metadata?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
        tag: mod.articleMeta?.tag ?? 'មុខងារ',
        description: mod.articleMeta?.description ?? '',
      }
    })
  ) 
  return functionsPage
}

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'ក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions)',
}

export const metadata = { title: 'ក្រុមមុខងារ LOOKUP | Excel-bro ភាសារខ្មែរ' }

export default async function FunctionsPage() {
  const functions = await getFunctionsPage()
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ' }]}>
      <ListingPage
        title="មុខងារ Excel"
        description="ក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions)"
        tag="មុខងារ"
        items={functions}
      />
    </PageShell>
  )
}
