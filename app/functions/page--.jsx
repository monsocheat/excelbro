import { promises as fs } from 'fs'
import path from 'path'
import PageShell from '../../components/PageShell'
import ListingPage from '../../components/ListingPage'

async function getFunctionsPage() {
  const functionDir = path.join(process.cwd(), 'app/functions')
  const entries = await fs.readdir( functionDir, { withFileTypes: true })

  const functionsPage = await Promise.all(
    entries
    .filter(e => e.isDirectory())
    .map(async (folder) => {
      const mod = await import(`./${folder.name}/page.jsx`)

      return{
        href: `/functions/${folder.name}`,
        title: mod.metadata?.title?.replace(' | Excel-bro ភាសារខ្មែរ', '') ?? folder.name,
        tag: mod.articleMeta?.tag ?? 'មុខងារ',
        description: mod.articleMeta?.description ?? '',
      }
    })
  ) 
  return functionsPage
}

// const functions = [
//   { href: '/functions/search-function', tag: 'អត្ថបទ', title: 'មុខងារ SEARCH', description: 'ត្រឡប់ទីតាំងរបស់ខ្សែអក្សរមួយ នៅក្នុងខ្សែអក្សរផ្សេង។ មិនប្រកាន់អក្សរតូចធំ។' },
//   { href: '/functions/image-function', tag: 'អារ៉េថាមវន្ត', title: 'មុខងារ IMAGE', description: 'បង្ហាញរូបភាពនៅក្នុងក្រឡា Excel ពី URL ឬប្រភពផ្សេង។' },
//   { href: '/functions/sumproduct-function', tag: 'គណិតវិទ្យា', title: 'មុខងារ SUMPRODUCT', description: 'គុណ ហើយបូកតម្លៃនៅក្នុងជួរ។ ពេញនិយមមានករណីប្រើប្រាស់ជាង ១០០ ករណី។' },
//   { href: '/functions#text', tag: 'អត្ថបទ', title: 'មុខងារអត្ថបទ', description: 'LEFT, RIGHT, MID, LEN, TRIM, CONCATENATE — ដំណើរការខ្សែអក្សរ។' },
//   { href: '/functions#date-and-time', tag: 'កាលបរិច្ឆេទ', title: 'មុខងារកាលបរិច្ឆេទ និងពេលវេលា', description: 'TODAY, NOW, DATE, YEAR, MONTH, DAY, EDATE — ដំណើរការកាលបរិច្ឆេទ។' },
//   { href: '/functions#lookup-and-reference', tag: 'ស្វែងរក', title: 'មុខងារស្វែងរក និងយោង', description: 'VLOOKUP, XLOOKUP, INDEX, MATCH, OFFSET — ស្វែងរកទិន្នន័យ។' },
//   { href: '/functions#statistical', tag: 'ស្ថិតិ', title: 'មុខងារស្ថិតិ', description: 'AVERAGE, MEDIAN, MODE, STDEV, VAR — ការវិភាគស្ថិតិ។' },
//   { href: '/functions#financial', tag: 'ហិរញ្ញវត្ថុ', title: 'មុខងារហិរញ្ញវត្ថុ', description: 'PMT, PV, FV, NPV, IRR — ការគណនាហិរញ្ញវត្ថុ។' },
//   { href: '/functions#logical', tag: 'ឡូជីខល', title: 'មុខងារឡូជីខល', description: 'IF, AND, OR, NOT, IFS, SWITCH — ការសម្រេចចិត្តតាមតក្កវិជ្ជា។' },
// ]

export const metadata = { title: 'មុខងារ Excel | Excel-bro ភាសារខ្មែរ' }

export default async function FunctionsPage() {
  const functions = await getFunctionsPage()
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ' }]}>
      <ListingPage
        title="មុខងារ Excel"
        description="ឯកសារយោងមុខងារ Excel ទាំងអស់ ជាភាសាខ្មែរ ជាមួយឧទាហរណ៍ច្បាស់លាស់"
        tag="មុខងារ"
        items={functions}
      />
    </PageShell>
  )
}
