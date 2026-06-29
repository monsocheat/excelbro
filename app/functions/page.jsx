import { promises as fs } from 'fs'
import PageShell from '../../components/PageShell'
import ListingPage from '../../components/ListingPage'

const functions = [
  { href: '/functions/financial', tag: 'គណនេយ្យករ', title: 'Financial Functions', description: 'រូបមន្តហិរញ្ញវត្ថុ (Financial Formulas) សំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគណនាការប្រាក់ ការវិនិយោគ និងការបង់ប្រាក់ផ្សេងៗ' },
  { href: '/functions/logical', tag: 'តក្កវិទ្យា', title: 'Logical Functions', description: 'រួមមុខងាររូបមន្តតក្កវិជ្ជា (Logical Functions) សំខាន់ៗទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ' },
  { href: '/functions/text', tag: 'តួរអក្សរ', title: 'Text Functions', description: 'រូមរូបមន្តខ្លីៗ និងងាយយល់អំពី គ្រប់មុខងារអត្ថបទ (Text Functions) ទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគ្រប់គ្រង និងកែច្នៃទិន្នន័យជាអក្សរ' },
  { href: '/functions/look-up-and-reference-function', tag: 'ស្វែងរក', title: 'Lookup & Reference Functions', description: 'រួមរូបមន្តស្វែងរក និងយោង (Lookup and Reference Functions) សំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីងាយស្រួលយល់ និងយកទៅប្រើប្រាស់បានងាយស្រួល' },
]

export const metadata = { title: 'មុខងារ Excel | Excel-bro ភាសារខ្មែរ' }

export default function FormulasPage() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ' }]}>
      <ListingPage
        title="មុខងារ Excel"
        description="រូបមន្ត Excel ដែលមានឧទាហរណ៍ច្បាស់លាស់ ពន្យល់ជាភាសាខ្មែរ"
        tag="មុខងារ"
        items={functions}
      />
    </PageShell>
  )
}