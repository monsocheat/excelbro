'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

const categoryStyles = {
  'រូបមន្ត': 'bg-emerald-50 text-emerald-700',
  'បូតុងរហ័ស': 'bg-amber-50 text-amber-700',
  'អត្ថបទ': 'bg-sky-50 text-sky-700',
}

function ArticleArtwork({ index = 0, tag }) {
  const themes = [
    { bg: 'from-emerald-950 via-emerald-800 to-lime-600', mark: 'ƒx', sub: 'EXCEL FORMULAS' },
    { bg: 'from-slate-900 via-slate-700 to-emerald-700', mark: '⌘', sub: 'WORK SMARTER' },
    { bg: 'from-teal-950 via-teal-800 to-cyan-600', mark: '▦', sub: 'DATA & ARRAYS' },
    { bg: 'from-indigo-950 via-indigo-800 to-violet-600', mark: '123', sub: 'EXCEL INSIGHTS' },
  ]
  const theme = themes[index % themes.length]

  return (
    
    <div className={`relative isolate flex h-full min-h-[150px] items-center justify-center overflow-hidden bg-gradient-to-br ${theme.bg}`}>
      <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/15" />
      <div className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full border border-white/10" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="relative text-center text-white">
        <div className="text-5xl font-bold tracking-tight">{theme.mark}</div>
        <div className="mt-2 text-[9px] font-semibold tracking-[.28em] text-white/70">{theme.sub}</div>
      </div>
      <span className="absolute bottom-3 left-4 rounded-full border border-white/20 bg-black/10 px-2.5 py-1 text-[10px] text-white/80 backdrop-blur">{tag || 'EXCEL-BRO'}</span>
    </div>
  )
}

function formatDate(value) {
  if (!value) return 'អត្ថបទថ្មីៗ'
  return new Intl.DateTimeFormat('km-KH', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value))
}

export default function ArticleListingPage({ articles = [] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ទាំងអស់')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6
  const categories = useMemo(() => ['ទាំងអស់', ...new Set(articles.map((article) => article.tag).filter(Boolean))], [articles])
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return articles.filter((article) => {
      const matchesCategory = category === 'ទាំងអស់' || article.tag === category
      const matchesQuery = !term || [article.title, article.description, article.tag].some((value) => value?.toLowerCase().includes(term))
      return matchesCategory && matchesQuery
    })
  }, [articles, category, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pageStart = (currentPage - 1) * pageSize
  const pageArticles = filtered.slice(pageStart, pageStart + pageSize)
  const featured = pageArticles[0]
  const remaining = pageArticles.slice(1)
  const popular = articles.slice(0, 4)

  return (
    <div className="bg-[#fbfcfb]">
      <section className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white"
      style={{
          backgroundImage: "url('/images/articlelistingpagebackg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 100%',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 pb-9 pt-8 sm:px-6 sm:pb-12 sm:pt-12">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-brand">
              <span className="h-px w-7 bg-brand" /> Excel-bro journal
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl">អត្ថបទ និងចំណេះដឹង Excel</h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              ស្វែងយល់ពីបច្ចេកទេស គន្លឹះ និងវិធីប្រើ Excel ឱ្យកាន់តែមានប្រសិទ្ធភាព តាមរយៈមគ្គុទ្ទេសក៍ជាភាសាខ្មែរ។
            </p>
          </div>
          <div className="mt-7 max-w-xl">
            <label htmlFor="article-search" className="sr-only">ស្វែងរកអត្ថបទ</label>
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100">
              <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              <input id="article-search" value={query} onChange={(event) => { setQuery(event.target.value); setCurrentPage(1) }} placeholder="ស្វែងរកអត្ថបទ ឬប្រធានបទ..." className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400" />
              {query && <button onClick={() => setQuery('')} className="text-xs font-medium text-brand hover:underline">សម្អាត</button>}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <main className="min-w-0">
          <div className="mb-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-gray-900">រុករកអត្ថបទ</h2>
              <span className="text-xs text-gray-500">{filtered.length} អត្ថបទ</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" aria-label="តម្រងប្រភេទអត្ថបទ">
              {categories.map((item) => (
                <button key={item} onClick={() => { setCategory(item); setCurrentPage(1) }} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${category === item ? 'border-brand bg-brand text-white shadow-sm' : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:text-brand'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          {featured ? (
            <>
              <Link href={featured.href} className="group mb-8 grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:grid-cols-[.95fr_1.05fr]">
                <div className="min-h-[190px] sm:min-h-[260px]"><ArticleArtwork index={0} tag={featured.tag} /></div>
                <div className="flex flex-col justify-center p-5 sm:p-7">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-wide text-white">អត្ថបទណែនាំ</span>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${categoryStyles[featured.tag] || 'bg-gray-100 text-gray-600'}`}>{featured.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug text-gray-900 transition group-hover:text-brand sm:text-2xl">{featured.title}</h3>
                  {featured.description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">{featured.description}</p>}
                  <div className="mt-5 flex items-center justify-between text-xs text-gray-400">
                    <span>{formatDate(featured.modifiedAt)}</span>
                    <span className="font-semibold text-brand">អានបន្ថែម <span aria-hidden="true">↗</span></span>
                  </div>
                </div>
              </Link>

              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">អត្ថបទថ្មីៗ</h2>
                <span className="text-xs text-gray-400">Latest articles</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {remaining.map((article, index) => (
                  <Link key={article.href} href={article.href} className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
                    <div className="h-36"><ArticleArtwork index={index + 1} tag={article.tag} /></div>
                    <div className="p-4">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${categoryStyles[article.tag] || 'bg-gray-100 text-gray-600'}`}>{article.tag}</span>
                      <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-gray-900 group-hover:text-brand">{article.title}</h3>
                      {article.description && <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">{article.description}</p>}
                      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-[11px] text-gray-400">
                        <span>{formatDate(article.modifiedAt)}</span><span className="font-semibold text-brand">អានបន្ថែម ↗</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {totalPages > 1 && (
                <nav aria-label="Article pagination" className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-5">
                  <p className="text-xs text-gray-500">បង្ហាញ {pageStart + 1}–{Math.min(pageStart + pageSize, filtered.length)} ក្នុងចំណោម {filtered.length} អត្ថបទ</p>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40">មុន</button>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                      <button key={page} type="button" onClick={() => setCurrentPage(page)} aria-current={currentPage === page ? 'page' : undefined} className={`h-9 min-w-9 rounded-lg border px-3 text-xs font-semibold transition ${currentPage === page ? 'border-brand bg-brand text-white' : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300'}`}>{page}</button>
                    ))}
                    <button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40">បន្ទាប់</button>
                  </div>
                </nav>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
              <div className="text-3xl text-gray-300">⌕</div>
              <h3 className="mt-3 font-semibold text-gray-800">រកមិនឃើញអត្ថបទទេ</h3>
              <p className="mt-1 text-sm text-gray-500">សូមសាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។</p>
              <button onClick={() => { setQuery(''); setCategory('ទាំងអស់'); setCurrentPage(1) }} className="mt-4 text-sm font-semibold text-brand hover:underline">បង្ហាញអត្ថបទទាំងអស់</button>
            </div>
          )}
        </main>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-5 w-1 rounded-full bg-brand" />
              <h2 className="font-bold text-gray-900">អត្ថបទពេញនិយម</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {popular.map((article, index) => (
                <Link key={article.href} href={article.href} className="group flex gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-brand">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0"><span className="block line-clamp-2 text-sm font-semibold leading-5 text-gray-700 group-hover:text-brand">{article.title}</span><span className="mt-1 block text-[10px] text-gray-400">{article.tag}</span></span>
                </Link>
              ))}
            </div>
          </section>
          <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-950 to-emerald-800 p-5 text-white">
            <div className="text-xs font-semibold uppercase tracking-[.2em] text-emerald-200">Learn • Practice • Grow</div>
            <h2 className="mt-3 text-xl font-bold leading-snug">រៀន Excel ឱ្យកាន់តែឆ្លាតវៃ</h2>
            <p className="mt-2 text-sm leading-6 text-emerald-100/80">ស្វែងរកមេរៀន រូបមន្ត និងគន្លឹះដែលជួយសម្រួលការងារប្រចាំថ្ងៃ។</p>
            <Link href="/formulas" className="mt-5 inline-flex rounded-lg bg-white px-4 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-50">ស្វែងរករូបមន្ត <span className="ml-2">↗</span></Link>
          </section>
        </aside>
      </div>
    </div>
  )
}
