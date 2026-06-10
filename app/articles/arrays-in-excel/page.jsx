//app/articles/arrays-in-excel/page.jsx
import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'


export const metadata = { title: 'Array ក្នុង Excel | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'រូបមន្ត',
  description: 'ការណែនាំអំពី arrays ក្នុង Excel ដើម្បីដោះស្រាយបញ្ហាស្មុគ្រស្មាញ ។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'អត្ថបទ', href: '/articles' }, { label: 'Array ក្នុង Excel' }]}>
      <DetailPage
        tag="រូបមន្ត"
        title="Array ក្នុង Excel"
        description="ការណែនាំអំពី arrays ក្នុង Excel ដើម្បីដោះស្រាយបញ្ហាស្មុគ្រស្មាញ ។"
        sections={[
          { heading: 'ស្វែងយល់ពីអានុភាពនៃ Array និង Array Formula ក្នុងMicrosoft Excel', 
            text: `នៅក្នងយុគសម័យនេះ មានការវិភាគទិន្នន័យទ្រង់ទ្រាយធំ (Big Data) ការដែលអ្នកចេះប្រើ Microsoft Excel 
                  ត្រឹមកម្រិតមូលដ្ឋានមិនទាន់គ្រប់គ្រាន់សម្រាប់ដោះស្រាយបញ្ហារ ទិន្ន័យដ៏ស្មុគស្មាញ ឬធ្វើការវភាគទិន្ន័យ​ ក្នុងបរិមាណធំអោយបានលឿន 
                  និងមានប្រសិទ្ធិភាពខ្ពស់នោះទេ ។ នៅក្នុងចំណោមមុខងារ (Function) កម្រិតខ្ពស់របស់ Excel មានមុខងារមួយដែលត្រូវបានគេចាត់ទុកថាជា «អាវុធសម្ងាត់» 
                  របស់នាក់ជំនាញទិន្នន័យនោះគឺ Array (អារេ) និង Array Formula (រូបមន្តអារេ) ។ 
                  ក្នុងអត្ថបទនេះនឹងនាំអ្នកមកស្វែងយល់​បន្ថែម ឲ្យបានស៊ីជំរៅអំពីអ្វីទៅ Arrayរបៀបប្រើប្រាស់ និងអត្ថប្រយោជន៍ដ៏អស្ចារ្យរបស់វា ក្នុងការងារប្រចាំថ្ងៃ ។` 
          },

          { heading: `តើអ្វីទៅ ជា​ Array នៅក្នុង Excel?`, 
            text: `Array គឺជាបន្ទាត់ ឬជួរឈរ (ឬទាំងពីរ) នៃតម្លៃ ដែល Excel ដំណើរការក្នុងពេលតែមួយ។ Arrays ធ្វើឱ្យអ្នករូបមន្ត ធ្វើការដែលធ្វើមិនបានដោយរូបមន្តធម្មតា។` ,
            image:'/images/example.jpg',
            images:[
              '/images/example.jpg',
              '/images/example.jpg',
              '/images/example.jpg'
            ]
          },

          { heading: 'Array ស្ថិត (Static Array)', code: '={1,2,3,4,5}  // array horizontal\n={1;2;3;4;5}  // array vertical' 
          },

          { heading: 'Dynamic Array Formula (Excel 365)', code: '=FILTER(A2:C10, B2:B10="Apple")\n=SORT(A2:A20)\n=UNIQUE(A2:A50)' },
          { heading: 'ចំណុចសំខាន់', list: [
            'Excel 365 គាំទ្រ Dynamic Arrays ដោយស្វ័យប្រវត្តិ',
            'Excel 2019 ចាស់ ត្រូវការ Ctrl+Shift+Enter',
            'Arrays ផ្សព្វផ្សាយ (spill) ទៅក្រឡាជាប់ដោយស្វ័យប្រវត្តិ',
            'ប្រើ # (spill operator) ដើម្បីយោង spill range',
          ]},
          { heading: 'Spill Reference', code: '=SUM(A1#)  // បូកទិន្នន័យ spill ទាំងអស់' },
        ]}
        relatedLinks={[
          { href: '/formulas/combine-data-in-multiple-worksheets', label: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
