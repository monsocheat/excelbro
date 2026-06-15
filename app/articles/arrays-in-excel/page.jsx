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

          { heading: `១.តើអ្វីទៅ ជា​ Array នៅក្នុង Excel?`, 
            text: `ជាទូទៅ នៅក្នុងការប្រើប្រាស់ Excel ដោយមូលដ្ឋាន យើងតែងតែធ្វើការជាមួយ «ក្រឡាទិន្នន័យទោល» (Single Cell)
                  ដែលមានន័យថារូបមន្តមួយ គណនាសម្រាប់តែក្រឡាមួយប៉ុណ្ណោះ។ ប៉ុន្តែសម្រាប់ Array វាគឺជា
                  «បណ្តុំនៃតម្លៃទិន្នន័យ» ដែលត្រូវបានរៀបចំជាជួរដេក (Rows) ឬជាជួរឈរ (Columns) ឬទាំងពីររួមគ្នា (Two-
                  dimensional)។` ,
          },
          { 
            text: `ដូចគ្នានេះដែរ Array Formula គឺជារូបមន្តពិសេសមួយដែលអាចអនុវត្តការគណនាជាច្រើនលើសំណុំទិន្នន័យ (Array)
                  មួយ ឬច្រើន ហើយវាអាចផ្តល់លទ្ធផលមកវិញជាតម្លៃទោល ឬជាតម្លៃច្រើនក្នុងពេលតែមួយ (Spill range)។` ,
            code: `={1,2,3,4,5}  // អារេ ជួរដេក array horizontal`
          },
          {
            code: `={1;2;3;4;5}  // អារេ ជួរឈរ array vertical`
          },
          { 
            
            title: `អារេ ជួរឈរ array vertical និង អារេ ជួរដេក array horizontal`,
            images: [`/images/Horizontal Array.png`,`/images/vertical Array.png`]
          },

          { note: {
            title: "ចំណាំ៖",
            text: `នៅក្នុង Excel Versionចាស់ (Excel 2019 ចុះក្រោម) ដើម្បីបង្កើត Array Formula
            អ្នកត្រូវចុចគ្រាប់ចុច Ctrl + Shift + Enter រួមគ្នា ទើបទទួលបានរូបមន្តដែលមានសញ្ញាគ្នាបបិទបើក «{ }»។
            ប៉ុន្តែនៅក្នុង Excel 365 និងកំណែទម្រង់ថ្មីៗ មុខងារ Dynamic Arrays ត្រូវបានដាក់បញ្ចូល
            ហើយអនុញ្ញាតឱ្យយើងសរសេររូបមន្តធម្មតានៅក្នុងគ្នាបបិទបើក «{ }» ហើយចុច Enter នោះលទ្ធផលពង្រាយតាមក្រឡា (Spill)
            ដោយស្វ័យប្រវត្ត។ ហើយវាអាចគណនាជួរទាំងអស់ ក្នុងពេលតែមួយ ហើយធ្វើការពង្រាយទិន្នន័យតាមក្រឡា (Spill) ។` ,}
          },
          
          { heading: '២. ប្រភេទនៃ Array នៅក្នុង Excel', 
            fancyList: [
              {
                title: `One-Dimensional Array (អារេមួយវិមាត្រ)៖`,
                description: `ជាបណ្តុំទិន្នន័យដែលមានតែមួយជួរ ជាជួរឈរ (Vertical)
                              ឬជួរដេក (Horizontal)។`,
                example: `A1:A5`,
              },
              {
                title: `Two-Dimensional Array (អារេពីរវិមាត្រ)៖`,
                description:`ជាបណ្តុំទិន្នន័យដែលមានទាំងជួរឈរនិងជួរដេករួមគ្នាច្រើនជួរ
                            មានលក្ខណៈដូចជាតារាងមួយ។`,
                example:`A1:C5`,
              }
            ]
            // code: '={1,2,3,4,5}  // array horizontal\n={1;2;3;4;5}  // array vertical' 
          },

          { heading: 'Dynamic Array Formula (Excel 365)', code: '=FILTER(A2:C10, B2:B10="Apple")' ,
            image: `/images/Aarry example 1.png`,
          },

          {
            title: 'sort array example',
            code:'=SORT(A2:A20)',
            image: '/images/sort.png'
          },
          {
            title: 'unique array example',
            code:'=UNIQUE(A2:B10)',
            image: '/images/unique array example.png'
          },
          { heading: 'ចំណុចសំខាន់', list: [
            'Excel 365 គាំទ្រ Dynamic Arrays ដោយស្វ័យប្រវត្តិ',
            'Excel 2019 ចុះក្រោម ចាំបាច់ត្រូវចុច Ctrl+Shift+Enter',
            'Arrays បង្កើត (spill) ទៅក្រឡាបន្ទាប់ដោយស្វ័យប្រវត្តិ',
            'ប្រើ # (spill operator) ដើម្បីយោង spill range',
          ]},
          {
            warning: {
              title: "ប្រុងប្រយ័ត្ន",
              content: "ការប្រើ Array Formula លើទិន្នន័យធំៗអាចធ្វើឱ្យ Workbook ដំណើរការយឺត។"
            }
          },
          { heading: 'Spill Reference', code: '=SUM(A1#)  // បូកទិន្នន័យ spill ទាំងអស់' },
          {
            table: {
              headers: ["ឈ្មោះមុខងារ", "ទម្រង់រូបមន្ត (Syntax)","មុខងារចម្បង", "Excel Version"],
              rows: [
                ["=FILTER()", `=FILTER(A2:C100,B2:B100="ភ្នំពេញ")`,`ចម្រាញ់ទិន្នន័យយកតែជួរដេកណាដែលត្រូវនឹងលក្ខខណ្ឌដែលចង់បាន។`, "365"],
                ["=SORT()", `=SORT(A2:B100, 1, 1)`,`តម្រៀបទិន្នន័យពីតូចទៅធំឬពីធំទៅតូចដោយស្វ័យប្រវត្តតាមរូបមន្ត។`, "365"],
                ["=UNIQUE()",`=UNIQUE(A2:A100)`, `ទាញយកតែតម្លៃដែលមិនច្រំដែល (Unique values) ពីតារាងមកបង្ហាញ។`, "365"]
              ]
            }
          }
        ]}
        relatedLinks={[
          { href: '/formulas/combine-data-in-multiple-worksheets', label: 'រួមបញ្ចូលទិន្នន័យពីសន្លឹកជាច្រើន' },
          { href: '/articles', label: 'មើលអត្ថបទទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
