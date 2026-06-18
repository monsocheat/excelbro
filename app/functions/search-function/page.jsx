import PageShell from '../../../components/PageShell'
import DetailPage from '../../../components/DetailPage'

export const metadata = { title: 'មុខងារ SEARCH | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'មុខងា SEARCH ត្រូវបានប្រើសម្រាប់ស្វែងរកទីតាំងនៃឃ្លា ឬតួអក្សរមួយ (Text string) នៅក្នុងឃ្លា ឬតួអក្សរមួយទៀត ហើយវាជួយបង្ហាញមកវិញនូវ លេខរៀងទីតាំងចាប់ផ្តើម នៃតួអក្សរ ឬឃ្លានោះ ដោយរាប់ចាប់ពីតួអក្សរដំបូងបង្អស់',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' }, { label: 'SEARCH' }]}>
      <DetailPage
        tag="មុខងារ"
        title="មុខងារ SEARCH"
        description="មុខងា SEARCH ត្រូវបានប្រើសម្រាប់ស្វែងរកទីតាំងនៃឃ្លា ឬតួអក្សរមួយ (Text string) នៅក្នុងឃ្លា ឬតួអក្សរមួយទៀត ហើយវាជួយបង្ហាញមកវិញនូវ លេខរៀងទីតាំងចាប់ផ្តើម នៃតួអក្សរ ឬឃ្លានោះ ដោយរាប់ចាប់ពីតួអក្សរដំបូងបង្អស់"
        sections={[
          { heading: 'វាក្យសម្ពន្ធ', 
            
            code: '=SEARCH(find_text, within_text, [start_num])' },
          { heading: 'ឧទាហរណ៍ជាក់ស្តែង៖', code: '=SEARCH("n","printer") // លទ្ធផល: 4',
            list: [
              `ការស្វែងរកតួអក្សរទោល៖ ដើម្បីស្វែងរកទីតាំងនៃអក្សរ "n" នៅក្នុងពាក្យ "printer" អ្នកអាចប្រើប្រាស់រូបមន្តខាងក្រោម៖
              =SEARCH("n","printer") ​រូបមន្តនេះនឹងបង្ហាញលទ្ធផលស្មើនឹង 4 ពីព្រោះអក្សរ "n" គឺជាតួអក្សរទី 4 នៅក្នុងពាក្យ "printer"។`,
              `ការស្វែងរកពាក្យក្នុងពាក្យ៖ អ្នកក៏អាចស្វែងរកពាក្យពេញមួយនៅក្នុងពាក្យមួយទៀតបានផងដែរ។ ឧទាហរណ៍ រូបមន្ត៖
              =SEARCH("base","database")
              នឹងបង្ហាញលទ្ធផលស្មើនឹង 5 ពីព្រោះពាក្យ "base" គឺចាប់ផ្តើមចេញពីតួអក្សរទី 5 នៃពាក្យ "database"។`,
            ],
           },
          { heading: `អត្ថប្រយោជន៍ និងការប្រើប្រាស់រួមគ្នា៖`,
            text: `អ្នកអាចប្រើប្រាស់រូបមន្ត SEARCH ដើម្បីកំណត់រកទីតាំងនៃតួអក្សរ ឬឃ្លាណាមួយ រួចហើយយកទៅប្រើរួមគ្នាជាមួយ៖`,
            list: [
              `1 - ប្រើរួមជាមួយរូបមន្ដ MID ដើម្បីកាត់យកអត្ថបទ ឬទិន្នន័យត្រង់ចំណុចនោះចេញមក។`,
              `2 - ប្រើរួមជាមួយរូបមន្ដ REPLACE ដើម្បីផ្លាស់ប្តូរ ឬជំនួសអត្ថបទត្រង់ទីតាំងនោះ។`
            ]
          },
          { text: `(រូបមន្ត និងរបៀបប្រើប្រាស់រួមគ្នានេះ នឹងបង្ហាញលម្អិតនៅក្នុង «ឧទាហរណ៍» នៃអត្ថបទនេះ)។`},
          { text: `=SEARCH(find_text,within_text,[start_num])`},
          { heading: 'Arguments', 
            code: `=SEARCH(find_text,within_text,[start_num])`,
            fancyList: [
              {title:'find_text [ចាំបាច់]:', description: 'គឺជាតួអក្សរ ឃ្លា ឬអត្ថបទដែលអ្នកចង់ស្វែងរក។'},
              {title:'within_text [ចាំបាច់]:', description: 'គឺជាអត្ថបទ ឬប្រអប់ទិន្នន័យ (Cell) ធំ ដែលអ្នកចង់យកទៅស្វែងរកតម្លៃរបស់ find_text។'},
              {title:'start_num [ស្រេចចិត្ត]:', description: 'គឺជាលេខរៀងតួអក្សរនៅក្នុង within_text ដែលអ្នកចង់ចាប់ផ្តើមធ្វើការស្វែងរក (បើមិនដាក់ទេ វាជម្រើសលំនាំដើមគឺចាប់ផ្តើមរាប់ពីតួអក្សរទី 1 ទៅ)។'}
          ]
          },
          {
            heading: `ឧទាហរណ៍ជាក់ស្ដែង៖`,
            text: `ដើម្បីឱ្យរូបមន្តបង្ហាញលទ្ធផល សូមចម្លងទិន្នន័យឧទាហរណ៍នៅក្នុងតារាងខាងក្រោម រួចយកទៅបិទភ្ជាប់ (Paste) 
              ក្នុងសែល A1 នៃ worksheet Excel ថ្មីមួយ។ បន្ទាប់មកជ្រើសរើសលើប្រអប់ដែលមានរូបមន្ត រួចចុចសោ F2 ហើយចុច Enter។ 
              អ្នកអាចពង្រីកទទឹងជួរឈរ (Column width) ប្រសិនបើចាំបាច់ ដើម្បីមើលឃើញទិន្នន័យទាំងអស់បានច្បាស់។`
          },
          {
            table: {
              headers: [`ជួរឈរ A (ទិន្នន័យ)`,`ជួរឈរ B (រូបមន្ត)`,`ជួរឈរ C (លទ្ធផល)`,`ជួរឈរ D (សេចក្ដីអធិប្បាយ)`],
              rows: [
                [`printer`,`=SEARCH("n", A2)`,4,`ស្វែងរកទីតាំងអក្សរ "n" ក្នុងពាក្យ "printer"`],
                [`database`,`=SEARCH("base", A3)`,5,`ស្វែងរកទីតាំងពាក្យ "base" ក្នុងពាក្យ "database"`],
                [`Margin Status`,`=SEARCH("g", A4, 3)`,4,`ស្វែងរកអក្សរ "g" ដោយចាប់ផ្តើមរាប់ពីតួអក្សរទី 3 ទៅ (លទ្ធផល៖ 4)`]
              ]
            }
          },
          {
            title: `search function example`,
            image: `/images/search function example.png`
          },
          { heading: 'ភាពខុសគ្នារវាង SEARCH និង FIND', list: ['SEARCH — មិនប្រកាន់អក្សរតូចធំ គាំទ្រ wildcards', 'FIND — ប្រកាន់អក្សរតូចធំ មិនគាំទ្រ wildcards'] },
          { heading: 'ប្រើជាមួយ ISNUMBER', code: '=ISNUMBER(SEARCH("apple", A1)) // TRUE ប្រសិនបើមាន' },
        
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
