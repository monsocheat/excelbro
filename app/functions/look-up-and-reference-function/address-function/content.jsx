import Link from "next/link"
import { BASE_URL } from "../../../../lib/config"

const tabTitle ='មុខងារ ADDRESS | Excel-bro ភាសារខ្មែរ'
const title = 'មុខងារ ADDRESS'
const tag = 'មុខងារ'
const description ="អ្នកអាចប្រើប្រាស់មុខងារ ADDRESS ដើម្បីស្វែងរកអាសយដ្ឋាននៃក្រឡា (cell) ណាមួយនៅក្នុងសន្លឹកកិច្ចការ (worksheet) ដោយគ្រាន់តែបញ្ជាក់ពីលេខជួរដេក (row) និងលេខជួរឈរ (column) ច្បាស់លាស់។"
const keywords =['រៀន Excel','excel','Excel ជាភាសារខ្មែរ','ភារសារខ្មែរ','ADDRESS','មុខងារ','រូបមន្ត']
const coverImage = `${BASE_URL}/functions/look-up-and-reference-function/address-function/address-cover.jpg`
const pageUrl = `${BASE_URL}/functions/look-up-and-reference-function/address-function`

export const meta = { 
  tabTitle,
  title,
  tag,
  description,
  keywords,
  
  authors:[{name:'Excel-bro'}], creator:'Excel-bro', publisher:'Excel-bro',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },

  openGraph: {
  title: tabTitle,
  description:description,
  url: pageUrl,
  siteName: 'Excel-bro',
  locale: 'km_KH',
  type: 'article',
  images: [
    {
      url: coverImage,
      width: 1200,
      height: 630,
      alt: 'SUMPRODUCT Function in Excel'
    }
  ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'មុខងារ SUMPRODUCT | Excel-bro ភាសារខ្មែរ',
    description:description,
    images: [coverImage]
  },

  alternates: {
    canonical: ''
  }
}

export const relatedLinks = [
        { href: '/functions/sumproduct-function', label: 'មុខងារ SUMPRODUCT' },
        { href: '/functions/image-function', label: 'មុខងារ IMAGE' },
        { href: '/functions', label: 'មើលមុខងារទាំងអស់' },
]

export const sections = [ // សរសេរអត្ថបទនៅទីនេះ 
  {text:  `sfasfasdf`}  
]