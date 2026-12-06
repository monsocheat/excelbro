import Link from 'next/link'
import PageShell from '../../components/PageShell'
import { featuredFunctions } from '../../lib/data'
import { getFunctionKeywordSuggestions, getFunctionSearchItems, searchFunctions } from '../../lib/functions/search'

export const metadata = {
  title: 'ស្វែងរក | Excel-bro ភាសារខ្មែរ',
  description: 'ស្វែងរកមុខងារ Excel និងមេរៀននៅលើ Excel-bro។',
}

export default function SearchPage({ searchParams }) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q.trim() : ''
  const type = typeof searchParams?.type === 'string' ? searchParams.type : 'all'
  const functionItems = getFunctionSearchItems(featuredFunctions)
  const keywordSuggestions = getFunctionKeywordSuggestions(query, functionItems, 8)
  const results = query && (type === 'all' || type === 'functions')
    ? searchFunctions(query, functionItems)
    : []

  return (
    <PageShell breadcrumb={[{ label: 'ស្វែងរក' }]}>
      <main className="mx-auto min-h-[60vh] max-w-5xl px-4 py-10 sm:py-14">
        <header className="mb-8">
          <p className="text-sm font-semibold text-blue-700">EXCEL-BRO SEARCH</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">ស្វែងរកមុខងារ Excel</h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            ស្វែងរកតាមឈ្មោះមុខងារ ពាក្យគន្លឹះ ឬប្រភេទមុខងារ។
          </p>
        </header>

        <form action="/search" method="GET" className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="ឧទាហរណ៍៖ VLOOKUP, SUM, IF..."
            aria-label="ពាក្យស្វែងរក"
            className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          <input type="hidden" name="type" value="functions" />
          <button type="submit" className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            ស្វែងរក
          </button>
        </form>

        <section className="mt-5">
          <h2 className="mb-3 text-sm font-semibold text-gray-700">
            {query ? 'ពាក្យគន្លឹះដែលពាក់ព័ន្ធ' : 'ពាក្យគន្លឹះពេញនិយម'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {(query ? keywordSuggestions : ['VLOOKUP', 'XLOOKUP', 'SUM', 'IF', 'SEARCH', 'SUMPRODUCT', 'HLOOKUP', 'ADDRESS']).map((keyword) => (
              <Link
                key={keyword}
                href={`/search?q=${encodeURIComponent(keyword)}&type=functions`}
                className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
              >
                {keyword}
              </Link>
            ))}
            {query && keywordSuggestions.length === 0 && (
              <p className="text-sm text-gray-500">មិនមានពាក្យគន្លឹះដែលត្រូវគ្នាទេ។</p>
            )}
          </div>
        </section>

        {query ? (
          <section className="mt-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900">
                លទ្ធផលសម្រាប់ “{query}”
              </h2>
              <span className="text-sm text-gray-500">{results.length} លទ្ធផល</span>
            </div>

            {results.length ? (
              <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                {results.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block px-5 py-4 transition hover:bg-blue-50">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-gray-900">{item.title}</span>
                        {item.tag && <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{item.tag}</span>}
                      </span>
                      {item.description && <span className="mt-2 block text-sm leading-6 text-gray-600">{item.description}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
                <p className="font-semibold text-gray-800">រកមិនឃើញលទ្ធផលទេ</p>
                <p className="mt-2 text-sm text-gray-500">សូមពិនិត្យពាក្យស្វែងរក ឬសាកល្បងពាក្យផ្សេង។</p>
              </div>
            )}
          </section>
        ) : (
          <section className="mt-10">
            <h2 className="mb-3 text-sm font-semibold text-gray-700">ពាក្យស្វែងរកពេញនិយម</h2>
            <div className="flex flex-wrap gap-2">
              {['VLOOKUP', 'XLOOKUP', 'SUM', 'IF', 'SEARCH', 'SUMPRODUCT'].map((term) => (
                <Link key={term} href={`/search?q=${encodeURIComponent(term)}&type=functions`} className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">
                  {term}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </PageShell>
  )
}
