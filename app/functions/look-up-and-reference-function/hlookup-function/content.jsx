import Link from "next/link"

export const meta = { 
    tabTitle: 'មុខងារ HLOOKUP | Excel-bro ភាសារខ្មែរ',
    title:'មុខងារ HLOOKUP',
    tag: 'មុខងារ',
    description: 
    <>
      ស្វែងរកតម្លៃណាមួយនៅក្នុងជួរដេកខាងលើគេនៃតារាង ឬអារេនៃតម្លៃ (Array) រួចបញ្ចេញលទ្ទផលមកវិញនូវតម្លៃដែលមាននៅក្នុងជួរឈរដដែល 
      ពីជួរដេកដែលអ្នកបានកំណត់នៅក្នុងតារាងឬអារេនោះ។ ប្រើ HLOOKUP នៅពេលដែលតម្លៃប្រៀបធៀបរបស់អ្នក ស្ថិតនៅក្នុងជួរដេកនៅផ្នែកខាងលើនៃតារាងទិន្នន័យ 
      ហើយអ្នកចង់ស្វែងរកចុះក្រោមតាមចំនួនជួរដេកដែលបានកំណត់។ ប្រើ 
      <Link href="/functions/look-up-and-reference-function/vlookup-function" 
      className="text-blue-900 font-bold">VLOOKUP</Link> 
      នៅពេលដែលតម្លៃប្រៀបធៀបរបស់អ្នក ស្ថិតនៅក្នុងជួរឈរនៅផ្នែកខាងឆ្វេងនៃទិន្នន័យដែលអ្នកចង់ស្វែងរក។
    </>,
    keywords: ["មុខងារ HLOOKUP","excel","excel-bro","Excel-bro ភាសារខ្មែរ"],
    authors: "Huor Socheat",
    creator:"Huor Socheat",
    publisher:"Excel-bro ភាសារខ្មែរ",
    openGraph:"",
    twitter:"",
}

export const relatedLinks = [
        { href: '/functions/sumproduct-function', label: 'មុខងារ SUMPRODUCT' },
        { href: '/functions/image-function', label: 'មុខងារ IMAGE' },
        { href: '/functions', label: 'មើលមុខងារទាំងអស់' },
]

export const sections = [ // សរសេរអត្ថបទនៅទីនេះ 
  { text: `អក្សរ H នៅក្នុងពាក្យ HLOOKUP គឺមកពីពាក្យថា "Horizontal" (ផ្ដេក)។`},
  { heading: `វាក្យសម្ពន្ធ`, code: `=HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])`},
  { text: `វាក្យសម្ពន្ធនៃមុខងារ HLOOKUP មានអាគុយម៉ង់ (Arguments) ដូចខាងក្រោម៖`},
  {fancyList:[
    { title:`Lookup_value [ចាំបាច់]៖`, description:`ជាតម្លៃដែលត្រូវស្វែងរកនៅក្នុងជួរដេកដំបូងគេនៃតារាង។ Lookup_value អាចជាតម្លៃផ្ទាល់ ឬលេខយោង (Reference) ឬជាតួរអក្សរ (Text string)។`},
    { title: `Table_array [ចាំបាច់]៖`, description: `ជាតារាងព័ត៌មានដែលត្រូវស្វែងរកទិន្នន័យ។ ត្រូវប្រើប្រាស់ជើងចង្អុលយោងទៅកាន់ចន្លោះក្រឡា (Range reference) ឬឈ្មោះនៃចន្លោះក្រឡា (Range name)។`},
    { title: ``, description: `តម្លៃនៅក្នុងជួរដេកដំបូងនៃ table_array អាចជាអក្សរ លេខ ឬតម្លៃតក្កវិជ្ជា (Logical values)។`},
    { title: ``, description: `ប្រសិនបើ range_lookup គឺ TRUE តម្លៃនៅក្នុងជួរដេកដំបូងនៃ table_array ត្រូវតែរៀបចំតាមលំដាប់ឡើង (Ascending order)៖ ...-2, -1, 0, 1, 2,... , A-Z, FALSE, TRUE។ 
      បើមិនដូច្នោះទេ HLOOKUP អាចនឹងមិនផ្ដល់តម្លៃត្រឹមត្រូវឡើយ។ ប្រសិនបើ range_lookup គឺ FALSE នោះ table_array មិនចាំបាច់តម្រៀបលំដាប់នោះទេ។`},
    { title: ``, description: `អក្សរតូចនិងអក្សរធំគឺមានតម្លៃស្មើគ្នា (មិនប្រកាន់តួអក្សរតូចធំឡើយ)។`},
    { title: ``, description: `តម្រៀបតម្លៃតាមលំដាប់ឡើង ពីឆ្វេងទៅស្តាំ។`},
    { title: `Row_index_num [ចាំបាច់]៖`, description: `ជាលេខរៀងជួរដេកនៅក្នុង table_array ដែលតម្លៃត្រូវគ្នានឹងត្រូវបានទាញយកមកវិញដើម្បីបង្ហាញជា លទ្ធផល។ 
      ប្រសិនបើ row_index_num ស្មើ 1 វានឹងត្រឡប់មកវិញនូវតម្លៃក្នុងជួរដេកទីមួយនៃ table_array ហើយបើស្មើ 2 វានឹងត្រឡប់មកវិញនូវតម្លៃក្នុងជួរដេកទីពីរនៃ table_array ហើយបន្តបន្ទាប់ទៀត។`},
    { title: ``, description: `ប្រសិនបើ row_index_num តូចជាង 1 នោះ HLOOKUP នឹងត្រឡប់មកវិញនូវតម្លៃកំហុស #VALUE!។`},
    { title: ``, description: `ប្រសិនបើ row_index_num ធំជាងចំនួនជួរដេកសរុបដែលមាននៅក្នុង table_array នោះ HLOOKUP នឹងត្រឡប់មកវិញនូវ Error #REF!។`},
    { title: `Range_lookup [ស្រេចចិត្ត]៖`, description: `ជាតម្លៃតក្កវិជ្ជាដែលបញ្ជាក់ថា តើអ្នកចង់ឱ្យ HLOOKUP ស្វែងរកតម្លៃដែលដូចគ្នាបេះបិទ (Exact match) ឬតម្លៃប្រហាក់ប្រហែល (Approximate match)។`},
    { title: ``, description: `ប្រសិនបើដាក់ TRUE ឬមិនដាក់ (Omitted) វានឹងត្រឡប់មកវិញនូវតម្លៃប្រហាក់ប្រហែល។ ន័យមួយទៀតគឺ ប្រសិនបើរកតម្លៃដែលដូចគ្នាបេះបិទមិនឃើញ វានឹងយកតម្លៃធំបន្ទាប់ដែលតូចជាង lookup_value មកបង្ហាញ។`},
    { title: ``, description: `ប្រសិនបើដាក់ FALSE នោះ HLOOKUP នឹងស្វែងរកតែតម្លៃដែលដូចគ្នាបេះបិទប៉ុណ្ណោះ។ ប្រសិនបើរករកមិនឃើញទេ វានឹងត្រឡប់មកវិញនូវតម្លៃ Error #N/A។`},
  ]},
  { heading:`ឧទាហរណ៍ថាអ្នកមានតារាងដូចខាងក្រោម`,
    table: {
      headers:['','A','B','C','D','E'],
      rows:[
        [1,'Quarter','Q1','Q2','Q3','Q4'],
        [2,'Manager','Alex','Sarah','David','Emma'],
        [3,'Target($)',10000,15000,12000,20000],
        [4,'Bonus Rate','5%','7%']
      ]
    }
  },
  { text:`ឥឡូវនេះ សូមវាយរូបមន្តទាំងនេះទៅក្នុងក្រឡាទទេណាមួយ (ដូចជា G1, G2 ជាដើម) ដើម្បីមើលពីរបៀបដែល HLOOKUP ស្វែងរកទិន្នន័យ៖`},
  {
    table: {
      headers:[`រូបមន្ត (Formula)`,`ការពិពណ៌នា (Description)`,`លទ្ធផលរំពឹងទុក (Expected Result)`],
      rows:[
        [`=HLOOKUP("Q2", B1:E4, 2, FALSE)`,`ស្វែងរកពាក្យ "Q2" នៅក្នុងជួរដេកខាងលើបង្អស់ ហើយបង្ហាញមកវិញនូវឈ្មោះអ្នកគ្រប់គ្រង (Manager) ពីជួរដេកទី ២។`,`Sarah`],
        [`=HLOOKUP("Q4", B1:E4, 3, FALSE)`,`ស្វែងរកពាក្យ "Q4" នៅក្នុងជួរដេកខាងលើបង្អស់ ហើយបង្ហាញមកវិញនូវគោលដៅលក់ (Sales target) ពីជួរដេកទី ៣។`,20000],
        [`=HLOOKUP("Q3", B1:E4, 4, FALSE)`,`ស្វែងរកពាក្យ "Q3" នៅក្នុងជួរដេកខាងលើបង្អស់ ហើយត្រឡប់មកវិញនូវអត្រាប្រាក់រង្វាន់ (Bonus rate) ពីជួរដេកទី ៤។`,`6% (ឬ 0.06)`],
        [`=HLOOKUP("Q*", B1:E4, 2, FALSE)`,`ប្រើប្រាស់សញ្ញាតំណាង (Wildcard) ដើម្បីស្វែងរកត្រីមាសដំបូងគេដែលចាប់ផ្តើមដោយអក្សរ "Q" (គឺ Q1) ហើយត្រឡប់មកវិញនូវឈ្មោះអ្នកគ្រប់គ្រង។`,`Alex`],
        [`=HLOOKUP("Q5", B1:E4, 2, FALSE)`,`ស្វែងរកពាក្យ "Q5"។ ដោយសារតែ range_lookup គឺ FALSE ហើយ "Q5" មិនមាននៅក្នុងទិន្នន័យ វានឹងបង្ហាញសារកំហុស។`,`#N/A`],
      ]
    }
  },
]