import PageShell from "../../components/PageShell"
import VideoListingPage from "../../components/VideoListingPage"

export const metadata = {
  title: 'វីដេអូ Excel | Excel-bro ភាសារខ្មែរ',
  description: 'រៀន Excel តាមរយៈមេរៀនវីដេអូជាភាសាខ្មែរ។',
}

export default function VideosPage() {
  return (
    <PageShell breadcrumb={[{ label: 'វីដេអូ' }]}>
      <VideoListingPage />
    </PageShell>
  )
}
