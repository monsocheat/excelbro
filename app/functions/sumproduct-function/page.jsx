import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'
import { table } from 'node:console'
import { headers } from 'next/headers'
import { title } from 'node:process'
import { Warning } from 'postcss'

export const metadata = { title: 'មុខងារ SUMPRODUCT | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'មុខងារ SUMPRODUCT គណនាផលបូកនៃផលគុណរវាងជួរទិន្នន័យ (Ranges) ឬអារេ (Arrays) ដែលត្រូវគ្នានិងគ្នា។ ប្រតិបត្តិការលំនាំដើមរបស់អនុគមន៍នេះគឺ ការគុណ ប៉ុន្តែវាក៏អាចយកទៅប្រើប្រាស់សម្រាប់ការបូក ដក និងចែកបានផងដែរ។',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' }, { label: 'SUMPRODUCT' }]}>
      <DetailPage
        tag="គណិតវិទ្យា"
        title="មុខងារ SUMPRODUCT"
        description="មុខងារ SUMPRODUCT គណនាផលបូកនៃផលគុណរវាងជួរទិន្នន័យ (Ranges) ឬអារេ (Arrays) ដែលmមានប្រវែងស្មើគ្នា។ ប្រតិបត្តិការលំនាំដើមរបស់រូបមន្ដនេះគឺ ការគុណ ប៉ុន្តែវាក៏អាចយកទៅប្រើប្រាស់សម្រាប់ការបូក ដក និងចែកបានផងដែរ។"
        sections={[
          {text: `នៅក្នុងឧទាហរណ៍នេះ យើងនឹងប្រើប្រាស់ SUMPRODUCT ដើម្បីរកចំនួនលក់សរុប (Total sales) សម្រាប់មុខទំនិញ និងទំហំណាមួយជាក់លាក់៖`},
          { heading: 'វាក្យសម្ពន្ធ', code: '=SUMPRODUCT(array1, [array2], [array3], ...)' },
          { heading: 'ឧទាហរណ៍ការអនុវត្តជាក់ស្តែង', text:`ឧបមាថាអ្នកមានតារាងទិន្នន័យលក់ដូរដូចខាងក្រោម៖`},
          { table:{
              headers: [`មុខទំនិញ (Item)`,`ទំហំ (Size)`,`ចំនួនលក់ (Quantity)`,`តម្លៃរាយ (Price)`],
              rows: [
                [`អាវយឺត (Shirt)`,`M`,5,`$10`],
                [`ខោខូវប៊យ (Jeans)`,`L`,2,`$25`],
                [`អាវយឺត (Shirt)`,`M`,3,`$12`],
              ]
            }
          },
          {text:`ប្រសិនបើអ្នកចង់រកចំនួនលក់សរុបសម្រាប់ «អាវយឺត (Shirt)» ដែលមាន «ទំហំ M» រូបមន្តនឹងត្រូវសរសេរ៖`,code:`=SUMPRODUCT((A2:A4="Shirt") * (B2:B4="M") * (C2:C4) * (D2:D4))`},
          { heading:`របៀបដែលវាដំណើរការ៖`,
            list: [
              `1- (A2:A4="Shirt") ពិនិត្យមើលថាតើជួរឈរ Item ណាខ្លះជា Shirt (លទ្ធផល៖ {TRUE; FALSE; TRUE} ឬ {1; 0; 1})។`,
              `2- (B2:B4="M") ពិនិត្យមើលទំហំ M (លទ្ធផល៖ {TRUE; FALSE; TRUE} ឬ {1; 0; 1})។`,
              `3- បន្ទាប់មក វានឹងយកលក្ខខណ្ឌទាំងពីរនេះទៅគុណនឹង ចំនួនលក់ (C2:C4) និង តម្លៃរាយ (D2:D4) ទៅតាមជួរនីមួយៗ រួចបូកលទ្ធផលបញ្ចូលគ្នា។`
            ],
            fancyList: [
              {title: `ជួរទី ១៖`, description:`$1 X 1 X5 X 10 = 50$`},
              {title: `ជួរទី ២៖`, description:`$0 X 0 X 2 X 25 = 0$`},
              {title: `ជួរទី ៣៖`, description:`$1 X 1 X 3 X 12 = 36$`},
              {title: `លទ្ធផលសរុប៖`, description:`$50 + 0 + 36 =$ $86`},
            ]
          },
          {
            title: `sumproduct formula example`,
            image: `/images/sumproduct formula example.png`
          },
          {
            heading: `ដើម្បីអនុវត្តប្រតិបត្តិការគណិតវិទ្យាផ្សេងទៀត`,
            text: `សូមប្រើប្រាស់រូបមន្ត SUMPRODUCT ដូចធម្មតា ប៉ុន្តែគ្រាន់តែផ្លាស់ប្តូរពីការប្រើសញ្ញាក្បៀស , ដែលខណ្ឌរវាងអារេ (Array arguments) 
            មកជំនួសដោយសញ្ញាប្រមាណវិធីគណិតវិទ្យាដែលអ្នកចង់បានវិញដូចជា៖ គុណ *, ចែក /, បូក +, ឬ ដក -។ 
            បន្ទាប់ពីសញ្ញារគណិតវិទ្យាទាំងអស់ត្រូវបានគណនារួចរាល់ លទ្ធផលចុងក្រោយនឹងត្រូវបូកសរុបបញ្ចូលគ្នាជាធម្មតា។`
          },
          {
            heading: `ទម្រង់រូបមន្តគំរូ៖`,
            fancyList: [
              {title:`ការបូករួចគុណ (Addition before multiplication):`,example:`=SUMPRODUCT((Array1 + Array2) * Array3)`},
              {title:`ការចែក (Division):`,description:`=SUMPRODUCT(Array1 / Array2)`}
            ]
          },
          {
            note: {
              title: `ចំណាំ៖`, text:`នៅពេលអ្នកប្រើប្រាស់សញ្ញាប្រមាណវិធី (ដូចជា *, /, +, -) ជំនួសឱ្យសញ្ញាក្បៀស នោះ Excel 
              នឹងធ្វើការគណនាលទ្ធផលនៅក្នុងអារេនីមួយៗជាមុនសិន រួចទើបយកលទ្ធផលដែលទទួលបានមកបូកសរុបបញ្ចូលគ្នាតាមមុខងារចម្បងរបស់ SUMPRODUCT តែម្តង។`
            }
          },
          {
            note: {
              title: `ចំណាំ៖`, text:`ប្រសិនបើអ្នកប្រើប្រាស់សញ្ញាប្រមាណវិធីគណិតវិទ្យា សូមកុំភ្លេចប្រើសញ្ញាវង់ក្រចក () គ្របដណ្តប់លើអារេ (Array arguments) 
              នីមួយៗរបស់អ្នក និងប្រើសញ្ញាវង់ក្រចកដើម្បីចងបណ្តុំអារេទាំងនោះចូលគ្នា។ ការធ្វើបែបនេះ គឺដើម្បីគ្រប់គ្រងលំដាប់លំដោយនៃប្រមាណវិធីគណិតវិទ្យា 
              (តើត្រូវគណនាផ្នែកណាខ្លះមុន និងក្រោយ) ឱ្យបានត្រឹមត្រូវទៅតាមអ្វីដែលអ្នកចង់បាន។`
            }
          },
          {
            heading:`ឧទាហរណ៍ប្រៀបធៀប៖`,
            fancyList: [
              {title:`សរសេរមិនត្រឹមត្រូវ (លទ្ធផលអាចនឹងខុស)៖`, example:`=SUMPRODUCT(A2:A5 + B2:B5 * C2:C5)`, description: `(របៀបនេះ Excel នឹងយកជួរទិន្នន័យ B ទៅគុណនឹង C សិន រួចទើបយកទៅបូកនឹងជួរទិន្នន័យ A តាមច្បាប់គណិតវិទ្យាលំនាំដើម)`},
              {title:`សរសេរត្រឹមត្រូវ (គ្រប់គ្រងលំដាប់ដោយប្រើវង់ក្រចក)៖`, example:`=SUMPRODUCT((A2:A5 + B2:B5) * C2:C5)`, description: `(របៀបនេះ Excel នឹងបង្ខំឱ្យយកជួរទិន្នន័យ A បូកនឹង B សិន រួចទើបយកលទ្ធផលនោះទៅគុណនឹងជួរទិន្នន័យ C តាមដែលយើងចង់បាន)`},  
            ]
          },
          { heading: 'ប្រើដូច SUMIFS', code: '=SUMPRODUCT((A2:A10="Apple") * B2:B10)' },
          { heading: 'ប្រើដូច SUMIFS ច្រើនលក្ខខណ្ឌ', code: '=SUMPRODUCT((A2:A10="Apple") * (B2:B10>100))' },
          { heading: 'ចំណុចសំខាន់', list: ['SUMPRODUCT ដំណើរការជាមួយ arrays ដោយស្វ័យប្រវត្តិ', 'ប្រើ -- ឬ *1 ដើម្បីប្រែ TRUE/FALSE ទៅ 1/0', 'ដំណើរការក្នុង Excel គ្រប់ Version ទាំងអស់'] },
        ]}
        relatedLinks={[
          { href: '/formulas/count-rows-that-contain-specific-values', label: 'រាប់ជួរដែលមានតម្លៃជាក់លាក់' },
          { href: '/functions/search-function', label: 'មុខងារ SEARCH' },
          { href: '/functions', label: 'មើលមុខងារទាំងអស់' },
        ]}
      />
    </PageShell>
  )
}
