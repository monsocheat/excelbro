// components/PageShell.jsx is the shared layout wrapper used by all inner pages (non-homepage).
// It wraps every page with:
// -Navbar at the top
// -Footer at the bottom
// -Breadcrumb bar just below the navbar (optional) — shows the navigation path like ទំព័រមុខ › រូបមន្ត › លំដាប់ថ្ងៃ
// Every detail and listing page uses it like this:
//   <PageShell breadcrumb={[{ label: 'រូបមន្ត', href: '/formulas' }, { label: 'លំដាប់ថ្ងៃ' }]}>
//     {/* page content here */}
//   </PageShell>

import NavBar from './Navbar'
import Footer from './Footer'
import Link from 'next/link'

export default function PageShell( {children, breadcrumb} ) {
    return (
        <div className='min-h-screen flex flex-col'>
        <NavBar />
        <main className=' flex-1'>
            {breadcrumb&&(
                <div className='border-b border-grey-200 bg-gray-50 px-5'>
                    <div className='max-w-6xl mx-auto -px-4 py-2 flex items-center gap-2 text-xs text-gray-500'>
                        <Link href="/" className='hover:text-brand transition-colors'>ទំព័រមុខ</Link>  
                        {breadcrumb.map((crumb, i) =>(
                            <span key={i} className='flex items-center gap-2'>
                                <span>&rsaquo;</span>
                                {crumb.href
                                    ? <Link href={crumb.href} className='hover:text-brand transition-colors'>{crumb.label}</Link>
                                    : <span className='text-gray-700 font-medium'>{crumb.label}</span>
                                }
                            </span>
                        ))}          
                    </div>
                </div>
            )}
            {children}
        </main>
        <Footer />
        </div>
    )
}