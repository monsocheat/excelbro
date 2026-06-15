import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'លំដាប់ថ្ងៃ | Exceljet ខ្មែរ' }

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'រូបមន្ត', href: '/formulas' }, { label: 'លំដាប់ថ្ងៃ' }]}>
      <DetailPage
        tag="ស៊េរីកាលបរិច្ឆេទ"
        title="លំដាប់ថ្ងៃ"
        description="បង្ហាញថ្ងៃជាលំដាប់ដោយប្រើ SEQUENCE ជាមន្ត Excel ក្នុងការទទួលបានកាលបរិច្ឆេទ។"
        sections={[
          { heading: 'រូបមន្ត', code: '=SEQUENCE(7, 1, TODAY(), 1)' },
          { heading: 'ការពន្យល់ arguments', list: ['7 — ចំនួនថ្ងៃ (ជួរដេក)', '1 — ចំនួនជួរឈរ', 'TODAY() — ចំណុចចាប់ផ្ដើម', '1 — ជំហានបង្កើន (១ ថ្ងៃ)'] },
          { heading: 'លំដាប់ ១ ខែ', code: '=SEQUENCE(30, 1, DATE(2024,1,1), 1)' },
          { heading: 'ចំណុចសំខាន់', text: 'SEQUENCE ត្រូវការ Excel 365 ឬ Excel 2021+។ ធ្វើទ្រង់ទ្រាយក្រឡាជាកាលបរិច្ឆេទ ដើម្បីបង្ហាញលទ្ធផល។' },
        ]}
        relatedLinks={[
          { href: '/formulas/combine-data-in-multiple-worksheets', label: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន' },
          { href: '/functions#date-and-time', label: 'មុខងារកាលបរិច្ឆេទ' },
          { href: '/formulas', label: 'មើលរូបមន្តទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
