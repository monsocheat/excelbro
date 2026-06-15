import { promises as fs } from 'fs'
import PageShell from '../../components/PageShell'
import ListingPage from '../../components/ListingPage'

const formulas = [
  { href: '/formulas/financial', tag: 'គណនេយ្យករ', title: 'Financial Functions', description: 'រូបមន្តហិរញ្ញវត្ថុ (Financial Formulas) សំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគណនាការប្រាក់ ការវិនិយោគ និងការបង់ប្រាក់ផ្សេងៗ' },
  { href: '/formulas/logical', tag: 'តក្កវិទ្យា', title: 'Logical Functions', description: 'រួមមុខងាររូបមន្តតក្កវិជ្ជា (Logical Functions) សំខាន់ៗទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ' },
  { href: '/formulas/text', tag: 'តួរអក្សរ', title: 'Text Functions', description: 'រូមរូបមន្តខ្លីៗ និងងាយយល់អំពី គ្រប់មុខងារអត្ថបទ (Text Functions) ទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគ្រប់គ្រង និងកែច្នៃទិន្នន័យជាអក្សរ' },
  { href: '/formulas/lookup', tag: 'ស្វែងរក', title: 'Lookup & Reference Functions', description: 'រួមរូបមន្តស្វែងរក និងយោង (Lookup and Reference Functions) សំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីងាយស្រួលយល់ និងយកទៅប្រើប្រាស់បានងាយស្រួល' },
]

export const metadata = { title: 'រូបមន្ត Excel | Excel-bro ភាសារខ្មែរ' }

export default function FormulasPage() {
  return (
    <PageShell breadcrumb={[{ label: 'រូបមន្ត' }]}>
      <ListingPage
        title="រូបមន្ត Excel"
        description="រូបមន្ត Excel ដែលមានឧទាហរណ៍ច្បាស់លាស់ ពន្យល់ជាភាសាខ្មែរ"
        tag="រូបមន្ត"
        items={formulas}
      />
    </PageShell>
  )
}