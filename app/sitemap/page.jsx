import PageShell from '../../components/PageShell'
import Link from 'next/link'

export const metadata = { title: 'Sitemap | Excel-bro ខ្មែរ' }

const sitemapSections = [
  { title: 'ទំព័រសំខាន់', links: [{ label: 'ទំព័រមុខ', href: '/' }, { label: 'បណ្តុះបណ្តាល', href: '/training' }, { label: 'អំពីយើង', href: '/about' }, { label: 'ទំនាក់ទំនង', href: '/contact' }] },
  { title: 'រូបមន្ត', links: [{ label: 'រូបមន្តទាំងអស់', href: '/formulas' }, { label: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន', href: '/formulas/combine-data-in-multiple-worksheets' }, { label: 'លំដាប់ថ្ងៃ', href: '/formulas/sequence-of-days' }, { label: 'រាប់ជួរដែលមានតម្លៃជាក់លាក់', href: '/formulas/count-rows-that-contain-specific-values' }] },
  { title: 'មុខងារ', links: [{ label: 'មុខងារទាំងអស់', href: '/functions' }, { label: 'SEARCH', href: '/functions/search-function' }, { label: 'IMAGE', href: '/functions/image-function' }, { label: 'SUMPRODUCT', href: '/functions/sumproduct-function' }] },
  { title: 'វីដេអូ', links: [{ label: 'វីដេអូទាំងអស់', href: '/videos' }, { label: 'តារាង Excel គឺជាអ្វី?', href: '/videos/what-is-an-excel-table' }, { label: 'តាមដានទំនាក់ទំនងរូបមន្ត', href: '/videos/how-to-trace-formula-relationships' }, { label: 'បូតុងរហ័សតារាង Excel', href: '/videos/shortcuts-for-excel-tables' }] },
  { title: 'បូតុងរហ័ស', links: [{ label: 'បូតុងរហ័សទាំងអស់', href: '/shortcuts' }] },
  { title: 'អត្ថបទ', links: [{ label: 'អត្ថបទទាំងអស់', href: '/articles' }, { label: 'Array ក្នុង Excel', href: '/articles/arrays-in-excel' }, { label: 'DATEDIF', href: '/articles/how-to-replace-excels-datedif-function' }, { label: 'បូតុងរហ័ស Excel', href: '/articles/the-excel-shortcuts-you-really-should-know' }] },
]

export default function SitemapPage() {
  return (
    <PageShell breadcrumb={[{ label: 'Sitemap' }]}>
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">Sitemap</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sitemapSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">{section.title}</h2>
                <ul className="flex flex-col gap-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-xs text-gray-500 hover:text-brand transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
