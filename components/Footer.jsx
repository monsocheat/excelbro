import Link from 'next/link'
import { footerLinks } from '../lib/data'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Logo + tagline */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-900 mb-2">
            <span className="flex items-center justify-center w-7 h-7 bg-brand rounded-md">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <path d="M4 7l6 6 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Excel-bro
          </Link>
          <p className="text-xs text-gray-400">រៀន Excel ភ្លាមៗ · ច្បាស់លាស់ · ទាន់ការ</p>
        </div>

        {/* Footer links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-gray-500 hover:text-brand transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <span>© {new Date().getFullYear()} Excel-bro · រក្សាសិទ្ធិគ្រប់យ៉ាង</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-brand transition-colors">ឯកជនភាព</Link>
            <Link href="/terms" className="hover:text-brand transition-colors">លក្ខខណ្ឌ</Link>
            <Link href="/sitemap" className="hover:text-brand transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
