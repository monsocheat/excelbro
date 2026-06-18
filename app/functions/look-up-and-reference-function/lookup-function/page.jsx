import PageShell from '../../../../components/PageShell'
import DetailPage from '../../../../components/DetailPage'
import { title } from 'node:process'
import Link from 'next/link'
import { text } from 'node:stream/consumers'
import { list } from 'postcss'

export const metadata = { title: 'មុខងារ LOOKUP | Excel-bro ភាសារខ្មែរ' }

export const articleMeta = {
  tag: 'មុខងារ',
  description: 'មុខងារ LOOKUP ត្រូវបានប្រើសម្រាប់ស្វែងរកទិន្នន័យ',
}

export default function Page() {
  return (
    <PageShell breadcrumb={[{ label: 'មុខងារ', href: '/functions' }, { label: 'SEARCH' }]}>
      <DetailPage
        tag="មុខងារ"
        title="មុខងារ LOOKUP"
        description="សូមប្រើប្រាស់ LOOKUP ដែលជាមុខងារមួយស្ថិតក្នុងក្រុមមុខងារស្វែងរក និងយោង (Lookup and reference functions) នៅពេលដែលអ្នកត្រូវការស្វែងរកទិន្នន័យនៅក្នុងជួរដេកទោល (Single row) ឬជួរឈរទោល (Single column) ណាមួយ ហើយចង់ទាញយកតម្លៃដែលមានទីតាំងដូចគ្នា (Same position) ពីជួរដេក ឬជួរឈរទីពីរមកបង្ហាញ។"
        sections={[
          { heading: 'វាក្យសម្ពន្ធ',            
            code: '=LOOKUP(lookup_value, lookup_vector, [result_vector])' 
          },
          {
            fancyList: [
              {title:`lookup_value (H1):`,description:`តម្លៃដែលអ្នកចង់ស្វែងរក (ឧទាហរណ៍៖ លេខកូដគ្រឿងបន្លាស់)។`},
              {title:`lookup_vector:`,description:`ជួរឈរ ឬជួរដេកដែលមានផ្ទុកលេខកូដគ្រឿងបន្លាស់ទាំងអស់។`},
              {title:`result_vector:`,description:`ជួរឈរ ឬជួរដេកដែលមានផ្ទុកតម្លៃ (Price) ដែលអ្នកចង់ទាញយកមកបង្ហាញ (H2)។`},
            ]
          },
          {
            note: {
              title: `ចំណុចសំខាន់`,text:`ដើម្បីឱ្យមុខងារ LOOKUP ដំណើរការទៅបានត្រឹមត្រូវ ទិន្នន័យនៅក្នុង lookup_vector 
              ចាំបាច់ត្រូវតែរៀបចំតម្រៀបតាមលំដាប់ឡើង (Ascending order) ជាមុនសិន (ឧទាហរណ៍៖ ពី A ទៅ Z ឬពីតូចទៅធំ)។`
            }
          },
          
          {
            note: {
              title:`Tip`, text: `អ្នកគួរពិចារណាប្រើប្រាស់មុខងារស្វែងរកថ្មីៗជាងនេះ ដោយផ្អែកលើកំណែទម្រង់ (Version) នៃកម្មវិធីដែលអ្នកកំពុងប្រើប្រាស់៖`,
              list:[
                <>
                ប្រើប្រាស់ {<Link className='text-blue-900' href="/functions/look-up-and-reference-function/vlookup-function">VLOOKUP</Link>}៖ 
                ដើម្បីស្វែងរកក្នុងជួរដេក ឬជួរឈរមួយ ឬស្វែងរកក្នុងជួរដេក និងជួរឈរជាច្រើន (ដូចជាលក្ខណៈតារាង)។ វាជាកំណែទម្រង់ដែលត្រូវបានកែលម្អឱ្យកាន់តែប្រសើរជាងមុខងារ LOOKUP ធម្មតា។ 
                {<Link className='text-blue-900' href="/functions/look-up-and-reference-function/vlookup-function" href="/videos/how-to-use-vlookup-function"> {" "}
                (សូមទស្សនាវីដេអូនេះអំពីរបៀបប្រើប្រាស់ VLOOKUP)</Link>}។,
                </>,
                <>
                ប្រសិនបើអ្នកកំពុងប្រើប្រាស់ Microsoft 365 សូមប្រើ {<Link className='text-blue-900' href="/functions/look-up-and-reference-function/xlookup-function">XLOOKUP៖</Link>} 
                  អនុគមន៍នេះមិនត្រឹមតែមានល្បឿនលឿនជាងមុនប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងអនុញ្ញាតឱ្យអ្នកស្វែងរកទិន្នន័យបានគ្រប់ទិសទីទៀតផង (ទៅលើ, ទៅក្រោម, ទៅឆ្វេង, ឬទៅស្តាំ)។
                </>
            ]
            }
          },
          {
            text: `ទម្រង់នៃការប្រើប្រាស់មុខងារ LOOKUP មានពីររបៀបគឺ៖ ទម្រង់វ៉ិចទ័រ (Vector form) និង ទម្រង់អារេ (Array form)`
          },
          {
            heading: `១. ទម្រង់វ៉ិចទ័រ (Vector form)`,
            text: `សូមប្រើប្រាស់ LOOKUP ក្នុងទម្រង់នេះ ដើម្បីស្វែងរកតម្លៃនៅក្នុងជួរដេកមួយ ឬជួរឈរមួយ (ដែលគេហៅថា វ៉ិចទ័រ)។ 
              អ្នកគួរប្រើទម្រង់វ៉ិចទ័រនៅពេលដែលអ្នកចង់កំណត់ជាក់លាក់នូវជួរទិន្នន័យ (Range) ដែលផ្ទុកតម្លៃដែលអ្នកចង់ផ្គូផ្គង។`,
            fancyList: [
              {title:`ឧទាហរណ៍៖`, description: `ប្រសិនបើអ្នកចង់ស្វែងរកតម្លៃណាមួយនៅក្នុងជួរឈរ A រហូតដល់ជួរដេកទី 6។`},
              {title:`គោលការណ៍ការងារ៖`, description: `វាធ្វើការស្វែងរកតម្លៃនៅក្នុងជួរដេក ឬជួរឈរដំបូង រួចហើយទាញយកតម្លៃដែលមានទីតាំងដូចគ្នា (Same position) ពីជួរដេក ឬជួរឈរទីពីរមកបង្ហាញ។`}
            ] 
          },{
            title: `example lookup vector`,
            images: [`/images/lookup-examplevector.jpg`]
          },
          {
            heading: `២. ទម្រង់អារេ (Array form)`,
            text: `អារេ (Array) គឺជាបណ្តុំនៃតម្លៃជាច្រើនដែលរៀបចំជាជួរដេក និងជួរឈរ (ដូចជាលក្ខណៈតារាង) ដែលអ្នកចង់ស្វែងរក។`,
            fancyList: [
              {title:`ឧទាហរណ៍៖`, description: `ប្រសិនបើអ្នកចង់ស្វែងរកទិន្នន័យក្នុងជួរឈរ A និង B ព្រមគ្នា រហូតដល់ជួរដេកទី 6។ អនុគមន៍ LOOKUP 
                នឹងបង្ហាញលទ្ធផលដែលជិតដិតបំផុត (Nearest match)។ ដើម្បីប្រើទម្រង់អារេនេះបាន ទិន្នន័យរបស់អ្នកដាច់ខាតត្រូវតែតម្រៀបតាមលំដាប់ (Sorted) ជាមុនសិន។`},
            ],
          },
          {title:`lookup example with array or table`,
            images:[`/images/lookup-exampletable.jpg`]},
          {
            warning: {
              title:`ការណែនាំ៖`,text:
              <>
                យើងសូមណែនាំយ៉ាងទទូចឱ្យអ្នកប្រើប្រាស់មុខងារ {<Link className='text-blue-900' href="/functions/look-up-and-reference-function/vlookup-function">VLOOKUP</Link>} {" "} 
                ឬ {<Link className='text-blue-900' href="/functions/look-up-and-reference-function/hlookup-function">HLOOKUP</Link>} ជំនួសវិញ។, 
                ពីព្រោះមុខងារ LOOKUP ជាមុខងារចាស់​ ហួយសម័យ។ 
                {<Link className='text-blue-900 ' href="/functions/look-up-and-reference-function/vlookup-function" href="/videos/how-to-use-vlookup-function"> (សូមទស្សនាវីដេអូនេះអំពីរបៀបប្រើប្រាស់ VLOOKUP)</Link>}។ ទម្រង់អារេនេះ
                ត្រូវបានរក្សាទុកគ្រាន់តែដើម្បីឱ្យវាអាចដំណើរការ(Compatibility) ជាមួយកម្មវិធី (Spreadsheet) ផ្សេងៗទៀតតែប៉ុណ្ណោះ ប៉ុន្តែមុខងារ និងសមត្ថភាពរបស់វាមានកម្រិតខ្លាំងណាស់។
              </>
            }
          },
          {
            heading:`Vector form`, text: `LOOKUP ក្នុងទម្រង់វ៉ិចទ័រ គឺធ្វើការស្វែងរកតម្លៃណាមួយនៅក្នុងជួរដេកមួយ ឬជួរឈរមួយ (ដែលគេហៅថា វ៉ិចទ័រ) 
            រួចហើយវានឹងទាញយកតម្លៃដែលមានទីតាំងស្ថិតក្នុងលំដាប់ដូចគ្នា (Same position) ពីជួរដេកមួយ ឬជួរឈរមួយផ្សេងទៀត (ជួរទីពីរ) មកបង្ហាញ។`
          },
          { heading:`ទម្រង់រូបមន្ត (Syntax)`, code:`=LOOKUP(lookup_value, lookup_vector, [result_vector])`},
          {
            heading:`Arguments នៃទម្រង់វ៉ិចទ័រមានដូចខាងក្រោម៖`,
            fancyList: [
              {title: `lookup_value [ចាំបាច់]៖`, description:`ជាតម្លៃដែលអ្នកចង់ឱ្យ LOOKUP ស្វែងរកនៅក្នុងវ៉ិចទ័រទីមួយ។ តម្លៃនេះអាចជា លេខ, អត្ថបទ, តម្លៃតក្កវិជ្ជា (Logical value), ឈ្មោះ ឬក៏ជាការយោងទៅកាន់ប្រអប់ទិន្នន័យ (Cell reference) ណាមួយ។`},
              {title: `lookup_vector [ចាំបាច់]៖`, description:`ជាជួរទិន្នន័យដែលមានផ្ទុកត្រឹមតែ ជួរដេកមួយ ឬជួរឈរមួយ ប៉ុណ្ណោះ។ តម្លៃនៅក្នុង lookup_vector អាចជា អត្ថបទ, លេខ, ឬតម្លៃតក្កវិជ្ជា។`}
            ]
          },
          {
            warning: {
              title: `ចំនុចសំខាន់`, text:`តម្លៃនៅក្នុង lookup_vector ត្រូវតែតម្រៀបតាមលំដាប់ A-Z (Ascending order) ជានិច្ច ឧទាហរណ៍៖ ..., -2, -1, 0, 1, 2, ..., A-Z, 
              FALSE, TRUE។ បើមិនដូច្នោះទេ មុខងារ LOOKUP អាចនឹងបង្ហាញលទ្ធផលមិនត្រឹមត្រូវឡើយ។ ចំពោះអក្សរធំ ឬអក្សរតូច (Uppercase/Lowercase) គឺមានតម្លៃស្មើគ្នា។`
            }
          },
          {
            fancyList: [
              {title:`result_vector [ស្រេចចិត្ត]៖`, description:`ជាជួរទិន្នន័យដែលមានផ្ទុកត្រឹមតែ ជួរដេកមួយ ឬជួរឈរមួយ។ ជួរទិន្នន័យ result_vector នេះ ត្រូវតែមានទំហំប៉ុនគ្នា ទៅនឹង lookup_vector ដាច់ខាត។`}
            ]
          },
          {
            note:{
              title:`ចំណាំ`, list:[
                `ប្រសិនបើមុខងារ LOOKUP រកមិនឃើញតម្លៃ lookup_value ដែលចំគ្នាបេះបិទទេនោះ វានឹងចាប់យកតម្លៃដែលធំបំផុត ប៉ុន្តែមានតម្លៃតូចជាង ឬស្មើ lookup_value នោះនៅក្នុង lookup_vector។`,
                `ប្រសិនបើ lookup_value មានតម្លៃតូចជាងតម្លៃដែលតូចជាងគេបំផុតនៅក្នុង lookup_vector នោះ អនុគមន៍ LOOKUP នឹងបង្ហាញ Error #N/A។`
              ]
            }
          },
          { heading: `Vector examples`, text: `អ្នកអាចសាកល្បងអនុវត្តតាមឧទាហរណ៍ទាំងនេះនៅលើសន្លឹកកិច្ចការ Excel ផ្ទាល់ខ្លួនរបស់អ្នក ដើម្បីស្វែងយល់បន្ថែមអំពីរបៀបដែលមុខងារ LOOKUP ដំណើរការ។
             នៅក្នុងឧទាហរណ៍ដំបូងនេះ អ្នកនឹងទទួលបានសន្លឹកកិច្ចការដែលមានទម្រង់ស្រដៀងគ្នានឹងរូបភាពខាងក្រោម៖`},
          { title: `lookup-examplevector-function`,images:[`/images/lookup-examplevector-function.png`]},
          {
            heading:`Array form`, code:`=LOOKUP(lookup_value, array)`,
          },
          { text: `Arguments នៃ LOOKUP ក្នុងទម្រង់អារេមានដូចខាងក្រោម៖`,
            fancyList: [
              {title:`lookup_value [ចាំបាច់]៖`, description:`ជាតម្លៃដែលអ្នកចង់ឱ្យ LOOKUP ស្វែងរកនៅក្នុងអារេ។ វាអាចជា លេខ, អត្ថបទ, តម្លៃតក្កវិជ្ជា (Logical value), ឈ្មោះ ឬក៏ជាការយោងទៅកាន់ប្រអប់ទិន្នន័យ (Cell reference)។`},
              {title:`ប្រសិនបើ LOOKUP`, description:`រកមិនឃើញតម្លៃដែលចំគ្នាបេះបិទទេ វានឹងចាប់យកតម្លៃដែលធំបំផុត ប៉ុន្តែមានតម្លៃតូចជាង ឬស្មើ lookup_value នោះ។`},
              {title:`ប្រសិនបើ lookup_value`, description:`មានតម្លៃតូចជាងតម្លៃដែលតូចជាងគេបំផុតនៅក្នុងជួរដេក ឬជួរឈរដំបូង (អាស្រ័យលើវិមាត្ររបស់អារេ) វានឹងបង្ហាញ Error #N/A។`},
              {title:`array [ចាំបាច់]៖`, description:`ជួរប្រអប់ទិន្នន័យ (Range) ដែលមានផ្ទុកអត្ថបទ លេខ ឬតម្លៃតក្កវិជ្ជា ដែលអ្នកចង់យកទៅប្រៀបធៀបជាមួយ lookup_value។`},
            ]
          },
          {
            heading: `របៀបដែល LOOKUP ជ្រើសរើសទិសដៅស្វែងរកតាមវិមាត្រអារេ`, 
            text: `ទម្រង់អារេនៃ LOOKUP មានលក្ខណៈស្រដៀងនឹងមុខងារ HLOOKUP និង VLOOKUP ដែរ។ ចំណុចខុសគ្នាត្រង់ថា HLOOKUP ស្វែងរកក្នុងជួរដេកទីមួយ VLOOKUP ស្វែងរកក្នុងជួរឈរទីមួយ ចំណែកឯ LOOKUP គឺស្វែងរកទៅតាមទំហំវិមាត្រនៃអារេ៖`,
            list: [
              `បើអារេមានរាងផ្ដេក (មានជួរឈរច្រើនជាងជួរដេក)៖ LOOKUP នឹងស្វែងរកតម្លៃ lookup_value នៅក្នុងជួរដេកដំបូងគេ (First row)។`,
              `បើអារេមានរាងការ៉េ ឬរាងបញ្ឈរ (មានជួរដេកច្រើនជាង ឬស្មើជួរឈរ)៖ LOOKUP នឹងស្វែងរកនៅក្នុងជួរឈរដំបូងគេ (First column)។`
            ]
          },
          {
            note: {
              title:`Tip`, text:`ជាមួយមុខងារ HLOOKUP និង VLOOKUP អ្នកអាចកំណត់លេខលិបិក្រម (Index) ដើម្បីទាញយកទិន្នន័យពីជួរដេក ឬជួរឈរណាមួយក៏បាន ប៉ុន្តែសម្រាប់ LOOKUP វិញ វាដាច់ខាតនឹងចាប់យកតម្លៃចុងក្រោយគេបង្អស់នៅក្នុងជួរដេក ឬជួរឈរនៃអារេនោះមកបង្ហាញជានិច្ច។`
            }
          },
          {
            warning:{
              title:`ចំណុចសំខាន់៖`, text:`តម្លៃនៅក្នុង array ត្រូវតែតម្រៀបតាមលំដាប់ A-Z (Ascending order) ជានិច្ច ឧទាហរណ៍៖ ..., -2, -1, 0, 1, 2, ..., A-Z, FALSE, TRUE។ 
              បើមិនដូច្នោះទេ LOOKUP អាចនឹងបង្ហាញលទ្ធផលមិនត្រឹមត្រូវឡើយ។ ចំពោះអក្សរធំ ឬអក្សរតូច (Uppercase/Lowercase) គឺមានតម្លៃស្មើគ្នា។`
            }
          }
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
