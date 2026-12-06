import Link from 'next/link'
import PageShell from '../../components/PageShell'
import FunctionHeroSearch from '../../components/FunctionHeroSearch'
import { featuredFunctions } from '../../lib/data'

const functionCategories = [
  { href: '/functions/financial', tag: 'ហិរញ្ញវត្ថុ', title: 'Financial Functions', description: 'រូបមន្តហិរញ្ញវត្ថុសំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគណនាការប្រាក់ ការវិនិយោគ និងការបង់ប្រាក់ផ្សេងៗ' },
  { href: '/functions/logical', tag: 'តក្កវិជ្ជា', title: 'Logical Functions', description: 'ស្វែងយល់ពីមុខងាររូបមន្តតក្កវិជ្ជាសំខាន់ៗទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ' },
  { href: '/functions/text', tag: 'អត្ថបទ', title: 'Text Functions', description: 'រៀនមុខងារអត្ថបទនៅក្នុង Excel ដើម្បីគ្រប់គ្រង និងកែច្នៃទិន្នន័យជាអក្សរ' },
  { href: '/functions/look-up-and-reference-function', tag: 'ស្វែងរក និងយោង', title: 'Lookup & Reference Functions', description: 'រៀនមុខងារស្វែងរក និងយោងសំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ' },
]

export const metadata = { title: 'មុខងារ Excel | Excel-bro ភាសារខ្មែរ' }

export default function FunctionsPage() {
  // Keep every published individual function page searchable, not only featured items.
  const individualFunctions = [
    {
      title: 'មុខងារ VLOOKUP',
      tag: 'ស្វែងរក និងយោង',
      description: 'ស្វែងរកទិន្នន័យក្នុងតារាងតាមជួរឈរ។',
      searchTerms: 'VLOOKUP V LOOKUP vertical lookup ស្វែងរកតាមជួរឈរ',
      href: '/functions/look-up-and-reference-function/vlookup-function',
    },
    {
      title: 'មុខងារ HLOOKUP',
      tag: 'ស្វែងរក និងយោង',
      description: 'ស្វែងរកទិន្នន័យក្នុងតារាងតាមជួរដេក។',
      searchTerms: 'HLOOKUP H LOOKUP horizontal lookup ស្វែងរកតាមជួរដេក',
      href: '/functions/look-up-and-reference-function/hlookup-function',
    },
    {
      title: 'មុខងារ XLOOKUP',
      tag: 'ស្វែងរក និងយោង',
      description: 'ស្វែងរកតម្លៃក្នុងជួរទិន្នន័យ និងបង្ហាញលទ្ធផលដែលត្រូវគ្នា។',
      searchTerms: 'XLOOKUP X LOOKUP lookup modern lookup',
      href: '/functions/look-up-and-reference-function/xlookup-function',
    },
    {
      title: 'មុខងារ LOOKUP',
      tag: 'ស្វែងរក និងយោង',
      description: 'ស្វែងរកតម្លៃក្នុងជួរដេក ឬជួរឈរតែមួយ។',
      searchTerms: 'LOOKUP lookup',
      href: '/functions/look-up-and-reference-function/lookup-function',
    },
    {
      title: 'មុខងារ ADDRESS',
      tag: 'ស្វែងរក និងយោង',
      description: 'បង្កើតអាសយដ្ឋានក្រឡា ដោយប្រើលេខជួរដេក និងជួរឈរ។',
      searchTerms: 'ADDRESS cell reference cell address',
      href: '/functions/look-up-and-reference-function/address-function',
    },
  ]

  const searchableItems = [
    ...functionCategories,
    ...individualFunctions,
    ...featuredFunctions.map((item) => ({
      ...item,
      searchTerms: `${item.title.replace('មុខងារ ', '')} ${item.searchTerms || ''}`,
    })),
  ]

  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ' }]}>
      <FunctionHeroSearch items={searchableItems} />
      <hr />
      <div className="mx-auto max-w-6xl px-4 py-10 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">ស្វែងរកតាមប្រភេទមុខងារ</h2>
          <p className="mt-2 text-sm text-gray-500">
            ជ្រើសរើសប្រភេទមុខងារ Excel ដើម្បីចាប់ផ្ដើមរៀន។
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {functionCategories.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <span className="self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{item.tag}</span>
              <h3 className="text-base font-semibold text-gray-900 transition group-hover:text-blue-700">{item.title}</h3>
              <p className="text-sm leading-6 text-gray-500">{item.description}</p>
              <span className="mt-2 text-sm font-semibold text-blue-700">ស្វែងយល់បន្ថែម →</span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
