import Link from 'next/link'

export default function ArticleRow({ tag, title, description, href }) {
  return (
    <Link
      href={href}
      className="flex gap-4 py-3 border-b border-gray-100 last:border-none group items-start hover:bg-gray-50/50 -mx-2 px-2 rounded-lg transition-colors"
    >
      <span className="tag shrink-0 mt-0.5">{tag}</span>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand transition-colors leading-snug">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{description}</p>
        )}
      </div>
      <svg
        className="w-4 h-4 text-gray-300 group-hover:text-brand shrink-0 mt-0.5 transition-colors ml-auto"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  )
}
