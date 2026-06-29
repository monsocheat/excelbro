import './globals.css'

export const metadata = {
  title: 'Excel-bro ភាសាខ្មែរ | រៀន Excel ជាភាសាខ្មែរ',
  description: 'រៀន Excel ជាមួយឧទាហរណ៍ច្បាស់លាស់ និងវីដេអូខ្លីៗ — រូបមន្ត មុខងារ បូតុងរហ័ស អត្ថបទ',
}

export default function RootLayout({ children }) {
  return (
    <html lang="km">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700&family=Hanuman:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-khmer antialiased">{children}</body>
    </html>
  )
}