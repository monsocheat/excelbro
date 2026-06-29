import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'ផ្លូវវែង Excel ដែលអ្នកគួរដឹង | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'បូតុងរហ័ស',
  description: 'មគ្គុទ្ទេសក៍ស្ដីពីបូតុងរហ័ស Excel ដែលមានប្រយោជន៍ច្រើនបំផុត សម្រាប់ Windows និង Mac ។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'បូតុងរហ័ស Excel' }]}>
      <DetailPage
        tag="បូតុងរហ័ស"
        title="បូតុងរហ័ស (Excel Shortcut) ដែលអ្នកគួរដឹង"
        description="បូតុងរហ័ស Excel ដែលមានប្រយោជន៍ច្រើនបំផុត សម្រាប់ Windows និង Mac ។"
        sections={[
          { heading: 'បូតុងរហ័សសំខាន់ — ឯកសារ', list: ['Ctrl+N — បើកឯកសារថ្មី', 'Ctrl+O — បើកឯកសារ', 'Ctrl+S — រក្សាទុក', 'Ctrl+W — បិទ', 'Ctrl+Z — Undo', 'Ctrl+Y — Redo'] },
          { heading: 'បូតុងរហ័ស — ការរុករក', list: ['Ctrl+Home — ទៅក្រឡា A1', 'Ctrl+End — ទៅក្រឡាចុងក្រោយ', 'Ctrl+Arrow — ផ្លាស់ទីទៅ edge', 'Ctrl+G — Go To', 'F5 — Go To dialog'] },
          { heading: 'បូតុងរហ័ស — ការជ្រើសរើស', list: ['Ctrl+A — ជ្រើសរើសទាំងអស់', 'Ctrl+Shift+End — ជ្រើសរើសទៅចុង', 'Shift+F8 — Add to selection', 'Ctrl+Space — ជ្រើសរើសជួរឈរ', 'Shift+Space — ជ្រើសរើសជួរដេក'] },
          { heading: 'បូតុងរហ័ស — រូបមន្ត', list: ['F2 — Edit cell', 'F4 — Toggle absolute/relative', 'Ctrl+` — Show formulas', 'Alt+= — AutoSum', 'Ctrl+Enter — Fill selection'] },
          { heading: 'បូតុងរហ័ស — ការធ្វើទ្រង់ទ្រាយ', list: ['Ctrl+B — Bold', 'Ctrl+I — Italic', 'Ctrl+U — Underline', 'Ctrl+1 — Format Cells dialog', 'Alt+H+H — Fill color'] },
        ]}
        relatedLinks={[
          { href: '/shortcuts', label: 'បូតុងរហ័ស Excel ទាំងអស់' },
          { href: '/videos/shortcuts-for-excel-tables', label: 'វីដេអូ: បូតុងរហ័សតារាង Excel' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
