import PageShell from "../../components/PageShell"

export const metadata = { title: 'លក្ខខណ្ឌ | Excel-bro ខ្មែរ' }

export default function TermsPage() {
  const sections = [
    { title: 'ការទទួលយក', text: 'ដោយការចូលមកកាន់គេហទំព័ររបស់យើង​ (Excel-bro) លោកអ្នកបានយល់ព្រមនឹងលក្ខខណ្ឌទាំងនេះ។' },
    { title: 'ការប្រើប្រាស់', text: 'មាតិកានៅលើ Excel-bro ភាសារខ្មែរ ត្រូវបានផ្ដល់ជូនសម្រាប់គោលបំណងអប់រំ។ មិនអាចចម្លង ឬចែករំលែកដោយគ្មានការអនុញ្ញាត។' },
    { title: 'ការទទួលខុសត្រូវ', text: 'យើងខិតខំផ្ដល់ព័ត៌មានត្រឹមត្រូវ ប៉ុន្តែមិនធានាចំពោះភាពត្រឹមត្រូវ។ ការប្រើប្រាស់ Excel ក្នុងបរិបទជាក់ស្ដែង អ្នកគួរពិនិត្យពីជំនាញ Excel expert។' },
    { title: 'ការផ្លាស់ប្ដូរ', text: 'យើងរក្សាសិទ្ធិក្នុងការផ្លាស់ប្ដូរលក្ខខណ្ឌទាំងនេះគ្រប់ពេល។ ការប្រើប្រាស់បន្តបន្ទាប់ពីការផ្លាស់ប្ដូរ ចាត់ទុកថាយល់ព្រម។' },
  ]

  return (
    <PageShell breadcrumb={[{ label: 'លក្ខខណ្ឌ' }]}>
      <div className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <span className="tag mb-3 inline-block">លក្ខខណ្ឌ</span>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">លក្ខខណ្ឌប្រើប្រាស់</h1>
          <p className="text-xs text-gray-400 mb-8">បច្ចុប្បន្នភាពចុងក្រោយ: ២០២៤</p>
          <div className="flex flex-col gap-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-sm font-semibold text-gray-900 mb-2 pb-2 border-b border-gray-200">{s.title}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
