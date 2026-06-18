import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'រាប់ជួរដែលមានតម្លៃជាក់លាក់ | Excel-bro ភាសារខ្មែរ' }

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'រូបមន្ត', href: '/formulas' }, { label: 'រាប់ជួរដែលមានតម្លៃជាក់លាក់' }]}>
      <DetailPage
        tag="រាប់"
        title="រាប់ជួរដែលមានតម្លៃជាក់លាក់"
        description="ប្រើ COUNTIFS ដើម្បីរាប់ជួរក្នុងទំហំដែលមានលក្ខខណ្ឌច្រើន។"
        sections={[
          { heading: 'រូបមន្ត COUNTIF មូលដ្ឋាន', code: '=COUNTIF(A2:A100, "Apple")' },
          { heading: 'រូបមន្ត COUNTIFS (លក្ខខណ្ឌច្រើន)', code: '=COUNTIFS(A2:A100, "Apple", B2:B100, ">100")' },
          { heading: 'រាប់ជួរដែលមិនទទេ', code: '=COUNTA(A2:A100)' },
          { heading: 'ចំណុចសំខាន់', list: ['COUNTIF រាប់ដោយលក្ខខណ្ឌតែមួយ', 'COUNTIFS រាប់ដោយលក្ខខណ្ឌច្រើន', 'ប្រើ wildcards (* ?) ក្នុង criteria', 'លក្ខខណ្ឌ text ត្រូវដាក់ក្នុងសញ្ញា ""'] },
        ]}
        relatedLinks={[
          { href: '/functions/sumproduct-function', label: 'មុខងារ SUMPRODUCT' },
          { href: '/formulas', label: 'មើលរូបមន្តទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
