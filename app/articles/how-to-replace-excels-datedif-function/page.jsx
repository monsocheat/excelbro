import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'របៀបជំនួសសមុខ DATEDIF | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: 'របៀបជំនួសសមុខ DATEDIF ។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'DATEDIF' }]}>
      <DetailPage
        tag="រូបមន្ត"
        title="របៀបជំនួសសមុខ DATEDIF របស់ Excel"
        description="ពន្យល់ពីមុខងារ DATEDIF ចាស់ និងឧបករណ៍ស្ទើរដូចគ្នា ។"
        sections={[
          { heading: 'DATEDIF គឺជាអ្វី?', text: 'DATEDIF គឺជាមុខងារ Excel ចាស់ ដែល Microsoft លាក់ចេញ ប៉ុន្តែនៅតែដំណើរការ។ វាគណនាភាពខុសគ្នារវាងកាលបរិច្ឆេទពីរ ក្នុងឯកតា ថ្ងៃ ខែ ឬឆ្នាំ ។' },
          { heading: 'វាក្យសម្ពន្ធ', code: '=DATEDIF(start_date, end_date, unit)' },
          { heading: 'ឧទាហរណ៍', code: '=DATEDIF(A1, TODAY(), "Y")  // ចំនួនឆ្នាំ\n=DATEDIF(A1, TODAY(), "M")  // ចំនួនខែ\n=DATEDIF(A1, TODAY(), "D")  // ចំនួនថ្ងៃ' },
          { heading: 'ជំនួស Modern', code: '// គណនាអាយុ\n=YEARFRAC(birth_date, TODAY())\n\n// ភាពខុសគ្នាជាខែ\n=(YEAR(end)-YEAR(start))*12 + MONTH(end)-MONTH(start)' },
          { heading: 'ចំណុចប្រុងប្រយ័ត្ន', list: [
            'DATEDIF មិនបង្ហាញក្នុង IntelliSense',
            'start_date ត្រូវតែតូចជាង end_date',
            'Unit "YM" "YD" "MD" អាចមានកំហុស',
            'ប្រើ DAYS() ឬ YEARFRAC() ជំនួសវិញ',
          ]},
        ]}
        relatedLinks={[
          { href: '/articles/arrays-in-excel', label: 'Array ក្នុង Excel' },
          { href: '/functions#date-and-time', label: 'មុខងារកាលបរិច្ឆេទ' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
