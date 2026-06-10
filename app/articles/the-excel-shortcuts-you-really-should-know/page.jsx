import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'ផ្លូវវែង Excel ដែលអ្នកគួរដឹង | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: '',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'ផ្លូវវែង Excel' }]}>
      <DetailPage
        tag="ផ្លូវវែង"
        title="ផ្លូវវែង Excel ដែលអ្នកគួរដឹង"
        description="មគ្គុទ្ទេសក៍ស្ដីពីផ្លូវវែង Excel ដែលមានប្រយោជន៍ច្រើនបំផុត សម្រាប់ Windows និង Mac ។"
        sections={[
          { heading: 'ផ្លូវវែងសំខាន់ — ឯកសារ', list: ['Ctrl+N — ឯកសារថ្មី', 'Ctrl+O — បើកឯកសារ', 'Ctrl+S — រក្សាទុក', 'Ctrl+W — បិទ', 'Ctrl+Z — Undo', 'Ctrl+Y — Redo'] },
          { heading: 'ផ្លូវវែង — ការរុករក', list: ['Ctrl+Home — ទៅក្រឡា A1', 'Ctrl+End — ទៅក្រឡាចុងក្រោយ', 'Ctrl+Arrow — ផ្លាស់ទីទៅ edge', 'Ctrl+G — Go To', 'F5 — Go To dialog'] },
          { heading: 'ផ្លូវវែង — ការជ្រើសរើស', list: ['Ctrl+A — ជ្រើសរើសទាំងអស់', 'Ctrl+Shift+End — ជ្រើសរើសទៅចុង', 'Shift+F8 — Add to selection', 'Ctrl+Space — ជ្រើសរើសជួរឈរ', 'Shift+Space — ជ្រើសរើសជួរដេក'] },
          { heading: 'ផ្លូវវែង — រូបមន្ត', list: ['F2 — Edit cell', 'F4 — Toggle absolute/relative', 'Ctrl+` — Show formulas', 'Alt+= — AutoSum', 'Ctrl+Enter — Fill selection'] },
          { heading: 'ផ្លូវវែង — ការធ្វើទ្រង់ទ្រាយ', list: ['Ctrl+B — Bold', 'Ctrl+I — Italic', 'Ctrl+U — Underline', 'Ctrl+1 — Format Cells dialog', 'Alt+H+H — Fill color'] },
        ]}
        relatedLinks={[
          { href: '/shortcuts', label: 'ផ្លូវវែង Excel ទាំងអស់' },
          { href: '/videos/shortcuts-for-excel-tables', label: 'វីដេអូ: ផ្លូវវែងតារាង Excel' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
