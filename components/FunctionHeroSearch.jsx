"use client"

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getFunctionKeywordSuggestions, searchFunctions } from '../lib/functions/search'

export default function FunctionHeroSearch({ items = [], initialQuery = '', showResultsLink = true }) {
  const router = useRouter()
  const [query, setQuery] = useState(initialQuery)
  const normalizedQuery = query.trim()

  const results = useMemo(
    () => searchFunctions(normalizedQuery, items).slice(0, 8),
    [items, normalizedQuery]
  )
  const keywordSuggestions = useMemo(
    () => getFunctionKeywordSuggestions(normalizedQuery, items, 6),
    [normalizedQuery]
  )

  function submitSearch(event) {
    event.preventDefault()
    const value = query.trim()
    if (value) router.push(`/search?q=${encodeURIComponent(value)}&type=functions`)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-cyan-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-blue-100 bg-white/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">
            EXCEL-BRO · រៀន Excel ជាភាសាខ្មែរ
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            មុខងារ Excel
            <span className="mt-2 block text-xl font-semibold text-blue-700 sm:text-2xl lg:text-3xl">
              ស្វែងយល់ពីមុខងារដែលអ្នកត្រូវការ
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            ស្វែងរកមុខងារ Excel តាមឈ្មោះ ឬប្រភេទ ហើយរៀនពីរបៀបប្រើប្រាស់
            តាមរយៈការពន្យល់ និងឧទាហរណ៍ជាភាសាខ្មែរ។
          </p>

          <div className="relative mx-auto mt-8 max-w-2xl text-left">
            <form onSubmit={submitSearch}>
              <label htmlFor="function-search" className="sr-only">ស្វែងរកមុខងារ Excel</label>
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-2 pl-4 shadow-lg shadow-blue-900/5 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-gray-400">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  id="function-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="សាកល្បងស្វែងរក SUM, IF, VLOOKUP..."
                  autoComplete="off"
                  className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0 sm:text-base"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="rounded-lg px-2 py-2 text-xs font-medium text-gray-500 transition hover:bg-gray-100 hover:text-gray-800" aria-label="សម្អាតការស្វែងរក">
                    សម្អាត
                  </button>
                )}
                <button type="submit" className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                  ស្វែងរក
                </button>
              </div>
            </form>

            {normalizedQuery && (
              <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl" role="region" aria-live="polite" aria-label="លទ្ធផលស្វែងរក">
                {results.length > 0 || keywordSuggestions.length > 0 ? (
                  <>
                    {keywordSuggestions.length > 0 && (
                      <div className="border-b border-gray-100 px-4 py-3 sm:px-5">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">ពាក្យគន្លឹះដែលពាក់ព័ន្ធ</p>
                        <div className="flex flex-wrap gap-2">
                          {keywordSuggestions.map((keyword) => (
                            <button
                              key={keyword}
                              type="button"
                              onClick={() => setQuery(keyword)}
                              className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                            >
                              {keyword}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {results.length > 0 && <ul className="divide-y divide-gray-100">
                      {results.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="block px-4 py-3 transition hover:bg-blue-50 sm:px-5" onClick={() => setQuery('')}>
                            <span className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-gray-900">{item.title}</span>
                              {item.tag && <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{item.tag}</span>}
                            </span>
                            {item.description && <span className="mt-1 block line-clamp-2 text-xs leading-5 text-gray-500">{item.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>}
                    {results.length > 0 && showResultsLink && (
                      <Link href={`/search?q=${encodeURIComponent(normalizedQuery)}&type=functions`} className="block border-t border-gray-100 bg-gray-50 px-5 py-3 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50">
                        មើលលទ្ធផលទាំងអស់ →
                      </Link>
                    )}
                  </>
                ) : (
                  <p className="px-5 py-4 text-sm text-gray-500">
                    មិនទាន់មានលទ្ធផលសម្រាប់ “{query}” ទេ។ សូមសាកល្បងពាក្យផ្សេង។
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
            <span className="font-medium text-gray-600">ពាក្យស្វែងរកពេញនិយម៖</span>
            {['VLOOKUP', 'XLOOKUP', 'SEARCH', 'SUMPRODUCT', 'ADDRESS'].map((term) => (
              <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50">
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
