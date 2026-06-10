import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'ការធ្វើម៉ូដែលច្បាប់ ៤% | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: '',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'ច្បាប់ ៤% ចូលនិវត្តន៍' }]}>
      <DetailPage
        tag="រូបមន្ត"
        title="ការធ្វើម៉ូដែលច្បាប់ ៤% នៃការចូលនិវត្តន៍ក្នុង Excel"
        description="ការណែនាំស្ដីពីការធ្វើម៉ូដែលហិរញ្ញវត្ថុ ដើម្បីពិនិត្យផែនការចូលនិវត្តន៍ ។"
        sections={[
          { heading: 'ច្បាប់ ៤% គឺជាអ្វី?', text: 'ច្បាប់ ៤% ណែនាំថា អ្នកអាចដកប្រាក់ ៤% ពីសន្សំចូលនិវត្តន៍ ជារៀងរាល់ឆ្នាំ ដោយគ្មានការអស់ប្រាក់ក្នុងរយៈពេល ៣០ ឆ្នាំ ។' },
          { heading: 'រូបមន្តមូលដ្ឋាន', code: '// ចំនួនទឹកប្រាក់ត្រូវការ\n=Annual_Expenses / 0.04\n\n// ឧ: ចំណាយ $40,000/ឆ្នាំ\n=$40,000 / 0.04 = $1,000,000' },
          { heading: 'ម៉ូដែល Excel', code: '// ការដកប្រាក់ប្រចាំឆ្នាំ\n=PMT(return_rate - inflation, years, -portfolio, 0)\n\n// ពិនិត្យ portfolio balance\n=FV(net_return, year, -withdrawal, initial_balance)' },
          { heading: 'Variable ចំបង', list: [
            'Portfolio ដើម — ចំនួនទឹកប្រាក់ចូលនិវត្តន៍',
            'អត្រាប្រាក់ចំណេញ — ជាទូទៅ 6-7% ក្នុង 1 ឆ្នាំ',
            'អតិផរណា — ជាទូទៅ 2-3%',
            'រយៈពេល — ២០-៣០ ឆ្នាំ',
            'ការដក — ៤% ក្នុង 1 ឆ្នាំ',
          ]},
        ]}
        relatedLinks={[
          { href: '/functions#financial', label: 'មុខងារហិរញ្ញវត្ថុ' },
          { href: '/articles/arrays-in-excel', label: 'Array ក្នុង Excel' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
