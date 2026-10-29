import PageShell from '../../../../components/PageShell'
import DetailPage from '../../../../components/DetailPage'
import { meta, sections, relatedLinks } from './content'


export const metadata = { title: `${meta.tabTitle}` }

export const articleMeta = meta

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' },{label:`ក្រុមមុខងារស្វែងរក និងយោង`, href: '/functions/look-up-and-reference-function'}, { label: 'ADDRESS' }]}>
      <DetailPage
        tag={meta.tag}
        title={meta.title}
        description={meta.description}
        sections={sections}

        relatedLinks={relatedLinks}
      />
    </PageShell>
  )
}
