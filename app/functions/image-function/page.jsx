import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'បញ្ចូលរូបភាពក្នុង Excel ដោយមុខងារ IMAGE | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'បង្ហាញរូបភាពនៅក្នុងក្រឡា Excel ពី URL ឬប្រភពផ្សេង។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' }, { label: 'IMAGE' }]}>
      <DetailPage
        tag="មុខងារ"
        title="មុខងារ IMAGE"
        description="បង្ហាញរូបភាពនៅក្នុងក្រឡា Excel ពី URL ឬប្រភពផ្សេង។"
        sections={[
          { heading: 'វាក្យសម្ពន្ធ', code: '=IMAGE(source, [alt_text], [sizing], [height], [width])' },
          { heading: 'តើយើងនឹងប្រើមុខងារ Image ដូចម្ដេច?',
            text: `មុខងារ IMAGE ប្រើសម្រាប់បញ្ចូលរូបភាពទៅក្នុងសែល (Cell) ពីប្រភពគេហទំព័រ (Web source) ណាមួយ រួមជាមួយអត្ថបទពិពណ៌នារូបភាពជំនួស 
            (Alternative text)។ អ្វីដែលអ្នកត្រូវធ្វើ គឺគ្រាន់តែវាយបញ្ចូលទៅក្នុងប្រអប់ទិន្នន័យនូវទម្រង់៖ =IMAGE(source, [alt_text], [sizing], [height], [width]) ដែលក្នុងនោះរួមមាន៖`,
              list: [`[ចាំបាច់] Source: គឺជា URL ("https") នៃឯកសាររូបភាព។ ទម្រង់ឯកសារដែលគាំទ្រមានដូចជា BMP, JPG/JPEG, GIF, TIFF, PNG, ICO, និង WEBP។`,
                `[ស្រេចចិត្ត] alt_text: អត្ថបទជំនួសសម្រាប់ពិពណ៌នាអំពីរូបភាព ដើម្បីជំនួយដល់ភាពងាយស្រួលក្នុងការមើល ឬយល់ (Accessibility)។`,
                `[ស្រេចចិត្ត] Sizing: កំណត់ទំហំវិមាត្រនៃរូបភាព។ វាមានតម្លៃខុសៗគ្នាជាច្រើនដូចជា៖`,
                `ដាក់លេខ 0 ត្រង់ប្រឡោះ Sizing: តម្រូវរូបភាពឱ្យល្មមនឹងប្រអប់ទិន្នន័យ ដោយរក្សាទម្រង់ដើម (Aspect ratio) របស់វា។`,
                `ដាក់លេខ 1 ត្រង់ប្រឡោះ Sizing: ពង្រីករូបភាពឱ្យពេញប្រអប់ទិន្នន័យ ដោយមិនខ្វល់ពីទម្រង់ដើមរបស់វាឡើយ។`,
                `ដាក់លេខ 2 ត្រង់ប្រឡោះ Sizing: រក្សាទំហំដើមរបស់រូបភាព ដែលទំហំនេះអាចនឹងធំជាងទំហំប្រអប់ទិន្នន័យ។`,
                `ដាក់លេខ 3 ត្រង់ប្រឡោះ Sizing: កំណត់ទំហំរូបភាពតាមចិត្ត ដោយប្រើប្រាស់ប៉ារ៉ាម៉ែត្រកម្ពស់ (Height) និងទទឹង (Width)។`,
                `[ស្រេចចិត្ត] Height និង Width: ប្រើប្រាស់បានតែជាមួយជម្រើស Sizing លេខ 3 ប៉ុណ្ណោះ ដើម្បីកំណត់កម្ពស់ និងទទឹងរបស់រូបភាព។`
            ]
          },
          { text: `ឧទាហរណ៍ ដូចមានបង្ហាញក្នុងរូបភាពខាងក្រោម យើងបានយករូបភាពរបស់ Iphone ហើយបានផ្លាស់ប្តូរទំហំរបស់វា នៅក្នុងប្រឡោះ Sizing`},
          { heading: 'ឧទាហរណ៍', code: '=IMAGE("https://example.com/logo.png", "Logo")' },
          { title:`image formula exapmle`,image:`/images/image formula example.png`},
          { heading: 'Arguments', list: ['source — URL របស់រូបភាព (https:// ចាំបាច់)', 'alt_text — អត្ថបទជំនួសសម្រាប់ accessibility', 'sizing — 0=ក្នុងក្រឡា 1=ពេញក្រឡា 2=width 3=custom', 'height/width — ទំហំ pixel (ប្រើជាមួយ sizing=3)'] },
          { heading: 'ចំណុចសំខាន់', list: ['មុខងារ Image មានតែ Excel 365 (Microsoft 365 Insider)', 'URL ត្រូវតែផ្ដើមដោយ https://', 'រូបភាពផ្ទុកពី internet — ត្រូវមាន Image URL'] },
        ]}
        relatedLinks={[
          { href: '/functions/search-function', label: 'មុខងារ SEARCH' },
          { href: '/functions', label: 'មើលមុខងារទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
