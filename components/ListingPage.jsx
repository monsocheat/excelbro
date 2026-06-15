// components/ListingPage.components/ListingPage.jsx is the reusable grid layout for all index/listing pages.
// It renders:

// A header section — tag badge, page title, description
// A grid of cards — all items laid out in a responsive grid

// It's used by 3 pages that all share the same grid layout:

// app/formulas/page.jsx — lists all formulas
// app/functions/page.jsx — lists all functions
// app/shortcuts/page.jsx — lists all shortcuts

// Usage looks like this:
//   <ListingPage
//      title="រូបមន្ត Excel"
//      description="រូបមន្ត Excel ដែលមានឧទាហរណ៍ច្បាស់លាស់"
//      tag="រូបមន្ត"
//      items={formulas}  // array from lib/data.js
//  />
// Without it, those 3 pages would each have duplicated the same header + grid markup. It keeps them DRY.

import Link from 'next/link'

export default function ListingPage ({ title, description, tag, items}) {
    return(
        <div className='py-10 px-4'>
            <div className='max-w-6xl mx-auto'>
                {/* Header */}
                <div className='mb-8 border-b border-gray-200 pb-6'>
                    <span className='tag mb-3 inline-block'>{tag}</span>
                    <h1 className='text-2xl font-bold text-gray-900 mb-2'>{title}</h1>
                    <p className='text-gray-500 text-sm max-w-xl'>{description}</p>
                </div>

                {/** Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {
                        items.map((item) =>(
                            <Link 
                                key={item.href}
                                href={item.href}
                                className='card group flex flex-col gap-2 hover:shadow-sm hover:bg-gray-50'
                            >
                                {item.tag && <span className='tag self-start'>{item.tag}</span>}
                                <h3 className='text-sm font-semibold text-gray-900 group-hover:text-brand transition-colors leading-snug'>
                                    {item.title}
                                </h3>
                                {item.description && (
                                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{item.description}</p>
                                )}
                            </Link>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}