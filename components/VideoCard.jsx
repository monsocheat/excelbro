import Link from 'next/link'

export default function VideoCard({ category, title, duration, href }) {
  return (
    <Link href={href} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer flex flex-col">
      {/* Thumbnail */}
      <div className="relative bg-brand/10 h-28 flex items-center justify-center">
        <div className="w-11 h-11 rounded-full bg-brand/20 flex items-center justify-center group-hover:bg-brand/30 transition-colors">
          <svg className="w-5 h-5 text-brand ml-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </div>
        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded font-mono">
          {duration}
        </span>
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <span className="text-xs font-semibold text-brand">{category}</span>
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand transition-colors leading-snug line-clamp-2">
          {title}
        </h3>
      </div>
    </Link>
  )
}
