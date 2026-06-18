import PageShell from '../../../../components/PageShell'
import DetailPage from '../../../../components/DetailPage'
import { title } from 'node:process'
import Link from 'next/link'
import { text } from 'node:stream/consumers'
import { list } from 'postcss'

export const metadata = { title: 'មុខងារ VLOOKUP | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'មុខងារ VLOOKUP ប្រើសម្រាប់ស្វែងរកទិន្នន័យ',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' }, { label: 'SEARCH' }]}>
      <DetailPage
        tag="មុខងារ"
        title="មុខងារ VLOOKUP"
        description="សូមប្រើប្រាស់ VLOOKUP ដែលជាមុខងារមួយស្ថិតក្នុងក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions) នៅពេលដែលអ្នកត្រូវការស្វែងរកទិន្នន័យនៅក្នុងជួរដេកទោល (Single row) ឬជួរឈរទោល (Single column) ណាមួយ ហើយចង់ទាញយកតម្លៃដែលមានទីតាំងដូចគ្នា (Same position) ពីជួរដេក ឬជួរឈរទីពីរមកបង្ហាញ។"
        sections={[
          { heading: 'វាក្យសម្ពន្ធ',            
            code: '=LOOKUP(lookup_value, lookup_vector, [result_vector])' 
          },
        ]}

        relatedLinks={[
          { href: '/functions/sumproduct-function', label: 'មុខងារ SUMPRODUCT' },
          { href: '/functions/image-function', label: 'មុខងារ IMAGE' },
          { href: '/functions', label: 'មើលមុខងារទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
