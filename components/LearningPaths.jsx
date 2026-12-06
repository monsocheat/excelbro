import Link from 'next/link'

const learningPaths = [
  {
    number: '1',
    title: 'Basic Excel',
    description: 'មូលដ្ឋាន Excel\nសម្រាប់អ្នកចាប់ផ្ដើមថ្មី',
    tone: 'green',
    action: 'ចាប់ផ្ដើម',
    icon: 'excel',
  },
  {
    number: '2',
    title: 'Intermediate',
    description: 'រូបមន្ត និងមុខងារ\nដែលប្រើប្រាស់ជាញឹកញាប់',
    tone: 'blue',
    action: 'ចាប់ផ្ដើម',
    icon: 'formula',
  },
  {
    number: '3',
    title: 'Advanced Excel',
    description: 'Pivot Table និង\nDashboard',
    tone: 'lime',
    action: 'ចាប់ផ្ដើម',
    icon: 'chart',
  },
  {
    number: '4',
    title: 'VBA & Automation',
    description: 'ស្វ័យប្រវត្តិកម្ម និង\nបង្កើតការងារឱ្យរហ័ស',
    tone: 'purple',
    action: 'ចាប់ផ្ដើម',
    icon: 'code',
  },
  {
    number: '5',
    title: 'Practical Projects',
    description: 'ការអនុវត្តជាមួយគម្រោង\nសម្រាប់ការងារពិត',
    tone: 'amber',
    action: 'ចាប់ផ្ដើម',
    icon: 'idea',
  },
]

const toneStyles = {
  green: {
    card: 'border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100/70',
    number: 'bg-emerald-600',
    action: 'text-emerald-700',
    accent: 'text-emerald-600',
  },
  blue: {
    card: 'border-blue-100 bg-gradient-to-br from-blue-50 to-blue-100/80',
    number: 'bg-blue-500',
    action: 'text-blue-600',
    accent: 'text-blue-600',
  },
  lime: {
    card: 'border-green-100 bg-gradient-to-br from-green-50 to-lime-100/70',
    number: 'bg-green-600',
    action: 'text-green-700',
    accent: 'text-green-600',
  },
  purple: {
    card: 'border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-100/80',
    number: 'bg-blue-700',
    action: 'text-blue-800',
    accent: 'text-blue-700',
  },
  amber: {
    card: 'border-amber-100 bg-gradient-to-br from-amber-50 to-orange-100/70',
    number: 'bg-amber-500',
    action: 'text-amber-700',
    accent: 'text-amber-600',
  },
}

function PathIllustration({ type }) {
  if (type === 'excel') {
    return (
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute right-0 top-1 h-12 w-12 rounded-md border-[3px] border-emerald-600 bg-white/80 shadow-sm">
          <div className="grid h-full grid-cols-3 grid-rows-3 gap-[2px] p-1">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} className="rounded-[1px] bg-emerald-200" />
            ))}
          </div>
        </div>
        <div className="relative -ml-3 flex h-11 w-11 items-center justify-center rounded-md border-2 border-emerald-700 bg-emerald-600 text-2xl font-bold text-white shadow-md">
          X
        </div>
      </div>
    )
  }

  if (type === 'formula') {
    return (
      <div className="flex h-16 w-16 items-center justify-center">
        <span className="font-serif text-6xl font-bold italic leading-none text-blue-600">ƒx</span>
      </div>
    )
  }

  if (type === 'chart') {
    return (
      <svg viewBox="0 0 80 72" className="h-16 w-16" fill="none" aria-hidden="true">
        <path d="M9 62H72" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        <rect x="15" y="39" width="12" height="23" rx="2" fill="#16A34A" />
        <rect x="34" y="28" width="12" height="34" rx="2" fill="#22A06B" />
        <rect x="53" y="15" width="12" height="47" rx="2" fill="#38BDF8" />
        <path d="M18 32L37 20L51 24L70 5" stroke="#15803D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M58 5H70V17" stroke="#15803D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (type === 'code') {
    return (
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-900 text-3xl font-bold text-white shadow-md">
        <span className="font-mono">&lt;/&gt;</span>
      </div>
    )
  }

  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
      <path d="M40 8V2M15 19L10 14M65 19L70 14M8 40H2M72 40H78" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 49C25 39 18 35 18 27C18 15 27 8 40 8C53 8 62 15 62 27C62 35 55 40 55 49V54H25V49Z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
      <path d="M33 57H47M35 63H45M37 68H43" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
      <path d="M41 20L33 34H41L37 45L49 29H41L45 20H41Z" fill="#F59E0B" />
    </svg>
  )
}

export default function LearningPaths() {
  return (
    <section id="learning-paths" className="border-b border-slate-100 bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <svg viewBox="0 0 40 40" className="h-7 w-7" fill="currentColor" aria-hidden="true">
                <path d="M20 3L36 11L20 19L4 11L20 3Z" />
                <path d="M4 18L20 26L36 18V23L20 31L4 23V18Z" />
                <path d="M4 29L20 37L36 29V33L20 41L4 33V29Z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Learning Paths</h2>
              <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
                រៀន Excel តាមកម្រិត ពីមូលដ្ឋានរហូតដល់ជំនាញកម្រិតខ្ពស់
              </p>
            </div>
          </div>

          <Link
            href="#learning-paths"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-600 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            រៀនតាមលំដាប់ <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-5">
          {learningPaths.map((path) => {
            const styles = toneStyles[path.tone]

            return (
              <article
                key={path.number}
                className={`group relative flex min-h-[148px] min-w-[258px] snap-start flex-col justify-between overflow-hidden rounded-2xl border p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:min-w-0 sm:p-4 ${styles.card}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm ${styles.number}`}>
                        {path.number}
                      </span>
                      <h3 className="text-sm font-bold leading-tight text-slate-800 sm:text-[15px]">
                        {path.title}
                      </h3>
                    </div>
                    <p className="whitespace-pre-line text-xs leading-5 text-slate-600 sm:text-[13px]">
                      {path.description}
                    </p>
                  </div>
                  <div className="mt-4 shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <PathIllustration type={path.icon} />
                  </div>
                </div>

                <Link
                  href="#learning-paths"
                  aria-label={`ចាប់ផ្ដើមរៀន ${path.title}`}
                  className={`mt-3 inline-flex w-fit items-center gap-1 text-xs font-bold ${styles.action}`}
                >
                  {path.action} <span aria-hidden="true" className="text-base leading-none">→</span>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
