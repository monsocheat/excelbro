'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

const videos = [
  { id: 1, title: 'ស្វែងយល់ពី Excel សម្រាប់អ្នកចាប់ផ្តើមដំបូង', category: 'មូលដ្ឋាន Excel', duration: '12:35', level: 'អ្នកចាប់ផ្តើម', views: '2.4K', featured: true, theme: 'from-emerald-950 via-emerald-800 to-teal-600', symbol: 'EXCEL', description: 'ចាប់ផ្តើមរៀនពីផ្ទាំងកម្មវិធី ក្រឡា ជួរដេក ជួរឈរ និងការបញ្ចូលទិន្នន័យ។' },
  { id: 2, title: 'របៀបប្រើ VLOOKUP ឱ្យបានត្រឹមត្រូវ', category: 'រូបមន្ត', duration: '18:42', level: 'មធ្យម', views: '1.8K', theme: 'from-blue-950 via-blue-800 to-cyan-600', symbol: 'VLOOKUP' },
  { id: 3, title: 'បង្កើតតារាង និងរៀបចំទិន្នន័យ', category: 'ការងារជាមួយទិន្នន័យ', duration: '09:18', level: 'អ្នកចាប់ផ្តើម', views: '986', theme: 'from-violet-950 via-violet-800 to-fuchsia-600', symbol: 'TABLE' },
  { id: 4, title: 'SUMIF និង SUMIFS ជាមួយឧទាហរណ៍', category: 'រូបមន្ត', duration: '15:06', level: 'មធ្យម', views: '1.2K', theme: 'from-amber-950 via-orange-800 to-amber-500', symbol: 'SUMIF' },
  { id: 5, title: 'ប្រើ Conditional Formatting ដើម្បីបន្លិចទិន្នន័យ', category: 'ការងារជាមួយទិន្នន័យ', duration: '11:27', level: 'មធ្យម', views: '754', theme: 'from-cyan-950 via-teal-800 to-emerald-500', symbol: 'FORMAT' },
  { id: 6, title: 'គន្លឹះ Keyboard Shortcuts ដែលគួរដឹង', category: 'គន្លឹះ និងល្បឿន', duration: '08:51', level: 'គ្រប់កម្រិត', views: '3.1K', theme: 'from-slate-950 via-slate-800 to-indigo-600', symbol: '⌘ +' },
  { id: 7, title: 'បង្កើត PivotTable ដំបូងរបស់អ្នក', category: 'ការងារជាមួយទិន្នន័យ', duration: '20:14', level: 'កម្រិតខ្ពស់', views: '1.1K', theme: 'from-rose-950 via-rose-800 to-orange-500', symbol: 'PIVOT' },
  { id: 8, title: 'XLOOKUP៖ ជម្រើសថ្មីជំនួស VLOOKUP', category: 'រូបមន្ត', duration: '13:09', level: 'មធ្យម', views: '892', theme: 'from-green-950 via-green-800 to-lime-600', symbol: 'XLOOKUP' },
]

const categories = ['ទាំងអស់', 'មូលដ្ឋាន Excel', 'រូបមន្ត', 'ការងារជាមួយទិន្នន័យ', 'គន្លឹះ និងល្បឿន']

function PlayIcon({ className = 'h-5 w-5' }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.8c0-1.1 1.2-1.8 2.2-1.2l9.1 5.2a2.5 2.5 0 010 4.4l-9.1 5.2A1.5 1.5 0 018 18.2V5.8z" /></svg>
}

function VideoArtwork({ video, featured = false }) {
  return (
    <div className={`relative isolate flex h-full min-h-[170px] items-center justify-center overflow-hidden bg-gradient-to-br ${video.theme}`}>
      <div className="absolute -right-10 -top-14 h-48 w-48 rounded-full border border-white/15" />
      <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full border border-white/10" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)', backgroundSize: '25px 25px' }} />
      <div className="relative text-center text-white">
        <div className={`font-black tracking-tight drop-shadow-sm ${featured ? 'text-5xl sm:text-7xl' : 'text-4xl'}`}>{video.symbol}</div>
        <div className="mt-2 text-[9px] font-bold tracking-[.3em] text-white/70">EXCEL-BRO VIDEO LESSON</div>
      </div>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[11px] font-semibold tabular-nums text-white">{video.duration}</span>
      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/15 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">{video.category}</span>
      <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-emerald-800 shadow-xl">
          <PlayIcon className="ml-0.5 h-6 w-6" />
        </span>
      </span>
    </div>
  );
}

function VideoTile({ video }) {
  return (
    <Link href="/videos" className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
      <div className="h-40 sm:h-44"><VideoArtwork video={video} /></div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] text-gray-400">
          <span className="font-semibold text-brand">{video.level}</span><span>{video.views} views</span>
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-12 text-sm font-bold leading-6 text-gray-900 transition group-hover:text-brand">{video.title}</h3>
        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400">
          <span>មេរៀនវីដេអូ</span><span className="font-semibold text-brand">មើលវីដេអូ ↗</span>
        </div>
      </div>
    </Link>
  )
}

export default function VideoListingPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ទាំងអស់')
  const [sort, setSort] = useState('recommended')

  const filteredVideos = useMemo(() => {
    const term = query.trim().toLowerCase()
    const result = videos.filter((video) => {
      const matchesCategory = category === 'ទាំងអស់' || video.category === category
      const matchesSearch = !term || [video.title, video.category, video.level].some((value) => value.toLowerCase().includes(term))
      return matchesCategory && matchesSearch
    })
    return sort === 'shortest'
      ? [...result].sort((a, b) => a.duration.localeCompare(b.duration))
      : result
  }, [query, category, sort])

  const featured = category === 'ទាំងអស់' && !query ? videos[0] : null
  const list = featured ? filteredVideos.filter((video) => video.id !== featured.id) : filteredVideos

  return (
    <div className="bg-[#fbfcfb]">
      <section className="overflow-hidden border-b border-emerald-100 bg-gradient-to-b from-emerald-50/90 via-white to-white"
        style={{
          backgroundImage: "url('/images/articlelistingpagebackg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 pb-9 pt-9 sm:px-6 sm:pb-12 sm:pt-12">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-brand"><span className="h-px w-7 bg-brand" /> Excel-bro video library</div>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-4xl">រៀន Excel តាមរយៈវីដេអូ</h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">មេរៀនជាវីដេអូខ្លីៗ ងាយយល់ និងមានឧទាហរណ៍ជាក់ស្តែង ដើម្បីជួយអ្នកអនុវត្ត Excel បានកាន់តែប្រសើរ។</p>
          </div>
          <div className="mt-7 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-100">
              <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              <input aria-label="ស្វែងរកវីដេអូ" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ស្វែងរកវីដេអូ ឬប្រធានបទ..." className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400" />
              {query && <button type="button" onClick={() => setQuery('')} className="text-xs font-semibold text-brand hover:underline">សម្អាត</button>}
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs text-gray-500 shadow-sm">
              <span className="whitespace-nowrap">តម្រៀបតាម</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-w-0 bg-transparent font-semibold text-gray-700 outline-none">
                <option value="recommended">ណែនាំ</option><option value="shortest">រយៈពេលខ្លី</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-7 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-gray-900">រុករកមេរៀនវីដេអូ</h2>
            <span className="text-xs text-gray-500">{filteredVideos.length} វីដេអូ</span>
          </div>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" aria-label="តម្រងប្រភេទវីដេអូ">
            {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${category === item ? 'border-brand bg-brand text-white shadow-sm' : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:text-brand'}`}>{item}</button>)}
          </div>
        </div>

        {featured && (
          <section className="mb-10">
            <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold text-gray-900">វីដេអូណែនាំ</h2><span className="text-xs font-medium text-brand">FEATURED LESSON</span></div>
            <Link href="/videos" className="group grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg sm:grid-cols-[1.1fr_.9fr]">
              <div className="min-h-[220px] sm:min-h-[300px]"><VideoArtwork video={featured} featured /></div>
              <div className="flex flex-col justify-center p-5 sm:p-8">
                <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">ចាប់ផ្តើមរៀន</span>
                <h3 className="mt-4 text-xl font-black leading-snug text-gray-950 sm:text-2xl">{featured.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-500">{featured.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-gray-400"><span>{featured.duration}</span><span>•</span><span>{featured.level}</span><span>•</span><span>{featured.views} views</span></div>
                <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition group-hover:bg-emerald-700"><PlayIcon className="h-4 w-4" /> ចាប់ផ្តើមមើល</span>
              </div>
            </Link>
          </section>
        )}

        <section>
          <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-lg font-bold text-gray-900">{featured ? 'វីដេអូទាំងអស់' : 'លទ្ធផលវីដេអូ'}</h2><p className="mt-1 text-xs text-gray-400">ជ្រើសរើសមេរៀនដែលអ្នកចង់រៀន</p></div></div>
          {list.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((video) => <VideoTile key={video.id} video={video} />)}</div> : <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center"><div className="text-3xl text-gray-300">⌕</div><h3 className="mt-3 font-bold text-gray-800">រកមិនឃើញវីដេអូទេ</h3><p className="mt-1 text-sm text-gray-500">សូមសាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។</p><button type="button" onClick={() => { setQuery(''); setCategory('ទាំងអស់') }} className="mt-4 text-sm font-semibold text-brand hover:underline">បង្ហាញវីដេអូទាំងអស់</button></div>}
        </section>

        <section className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-950 to-emerald-800 p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl"><div className="text-[10px] font-bold uppercase tracking-[.22em] text-emerald-200">Keep learning</div><h2 className="mt-2 text-xl font-black">ចង់រៀនបន្ថែមទៀត?</h2><p className="mt-2 text-sm leading-6 text-emerald-100/80">បន្តស្វែងរកអត្ថបទ និងមេរៀន Excel ជាភាសាខ្មែរ។</p></div>
          <Link href="/articles" className="mt-5 inline-flex w-fit rounded-xl bg-white px-5 py-3 text-xs font-bold text-emerald-950 transition hover:bg-emerald-50 sm:mt-0">ទៅកាន់អត្ថបទ ↗</Link>
        </section>
        <p className="mt-5 text-center text-[11px] text-gray-400">នេះជាទិន្នន័យគំរូសម្រាប់បង្ហាញរូបរាងទំព័រ។ វីដេអូ និងតំណភ្ជាប់មិនទាន់ដំណើរការទេ។</p>
      </div>
    </div>
  )
}
