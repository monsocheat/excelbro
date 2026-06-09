export const navLinks = [
  //{ label: 'បណ្តុះបណ្តាល', href: '/training' },
  { label: 'វីដេអូ', href: '/videos' },
  { label: 'មុខងារ', href: '/functions' },
  { label: 'រូបមន្ត', href: '/formulas' },
  { label: 'បូតុងរហ័ស', href: '/shortcuts' },
  { label: 'អត្ថបទ', href: '/articles' },
]

export const featuredFormulas = [
  {
    id: 1,
    tag: 'អារ៉េថាមវន្ត',
    title: 'របៀបរួមបញ្ចូលទិន្នន័យពីច្រើន Sheet ចូលក្នុង Sheet តែមួយ',
    description:
      'ប្រើ VSTACK និង FILTER ដើម្បីស្រង់ទិន្នន័យពីSheet ផ្សេងរបស់ Excel ក្នុងពេលតែមួយ។',
    href: '/formulas/combine-data-in-multiple-worksheets',
  },
  {
    id: 2,
    tag: 'ស៊េរីកាលបរិច្ឆេទ',
    title: 'លំដាប់ថ្ងៃ',
    description:
      'បង្ហាញថ្ងៃទីជាលំដាប់ដោយប្រើ SEQUENCE ជារូបមន្ត Excel ក្នុងការបង្កើតកាលបរិច្ឆេទ។',
    href: '/formulas/sequence-of-days',
  },
  {
    id: 3,
    tag: 'រាប់',
    title: 'រាប់ជួរដែលមានតម្លៃជាក់លាក់',
    description:
      'ប្រើ COUNTIFS ដើម្បីរាប់ជួរនៅក្នុងជួរដែលមានលក្ខខណ្ឌច្រើន។',
    href: '/formulas/count-rows-that-contain-specific-values',
  },
]

export const featuredVideos = [
  {
    id: 1,
    category: 'តារាង Excel',
    title: 'តើតារាង Excel គឺជាអ្វី?',
    duration: '3:08',
    href: '/videos/what-is-an-excel-table',
  },
  {
    id: 2,
    category: 'រូបមន្តស្នូល',
    title: 'របៀបតាមដានលំដាប់លំដោយនៃទំនាក់ទំនងរូបមន្ត',
    duration: '3:13',
    href: '/videos/how-to-trace-formula-relationships',
  },
  {
    id: 3,
    category: 'គំនូសតាងស្នូល',
    title: 'ប្រើគំនូសតាងបណ្ដោះអាសន្នដើម្បីពិនិត្យទិន្នន័យ',
    duration: '2:53',
    href: '/videos/use-a-throwaway-chart-to-sanity-check-data',
  },
  {
    id: 4,
    category: 'បូតុងរហ័ស Excel',
    title: 'បូតុងរហ័សសម្រាប់តារាង Excel',
    duration: '3:17',
    href: '/videos/shortcuts-for-excel-tables',
  },
]

export const featuredFunctions = [
  {
    id: 1,
    tag: 'អត្ថបទ',
    title: 'មុខងារ SEARCH',
    description:
      'ត្រឡប់ទីតាំងរបស់ខ្សែអក្សរមួយ នៅក្នុងខ្សែអក្សរផ្សេង។ SEARCH មិនប្រកាន់អក្សរតូចធំ ហើយគាំទ្រ wildcards ។',
    href: '/functions/search-function',
  },
  {
    id: 2,
    tag: 'អារ៉េថាមវន្ត',
    title: 'មុខងារ IMAGE',
    description:
      'បង្ហាញរូបភាពនៅក្នុងក្រឡា Excel ពី URL ឬប្រភពផ្សេង ។',
    href: '/functions/image-function',
  },
  {
    id: 3,
    tag: 'គណិតវិទ្យា',
    title: 'មុខងារ SUMPRODUCT',
    description:
      'គុណ ហើយបូកតម្លៃនៅក្នុងជួរ ។ ពេញនិយមមានករណីប្រើប្រាស់ជាង ១០០ ករណី ។',
    href: '/functions/sumproduct-function',
  },
]

export const recentArticles = [
  
  {
    id: 1,
    tag: 'បូតុងរហ័ស',
    title: 'បូតុងរហ័ស Excel ដែលអ្នកគួរដឹង',
    description:
      'មគ្គុទ្ទេសក៍ស្ដីពីបូតុងរហ័ស Excel ដែលមានប្រយោជន៍ច្រើនបំផុត សម្រាប់ Windows និង Mac ។',
    href: '/articles/the-excel-shortcuts-you-really-should-know',
  },
  {
    id: 2,
    tag: 'រូបមន្ត',
    title: 'Array ក្នុង Excel',
    description:
      'ការណែនាំអំពី arrays ក្នុង Excel ដើម្បីដោះស្រាយបញ្ហាស្មុគ្រស្មាញ ។',
    href: '/articles/arrays-in-excel',
  },
  {
    id: 3,
    tag: 'រូបមន្ត',
    title: 'របៀបជំនួសសមុខ DATEDIF របស់ Excel',
    description:
      'ពន្យល់ពីមុខងារ DATEDIF ចាស់ និងឧបករណ៍ស្ទើរដូចគ្នា ។',
    href: '/articles/how-to-replace-excels-datedif-function',
  },
  {
    id: 4,
    tag: 'រូបមន្ត',
    title: 'ក្រឡាជំទំ Seeded Random Number ក្នុង Excel',
    description:
      'ធ្វើជំទំ ជាលំដាប់ ដោយគ្មានការផ្លាស់ប្ដូររាល់ពេលដែលឯកសារបើក ។',
    href: '/articles/seeded-random-number-generator-in-excel',
  },
  {
    id: 5,
    tag: 'រូបមន្ត',
    title: 'ការធ្វើម៉ូដែលច្បាប់ ៤% នៃការចូលនិវត្តន៍ក្នុង Excel',
    description:
      'ការណែនាំស្ដីពីការធ្វើម៉ូដែលហិរញ្ញវត្ថុ ដើម្បីពិនិត្យផែនការចូលនិវត្តន៍ ។',
    href: '/articles/modeling-the-4-percent-retirement-rule-in-excel',
  },
]

export const topicCategories = [
  {
    title: 'រូបមន្ត',
    href: '/formulas',
    items: [
      { label: 'រាប់', href: '/formulas#count' },
      { label: 'បូក', href: '/formulas#sum' },
      { label: 'មធ្យមភាគ', href: '/formulas#average' },
      { label: 'អារ៉េថាមវន្ត', href: '/formulas#dynamic-array' },
      { label: 'តូចបំផុត និងធំបំផុត', href: '/formulas#min-and-max' },
      { label: 'ស្វែងរក', href: '/formulas#lookup' },
      { label: 'ប្រសិន (IF)', href: '/formulas#if' },
      
    ],
  },
  {
    title: 'បូតុងរហ័ស',
    href: '/shortcuts',
    items: [
      { label: 'ឯកសារ', href: '/shortcuts#file' },
      { label: 'ការរុករក', href: '/shortcuts#navigation' },
      { label: 'ការជ្រើសរើស', href: '/shortcuts#selection' },
      { label: 'ការបញ្ចូលទិន្នន័យ', href: '/shortcuts#data-entry' },
      { label: 'ការធ្វើទ្រង់ទ្រាយ', href: '/shortcuts#formatting' },
      { label: 'រូបមន្ត', href: '/shortcuts#formulas' },
    ],
  },
  {
    title: 'មុខងារ',
    href: '/functions',
    items: [
      { label: 'អត្ថបទ', href: '/functions#text' },
      { label: 'កាលបរិច្ឆេទ និងពេលវេលា', href: '/functions#date-and-time' },
      { label: 'ស្វែងរក និងយោង', href: '/functions#lookup-and-reference' },
      { label: 'ស្ថិតិ', href: '/functions#statistical' },
      { label: 'ហិរញ្ញវត្ថុ', href: '/functions#financial' },
      { label: 'ឡូជីខល', href: '/functions#logical' },
    ],
  },
  {
    title: 'អត្ថបទ',
    href: '/articles',
    items: [
      { label: 'ការធ្វើទ្រង់ទ្រាយ', href: '/articles?tag=Formatting' },
      { label: 'Pivot Table', href: '/articles?tag=Pivot' },
      { label: 'ការបោះពុម្ព', href: '/articles?tag=Printing' },
      { label: 'គំនូសតាង', href: '/articles?tag=Charts' },
      { label: 'ការធ្វើម៉ូដែលហិរញ្ញវត្ថុ', href: '/articles?tag=Modeling' },
    ],
  },
]

export const footerLinks = [
  { label: 'ទំព័រមុខ', href: '/' },
  { label: 'រូបមន្ត', href: '/formulas' },
  { label: 'មុខងារ', href: '/functions' },
  { label: 'បូតុងរហ័ស', href: '/shortcuts' },
  { label: 'វីដេអូ', href: '/videos' },
  { label: 'អំពីយើង', href: '/about' },
  { label: 'ទំនាក់ទំនង', href: '/contact' },
  { label: 'ឯកជនភាព', href: '/privacy' },
]
