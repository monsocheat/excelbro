import PageShell from "../../components/PageShell"
import DetailPage from "../../components/DetailPage"

export const metadata = { title: 'បូតុងរហ័ស | Excel-bro ភាសារខ្មែរ' }

export default function shortcutsPage() {
    return(
        <PageShell breadcrumb={[{label:'បូតុងរហ័ស'}]}>
            <DetailPage
                tag='បូតុងរហ័ស'
                title='បូតុងរហ័ស'
                description='បូតុងរហ័ស'
                section={[
                    { heading: 'បូតុងរហ័ស', text:'sdlfjlasfjlsf'}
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