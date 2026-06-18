import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន | Excel-bro ភាសារខ្មែរ' }

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'រូបមន្ត', href: '/formulas' }, { label: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន' }]}>
      <DetailPage
        tag="អារ៉េថាមវន្ត"
        title="រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន"
        description="ប្រើ VSTACK និង FILTER ដើម្បីស្រង់ និងរួមបញ្ចូលទិន្នន័យពីសន្លឹករបស់ Excel ជាច្រើនក្នុងពេលតែមួយ។"
        sections={[
          { heading: 'រូបមន្ត', code: '=VSTACK(Sheet1!A2:C10, Sheet2!A2:C10, Sheet3!A2:C10)' },
          { heading: 'របៀបដំណើរការ', text: 'VSTACK ភ្ជាប់ arrays ឬជួរបញ្ឈរ។ អ្នកអាចចូលរួមសន្លឹកជាច្រើនដោយបំពេញ VSTACK ជាមួយឯកសារយោងសន្លឹកនីមួយៗ។' },
          { heading: 'ចំណុចសំខាន់', list: ['VSTACK ត្រូវការ Excel 365 ឬ Excel 2021+', 'ជួរទាំងអស់ត្រូវមានចំនួនជួរឈរដូចគ្នា', 'ប្រើ FILTER រួមគ្នាដើម្បីច្រោះទិន្នន័យ'] },
          { heading: 'ឧទាហរណ៍ជាមួយ FILTER', code: '=VSTACK(FILTER(Sheet1!A:C,Sheet1!A:A<>""),FILTER(Sheet2!A:C,Sheet2!A:A<>""))' },
        ]}
        relatedLinks={[
          { href: '/formulas/sequence-of-days', label: 'លំដាប់ថ្ងៃ' },
          { href: '/functions/sumproduct-function', label: 'មុខងារ SUMPRODUCT' },
          { href: '/formulas', label: 'មើលរូបមន្តទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
