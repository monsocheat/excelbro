import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: '[TEST] Essential Excel Keyboard Shortcuts | Excel-bro' }

export const articleMeta = {
  tag: 'បូតុងរហ័ស',
  description: 'អត្ថបទសាកល្បងអំពី shortcut ដើម្បីពិនិត្យការស្វែងរក។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: '[TEST] Essential Excel Keyboard Shortcuts' }]}>
      <DetailPage
        tag="បូតុងរហ័ស"
        title="[TEST] Essential Excel Keyboard Shortcuts"
        description="អត្ថបទសាកល្បងអំពី shortcut ដើម្បីពិនិត្យការស្វែងរក។"
        sections={[
          {
            heading: 'អត្ថបទសាកល្បង',
            text: 'នេះជាអត្ថបទសាកល្បងប៉ុណ្ណោះ។ វាត្រូវបានបង្កើតឡើងដើម្បីពិនិត្យការបង្ហាញកាតអត្ថបទ ការស្វែងរក ការត្រងប្រភេទ និងការបែងចែកទំព័រ (pagination) នៅលើទំព័រអត្ថបទ Excel-bro។',
          },
          {
            heading: 'គោលបំណងនៃការសាកល្បង',
            list: [
              'ពិនិត្យថាអត្ថបទបង្ហាញតាមលំដាប់បានត្រឹមត្រូវ។',
              'សាកល្បងការស្វែងរកតាមចំណងជើង និងពាក្យគន្លឹះ។',
              'សាកល្បងតម្រងតាមប្រភេទអត្ថបទ។',
              'ពិនិត្យការប្តូរទំព័រ និងចំនួនអត្ថបទក្នុងមួយទំព័រ។',
            ],
          },
          {
            note: {
              title: 'ចំណាំ',
              text: 'អត្ថបទនេះមានស្លាក [TEST] ហើយគួរលុបចេញមុនពេលដាក់គេហទំព័រឱ្យប្រើប្រាស់ជាផ្លូវការ។',
            },
          },
        ]}
        relatedLinks={[{ href: '/articles', label: 'ត្រឡប់ទៅអត្ថបទទាំងអស់' }]}
      />
    </PageShell>
  )
}
