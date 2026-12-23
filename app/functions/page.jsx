import Link from 'next/link'
import PageShell from '../../components/PageShell'
import FunctionHeroSearch from '../../components/FunctionHeroSearch'
import { featuredFunctions } from '../../lib/data'
import { functionCategories, getFunctionSearchItems } from '../../lib/functions/search'

export const metadata = { title: 'មុខងារ Excel | Excel-bro ភាសាខ្មែរ' }

export default function FunctionsPage() {
  const searchableItems = getFunctionSearchItems(featuredFunctions)

  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ' }]}>
      <FunctionHeroSearch items={searchableItems} />
      <hr />
      <div className="mx-auto max-w-6xl bg-gradient-to-br from-brand-light via-white to-brand-light px-4 py-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">ស្វែងរកតាមប្រភេទមុខងារ</h2>
          <p className="mt-2 text-sm text-gray-500">
            ជ្រើសរើសប្រភេទមុខងារ Excel ដើម្បីចាប់ផ្ដើមរៀន។
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {functionCategories.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md"
            >
              <span className="self-start rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">{item.tag}</span>
              <h3 className="text-base font-semibold text-gray-900 transition group-hover:text-brand">{item.title}</h3>
              <p className="text-sm leading-6 text-gray-500">{item.description}</p>
              <span className="mt-2 text-sm font-semibold text-brand">ស្វែងយល់បន្ថែម →</span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
