import Link from 'next/link'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import LearningPaths from '../components/LearningPaths'
import FormulaCard from '../components/FormulaCard'
import VideoCard from '../components/VideoCard'
import ArticleRow from '../components/ArticleRow'
import TopicCategories from '../components/TopicCategories'
import Footer from '../components/Footer'
import {
  featuredFormulas,
  featuredVideos,
  featuredFunctions,
  recentArticles,
} from '../lib/data'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 text-xl">
        <Hero />
        <LearningPaths />

        {/* ── Featured Formulas ── */}
        <section className="py-8 px-4 border-b border-gray-200">
          <div className="max-w-6xl mx-auto text-lg">
            <div className="section-title">
              <h2 className="section-heading">រូបមន្តពិសេស</h2>
              <Link href="/formulas" className="see-all-link">
                មើលរូបមន្តទាំងអស់ →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredFormulas.map((f) => (
                <FormulaCard key={f.id} {...f} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Videos ── */}
        <section className="py-8 px-4 border-b border-gray-200 bg-gray-50/50">
          <div className="max-w-6xl mx-auto">
            <div className="section-title">
              <h2 className="section-heading">វីដេអូពិសេស</h2>
              <Link href="/videos" className="see-all-link">
                មើលវីដេអូទាំងអស់ →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredVideos.map((v) => (
                <VideoCard key={v.id} {...v} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Functions ── */}
        <section className="py-8 px-4 border-b border-gray-200">
          <div className="max-w-6xl mx-auto">
            <div className="section-title">
              <h2 className="section-heading">មុខងារពិសេស</h2>
              <Link href="/functions" className="see-all-link">
                មើលមុខងារទាំងអស់ →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredFunctions.map((f) => (
                <FormulaCard key={f.id} {...f} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Recent Articles ── */}
        <section className="py-8 px-4 border-b border-gray-200 bg-gray-50/50">
          <div className="max-w-6xl mx-auto">
            <div className="section-title">
              <h2 className="section-heading">អត្ថបទថ្មីៗ</h2>
              <Link href="/articles" className="see-all-link">
                មើលអត្ថបទទាំងអស់ →
              </Link>
            </div>
            <div className="flex flex-col">
              {recentArticles.map((a) => (
                <ArticleRow key={a.id} {...a} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Topics by Category ── */}
        <TopicCategories />

        {/* ── CTA Banner ── */}
        <section className="py-12 px-4 bg-brand text-white text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="text-xl font-bold mb-2">ចូលរួមជាមួយសិស្ស Excel រាប់ពាន់នាក់</h2>
            <p className="text-brand-light text-sm mb-6 opacity-90">
              ទទួលបានការបណ្ដុះបណ្ដាល Excel ជាលំដាប់ ជាភាសាខ្មែរ ពី​ Excel-bro
            </p>
            <Link
              href="/training"
              className="inline-block bg-white text-brand font-semibold px-6 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            >
              ចាប់ផ្ដើមឥឡូវ →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
