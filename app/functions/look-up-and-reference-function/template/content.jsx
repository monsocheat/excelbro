import { imageConfigDefault } from "next/dist/shared/lib/image-config"
import { headers } from "next/headers"
import Link from "next/link"

export const meta = { 
    tabTitle: 'មុខងារ XLOOKUP | Excel-bro ភាសារខ្មែរ',
    title:'មុខងារ XLOOKUP',
    tag: 'មុខងារ',
    description: ``,
    keywords: ["មុខងារ XLOOKUP","excel","excel-bro","Excel-bro ភាសារខ្មែរ"],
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