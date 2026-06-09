'use client'
import { useState } from "react"
import PageShell from "../../components/PageShell"
import { use } from "react"

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false) 

    return (
        <PageShell breadcrumb={[{label: 'ទំនាក់ទំនង'}]}>
            <div className="py-5 px-4">
                <div className="max-w-3xl mx-auto">
                    <span className="tag mb-3 mx-auto">ទំនាក់ទំនង</span>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">ទំនាក់ទំនងមកយើង</h1>
                    <p>តើអ្នកមានសំណួរ ឬចង់ផ្ដល់មតិយោបល់មកកាន់យើងខ្ញុំមែនទេ? </p>
                    <p>យើងខ្ញុំមានភាពរីករាយជាអតិបរមា ដែលបានទទួលការឆ្លុះបញ្ចាំងពីអ្នក ។</p>

                    {
                        submitted ? (
                            <div className="bg-brand/5 border border-brand/20 rounded-xl p-6 text-center">
                                <div className="text-2xl mb-2">✅</div>
                                <h2 className="text-base font-semibold text-gray-900 mb-1">សូមអរគុណ!</h2>
                                <p className="text-sm text-gray-500">យើងនឹងឆ្លើយតបក្នុងរយៈពេល ២-៣ ថ្ងៃ ។</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">ឈ្មោះ</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all" placeholder="ឈ្មោះរបស់អ្នក" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">អ៊ីមែល</label>
                                    <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all" placeholder="email@example.com" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">សារ</label>
                                    <textarea rows={5} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all resize-none" placeholder="សរសេរសាររបស់អ្នក..." />
                                </div>
                                <button
                                    onClick={() => setSubmitted(true)}
                                    className="btn-primary self-start px-6 py-2.5"
                                >
                                    ផ្ញើសារ →
                                </button>
                            </div>
                        )
                    }
                </div>
            </div>
        </PageShell>
    )
}