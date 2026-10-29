import { imageConfigDefault } from "next/dist/shared/lib/image-config"
import { headers } from "next/headers"
import Link from "next/link"

export const meta = { 
    tabTitle: 'មុខងារ XLOOKUP | Excel-bro ភាសារខ្មែរ',
    title:'មុខងារ XLOOKUP',
    tag: 'មុខងារ',
    description: `ប្រើប្រាស់មុខងារ XLOOKUP ដើម្បីស្វែងរកទិន្នន័យនៅក្នុងតារាង 
      ឬនៅក្នុងចន្លោះជួរតាមជួរដេក។ ឧទាហរណ៍ ស្វែងរកតម្លៃគ្រឿងបន្លាស់យានយន្តដោយប្រើលេខកូដគ្រឿងបន្លាស់ 
      ឬស្វែងរកឈ្មោះបុគ្គលិកដោយផ្អែកលើអត្តលេខរបស់បុគ្គលិក។ ជាមួយ XLOOKUP 
      អ្នកអាចស្វែងរកទិន្ន័យឬពាក្យនៅក្នុងជួរឈរមួយ និងទាញយកលទ្ធផលពីជួរដេកដូចគ្នានៅក្នុងជួរឈរផ្សេងទៀត 
      ដោយមិនគិតថាជួរឈរទាញយកស្ថិតនៅខាងណានោះទេ។`,
    keywords: ["មុខងារ XLOOKUP","រូបមន្ត","xlookup","excel","excel-bro","Excel-bro ភាសារខ្មែរ"],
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

export const sections = [
  {heading: `xlookup function`}
]