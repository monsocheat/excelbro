import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'លេខចៃដន្យ Random Number ក្នុង Excel | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: 'លេខចៃដន្យ Random Number ក្នុង Excel | Excel-bro ភាសារខ្មែរ',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'Seeded Random Number' }]}>
      <DetailPage
        tag="រូបមន្ត"
        title="Random Number ក្នុង Excel"
        description="ធ្វើជំទំជាលំដាប់ ដោយគ្មានការផ្លាស់ប្ដូររាល់ពេលដែលឯកសារបើក ។"
        sections={[
          { heading: 'បញ្ហារបស់ RAND()', text: 'RAND() និង RANDBETWEEN() គណនាឡើងវិញរៀងរាល់ពេលដែល Excel recalculate ។ ដូច្នេះ លទ្ធផលផ្លាស់ប្ដូររាល់ពេល — ដែលធ្វើឱ្យការប្រើប្រាស់ seeded random ពិបាក ។' },
          { heading: 'វិធី 1 — Paste as Values', code: '// 1. បញ្ចូល =RANDBETWEEN(1,100) ក្នុង A1\n// 2. Copy\n// 3. Paste Special > Values (Ctrl+Shift+V)\n// ឥឡូវ A1 ជាតម្លៃ static' },
          { heading: 'វិធី 2 — ប្រើ LET ជាមួយ seed', code: '=LET(seed, 42,\n  MOD(seed * 1664525 + 1013904223, 2^32) / 2^32\n)' },
          { heading: 'ចំណុចសំខាន់', list: [
            'Paste as Values គឺជាវិធីងាយបំផុត',
            'Excel មិនមាន true seeded random built-in',
            'ប្រើ LCG algorithm សម្រាប់ pseudo-random',
            'VBA អាចធ្វើ seeded random ពិតប្រាកដ',
          ]},
        ]}
        relatedLinks={[
          { href: '/articles/arrays-in-excel', label: 'Array ក្នុង Excel' },
          { href: '/formulas/sequence-of-days', label: 'លំដាប់ថ្ងៃ' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
