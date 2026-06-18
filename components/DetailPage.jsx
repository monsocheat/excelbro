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
import Image from "next/image"

export default function DetailPage({ tag, title, description, sections = [], relatedLinks = [] }){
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
                    sections.map((section, i) =>(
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
                                section.note && (
                                    <div className="my-6 border-l-4 border-green-700 bg-gray-100 p-4">
                                    <span className="font-bold text-green-800">
                                        {section.note.title}:
                                    </span>
                                    <span className="ml-2 text-gray-700">
                                        {section.note.text}
                                    </span>
                                    <span>
                                        {section.note.list && (
                                            <ul className="flex flex-col gap-2 mt-3">
                                                {
                                                    section.note.list.map((item, j) => (
                                                        <li key={j} className="flex gap-2 text-sm text-gray-600">
                                                            <span className="text-brand mt-0.5">&rsaquo;</span>
                                                            <span>{item}</span>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                            )
                                        }
                                    </span>
                                    </div>
                                )
                            }
                                {/* warning usage::
                                    {  
                                        warning: {
                                            title: "ប្រុងប្រយ័ត្ន",
                                            content: "ការប្រើ Array Formula លើទិន្នន័យធំៗអាចធ្វើឱ្យ Workbook ដំណើរការយឺត។"
                                        }
                                    } 
                                 */}
                            {
                                section.warning && (
                                    <div className="my-6 border-l-4 border-red-600 bg-red-50 p-4 rounded-r-lg">
                                    <div className="font-semibold text-red-800 mb-1">
                                        ⚠️ {section.warning.title}
                                    </div>
                                    <div className="text-red-700 text-sm">
                                        {section.warning.text}
                                    </div>
                                    </div>
                                )
                            }
                            
                            {/* 1 image with full width */}
                            {
                                section.image && (
                                    <div className="my-4">
                                        <Image
                                            src={section.image}
                                            alt={section.title || section.heading}
                                            width={1000}
                                            height={600}
                                            className="rounded-lg border border-gray-200 w-full h-auto"
                                        />
                                    </div>
                                )
                            }
                            {/* multiple images (screenshot or galary) */}
                            {
                                section.images && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                                    {section.images.map((img, i) => (
                                    <div key={i} className="relative w-full h-[250px]">
                                        <Image
                                        src={img}
                                        alt={`${section.heading || section.title} ${i + 1}`}
                                        fill
                                        className="object-contain rounded-lg border"
                                        />
                                    </div>
                                    ))}
                                </div>
                                )                                           
                            }

                            {/* normal list */}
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

                            {/* Fancy list */}
                            {
                                section.fancyList && (
                                    <ul className="list-disc pl-6 space-y-4">
                                    {section.fancyList.map((item, i) => (
                                        <li key={i}>
                                        <span className="font-semibold text-green-800">
                                            {item.title}
                                        </span>
                                        <span className="text-gray-700">
                                            {" "}
                                            {item.description}
                                        </span>

                                        {item.example && (
                                            <div className="mt-1 text-green-800">ឧទាហរណ៍៖ &nbsp;
                                
                                                <span className="text-gray-600 inline-block px-2 bg-gray-100 rounded-xl font-mono">{item.example}</span>
                                            </div> 
                                        )}
                                        </li>
                                    ))}
                                    </ul>
                                )
                            }
                            {/* Table section */}
                            {/* usage of table secion::
                            {
                                table: {
                                    headers: ["Function", "Purpose", "Excel Version"],
                                    rows: [
                                    ["FILTER", "Filter data", "365"],
                                    ["SORT", "Sort data", "365"],
                                    ["UNIQUE", "Remove duplicates", "365"]
                                    ]
                                }
                            }
                             */}
                            {
                                section.table && (
                                    <div className="overflow-x-auto my-6">
                                    <table className="w-full border-collapse border border-gray-300">
                                        <thead>
                                        <tr className="bg-gray-100">
                                            {section.table.headers.map((header, i) => (
                                            <th
                                                key={i}
                                                className="border border-gray-300 px-4 py-2 text-left"
                                            >
                                                {header}
                                            </th>
                                            ))}
                                        </tr>
                                        </thead>

                                        <tbody>
                                        {section.table.rows.map((row, i) => (
                                            <tr key={i}>
                                            {row.map((cell, j) => (
                                                <td
                                                key={j}
                                                className="border border-gray-300 px-4 py-2"
                                                >
                                                {cell}
                                                </td>
                                            ))}
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                    </div>
                                )
                            }
                        </div>
                    ))
                }

                {/* Related links */}
                {
                    relatedLinks.length > 0 && (
                        <div className="mt-10 pt-6 border-t border-gray-200">
                            <h2 className="text-base font-semibold text-gray-900 mb-4">អត្ថបទពាក់ព័ន្ធ</h2>
                            <div className="flex flex-col gap-2">
                                {
                                    relatedLinks.map((link) =>(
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