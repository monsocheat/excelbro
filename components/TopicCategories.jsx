import Link from 'next/link'
import { topicCategories } from '../lib/data'

export default function TopicCategories() {
  return (
    <section className="py-8 px-4 border-b border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div className="section-title">
          <h2 className="text-xl section-heading">ប្រធានបទតាមប្រភេទ</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {topicCategories.map((cat) => (
            <div key={cat.title}>
              <Link
                href={cat.href}
                className="text-sm font-semibold text-gray-900 hover:text-brand transition-colors block mb-3"
              >
                {cat.title}
              </Link>
              <ul className="flex flex-col gap-2">
                {cat.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs text-gray-500 hover:text-brand transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
