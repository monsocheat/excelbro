import { text } from "node:stream/consumers";
import PageShell from "../../components/PageShell";
import Link from "next/link";

export const metadata = { title: 'ឯកជនភាព | Excel-bro ភាសារខ្មែរ'}

export default function PrivacyPage() {
    const sections = [
        { title: 'ព័ត៌មានដែលយើងប្រមូល', text: 'យើងបានប្រមូលព័ត៌មានដែលអ្នកផ្ដល់មកកាន់យើងដោយផ្ទាល់ ដូចជា អ៊ីមែល ឈ្មោះ នៅពេលអ្នកចុះឈ្មោះ ឬទំនាក់ទំនងមកយើង ។'},
        { title: 'អំពីការប្រើប្រាស់ព័ត៌មាន', text: 'យើងប្រើព័ត៌មានរបស់អ្នក ដើម្បីផ្ដល់សេវាកម្ម ផ្ញើសារជូនដំណឹង និងកែលម្អគេហទំព័ររបស់យើង ។ យើងនឹងមិនលក់ ឬចែករំលែកព័ត៌មានរបស់អ្នកទៅភាគីទីបីជាដាច់ខាត ។'},
        { title: 'Cookies', text: 'យើងបានប្រើ cookies ដើម្បីកែលំអរ ចំណូលចិត្តអ្នកអាន និងការ analyze traffic ។ ប៉ុន្តែលោកអ្នកក៏អាចបិទ cookies បាននៅក្នុង browser settings របស់អ្នក ។' },
        { title: 'ការទំនាក់ទំនង', text: 'ប្រសិនបើអ្នកមានសំណួរអំពីឯកជនភាព សូមទំនាក់ទំនងមកយើងតាម contact form នៅក្នុងទំព័រ ទំនាក់ទំនង។' },
    ]

    return (
        <PageShell breadcrumb={[{ label: 'ឯកជនភាព'}]}>
            <div className="py-5 px-4">
                <div className="max-w-3xl mx-auto">
                    <span className="tag mb-3 inline-block">ឯកជនភាព</span>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">គោលនយោបាយឯកជនភាព</h1>
                    <p className="text-xs text-gray-500 mb-8">បច្ចុប្បន្នភាពចុងក្រោយ: ២០២៦</p>
                    <div className="flex flex-col gap-8">
                        {
                            sections.map((s) => (
                                <div key={s.title}>
                                    <h2 className="text-sm font-semibold text-gray-900 mb-2 pb-2 border-b border-gray-200">{s.title}</h2>
                                    <p className="text-sm text-gray-600 leading-relaxed">{s.text}</p>
                                    <Link 
                                        href='/contact' 
                                        className="text-green-900 text-underline"
                                        >
                                        ឬចុចទីនេះ
                                    </Link>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </PageShell>
    )
}