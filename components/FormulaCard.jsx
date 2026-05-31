import Link from 'next/link'

export default function FormulaCard({ tag, title, description, href }) {
  return (
    <Link href={href} className="card group flex flex-col gap-2 hover:shadow-sm">
      <span className="tag self-start">{tag}</span>
      <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand transition-colors leading-snug">
        {title}
      </h3>
      {description && (
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{description}</p>
      )}
    </Link>
  )
}
