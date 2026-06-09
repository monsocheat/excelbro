import Link from 'next/link'

export default function Hero() {
  return (
    <section className="py-12 px-4 text-center border-b border-gray-200 bg-gradient-to-b from-brand-light/40 to-white">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
          ធនធាន Excel ភាសាខ្មែរ
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-4">
          រៀន{' '}
          <span className="text-brand">Excel</span>{' '}
          ជាមួយឧទាហរណ៍ច្បាស់លាស់
          <br className="hidden sm:block" />
          និងវីដេអូខ្លីៗ
        </h1>
        <p className="text-sm text-gray-500 text-base mb-8">
          រូបមន្ត · មុខងារ · បូតុងរហ័ស · អត្ថបទ
        </p>

        {/* Search bar */}
        <div className="flex max-w-md mx-auto rounded-lg overflow-hidden border border-gray-300 shadow-sm focus-within:ring-2 focus-within:ring-brand/30 focus-within:border-brand transition-all">
          <input
            type="text"
            placeholder="ស្វែងរក... ឧ. VLOOKUP, SUM, IF"
            className="flex-1 px-4 py-2.5 text-sm outline-none bg-white text-gray-900 placeholder:text-gray-400 font-khmer"
          />
          <button className="bg-brand hover:bg-brand-hover text-white px-5 text-sm font-medium flex items-center gap-2 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            ស្វែងរក
          </button>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-2 mt-6 text-xs">
          {['VLOOKUP', 'IF', 'SUMIF', 'INDEX MATCH', 'COUNTIF', 'PIVOT TABLE'].map((term) => (
            <Link
              key={term}
              href={`/search?q=${term}`}
              className="px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-600 hover:border-brand hover:text-brand transition-colors"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
