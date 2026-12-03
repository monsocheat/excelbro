import Link from 'next/link'

const popularTopics = ['VLOOKUP', 'IF', 'SUMIF', 'INDEX MATCH', 'COUNTIF', 'PIVOT TABLE']

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-4 py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            រៀន Excel ជាភាសាខ្មែរ
          </div>

          <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:mx-0 lg:text-6xl">
            ធ្វើការជាមួយ Excel
            <span className="mt-1 block text-emerald-600">ឱ្យកាន់តែឆ្លាតវៃ</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            រៀនរូបមន្ត មុខងារ និងបច្ចេកទេស Excel តាមរយៈការពន្យល់ជាភាសាខ្មែរ
            ឧទាហរណ៍ជាក់ស្ដែង និងមេរៀនដែលអាចយកទៅប្រើក្នុងការងារបានភ្លាមៗ។
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row lg:mx-0">
            <Link
              href="/formulas"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              ស្វែងយល់អំពី Excel <span className="ml-2">→</span>
            </Link>
            <Link
              href="/articles"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              អានអត្ថបទ
            </Link>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              ប្រធានបទដែលគេស្វែងរកញឹកញាប់
            </p>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {popularTopics.map((term) => (
                <Link
                  key={term}
                  href={`/search?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-200/60 to-sky-200/60 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">X</div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Excel-bro</p>
                  <p className="text-xs text-slate-400">រៀនតាមរយៈការអនុវត្ត</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">មេរៀន Excel</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-lg bg-emerald-50 p-3">
                <p className="font-bold text-emerald-700">fx</p>
                <p className="mt-1 text-slate-600">រូបមន្ត</p>
              </div>
              <div className="rounded-lg bg-sky-50 p-3">
                <p className="font-bold text-sky-700">ƒx</p>
                <p className="mt-1 text-slate-600">មុខងារ</p>
              </div>
              <div className="rounded-lg bg-amber-50 p-3">
                <p className="font-bold text-amber-700">⌘</p>
                <p className="mt-1 text-slate-600">បូតុងរហ័ស</p>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-slate-200">
              <div className="grid grid-cols-4 bg-slate-50 text-center text-xs font-semibold text-slate-500">
                {['A', 'B', 'C', 'D'].map((cell) => <div key={cell} className="border-r border-slate-200 py-2 last:border-r-0">{cell}</div>)}
              </div>
              <div className="grid grid-cols-4 text-center text-xs">
                {['Product', 'Qty', 'Price', 'Total', 'Pen', '12', '$2', '=B2*C2', 'Book', '5', '$4', '=B3*C3'].map((cell, index) => (
                  <div key={index} className={`border-r border-t border-slate-100 px-1 py-3 last:border-r-0 ${index % 4 === 3 && index > 3 ? 'bg-emerald-50 font-semibold text-emerald-700' : 'text-slate-600'}`}>
                    {cell}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-slate-900 p-4 text-left">
              <p className="text-xs text-slate-400">ឧទាហរណ៍រូបមន្ត</p>
              <p className="mt-2 font-mono text-sm text-emerald-300">=SUM(B2:B10)</p>
              <p className="mt-2 text-xs text-slate-300">គណនាផលបូកទិន្នន័យក្នុងជួរក្រឡា</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-xs font-semibold text-emerald-700">រៀន · អនុវត្ត · អភិវឌ្ឍ</p>
          </div>
        </div>
      </div>
    </section>
  )
}
