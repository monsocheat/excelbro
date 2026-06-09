import PageShell from "./PageShell"
import Link from "next/link"

export default function VideoDetailPage ({ breadcrumbLabel, category, title, duration, description, points = [], relatedLinks = []}) {
    return (
        <PageShell breadcrumb={[{ label: 'វីដេអូ', href: '/videos'}, { label: breadcrumbLabel}]}>
            <div className="py-10 px-4">
                <div className="max-w-3xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <span className="tag mb-3 inline-block">{category}</span>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">{title}</h1>
                        <p className="text-xs text-gray-400">រយៈពេលៈ {duration}</p>
                    </div>

                    {/* vide placeholder */}
                    <div className="bg-brand/10 border border-brand/20 rounded-2xl flex flex-col items-center justify-center h-64 mb-8 relative">
                        <div className="w-16 h-16 rounded-full bg-brand/20 flex items-center justify-center mb-3">
                            <svg className="w-7 h-7 text-brand ml-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                        </div>
                        <p className="text-sm text-brand font-medium">ចុចដើម្បីមើលវីដេអូ</p>
                        <span className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2 py-0.5 rounded font-mono">{duration}</span>
                    </div>

                    {/* Description */}
                    <div className="mb-8">
                        <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">អំពីវីដេអូនេះ</h2>
                        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
                    </div>

                    {/* key points */}
                    {
                        points.length > 0 && (
                            <div className="mb-8">
                                <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">ចំណុចសំខាន់</h2>
                                <ul className="flex flex-col gap-2">
                                    {
                                        points.map((p,i) =>(
                                            <li key={i} className="flex gap-2 text-sm text-gray-600">
                                                <span className="text-brand mt-0.5">&rsaquo;</span>
                                                <span>{p}</span>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        )
                    }

                    {/* Related */}
                    {
                        relatedLinks.length > 0 && (
                            <div className="mt-10 pt-6 border-t border-gray-200">
                                <h2 className="text-base font-semibold text-gray-900 mb-4">វីដេអូស្រដៀងគ្នា</h2>
                                <div className="flex flex-col gap-2">
                                    {
                                        relatedLinks.map((link) => (
                                            <Link key={link.href} href={link.href} className="flex items-center gap-2 text-sm text-brand hover:underline">
                                            <span>&rsaquo;</span>
                                            </Link>
                                        ))
                                    }
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </PageShell>
    )
}