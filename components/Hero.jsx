
import Link from 'next/link'

const popularTopics = ['VLOOKUP', 'XLOOKUP', 'HLOOKUP', 'SEARCH', 'SUMPRODUCT', 'ADDRESS']

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-emerald-100
        bg-gradient-to-br from-emerald-50 via-white to-brand-light
        px-4 py-10 sm:py-12 lg:bg-none lg:py-14"
    >
      {/* Desktop background only */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative mx-auto grid max-w-5xl items-center gap-4 lg:grid-cols-[1.15fr_0.85fr]">

        {/* LEFT: Introduction */}
        <div className="text-center lg:text-left">

          <h1 className="mx-auto max-w-2xl text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:mx-0 lg:text-6xl">
            ធ្វើការជាមួយ Excel
            <span className="mt-1 block text-emerald-600">
              ឱ្យកាន់តែឆ្លាតវៃ
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
            រៀនរូបមន្ត មុខងារ និងបច្ចេកទេស Excel តាមរយៈការពន្យល់ជាភាសាខ្មែរ
            ឧទាហរណ៍ជាក់ស្ដែង និងមេរៀនដែលអាចយកទៅប្រើក្នុងការងារបានភ្លាមៗ។
          </p>

          {/* Buttons */}
          <div className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row sm:justify-center lg:mx-0 lg:justify-start">
            <Link
              href="/formulas"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              រៀនរូបមន្ត Excel <span className="ml-2">→</span>
            </Link>

            <Link
              href="/articles"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              អានអត្ថបទ
            </Link>
          </div>

          {/* Popular topics */}
          <div className="mt-6 sm:mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              ប្រធានបទពេញនិយម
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
      </div>
    </section>
  )
}
