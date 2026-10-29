import PageShell from '../../../../components/PageShell'
import DetailPage from '../../../../components/DetailPage'
import { meta, sections, relatedLinks } from './content'
import { generateMetadata } from '../../../../lib/functions/generateMetadata'

export const metadata = generateMetadata(meta)
console.log(metadata)
export const articleMeta = meta

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' },{label:`ក្រុមមុខងារស្វែងរក និងយោង`, href: '/functions/look-up-and-reference-function'}, { label: 'XLOOKUP' }]}>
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
