// components/DetailPage.jsx is the reusable content layout for individual formula and article detail pages.
// It renders structured sections in a consistent format:

// Header — tag badge, title, description
// Sections — each section can have a heading, text, code block, or list
// Related links — "មើលផងដែរ" links at the bottom

// It's used by these pages:

// All 3 formula detail pages (combine-data, sequence-of-days, count-rows)
// All 3 function detail pages (SEARCH, IMAGE, SUMPRODUCT)
// All 5 article detail pages (arrays-in-excel, DATEDIF, etc.)
// Usage looks like this:
{/* <DetailPage
        tag="រូបមន្ត"
        title="លំដាប់ថ្ងៃ"
        description="បង្ហាញថ្ងៃជាលំដាប់..."
        sections={[
            { heading: 'រូបមន្ត', code: '=SEQUENCE(7,1,TODAY(),1)' },
            { heading: 'ចំណុចសំខាន់', list: ['item 1', 'item 2'] },
        ]}
        relatedLinks={[
            { href: '/formulas', label: 'មើលរូបមន្តទាំងអស់' }
        ]}
/> */}

import Link from "next/link"
import LinK from "next/link"

export default function DetailPage({ tag, title, description, section = [], relatedLink = [] }){
    return(
        <div className="py-10 px-4">
            <div className="max-w-3xl mx-auto">

                {/* {Header} */}
                <div className="mb-8">
                    <span className="tag mb-3 inline-block">{tag}</span>
                    <h1 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">{title}</h1>
                    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                </div>
                
                {/* {Section} */}
                {
                    section.map((section, i) =>(
                        <div key={i} className="mb-8">
                            {
                                section.heading && (
                                    <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
                                        {section.heading}
                                    </h2>
                                )
                            }
                            {
                                section.text && (
                                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{section.text}</p>
                                )
                            }
                            {
                                section.code && (
                                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-sm text-gray-800 overflow-x-auto">
                                        {section.code}
                                    </div>
                                )
                            }
                            {
                                section.list && (
                                    <ul className="flex flex-col gap-2 mt-3">
                                        {
                                            section.list.map((item, j) => (
                                                <li key={j} className="flex gap-2 text-sm text-gray-600">
                                                    <span className="text-brand mt-0.5">&rsaquo;</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))
                                        }
                                    </ul>
                                )
                            }
                        </div>
                    ))
                }

                {/* Related links */}
                {
                    relatedLink.length > 0 && (
                        <div className="mt-10 pt-6 border-t border-gray-200">
                            <h2 className="text-base font-semibold text-gray-900 mb-4">មើលផងដែរ</h2>
                            <div className="flex flex-col gap-2">
                                {
                                    relatedLink.map((link) =>(
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="flex items-center gap-2 text-sm text-brand hover:underline"
                                        >
                                        <span>&rsaquo;</span>
                                        {link.label}
                                        </Link>
                                    ))
                                }
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    )
}