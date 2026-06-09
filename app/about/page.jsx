import PageShell from "../../components/PageShell";

export const metadata = { title: 'អំពីយើង | Excel-bro ខ្មែរ'}

export default function AboutPage() {
    return (
        <PageShell breadcrumb={[{ label: 'អំពីយើង'}]}>
            <div className="py-12 px-4">
                <div className="max-w-2xl mx-auto">
                    <span className="tag mb-3 inline-block">អំពីយើង</span>
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">អំពី Excel-bro ភាសារខ្មែរ</h1>
                    <div className="flex flex-col gap-6 text-sm text-gray-600 leading-relaxed">
                        <p>Excel-bro ខ្មែរ គឺជាប្រភពធនធាន Excel ជាភាសាខ្មែរ ដែលបង្កើតឡើងដោយខ្ញុំបាទ <span className="font-bold">ហួរ សុជាតិ</span> ដើម្បីជួយបងប្អូនខ្មែររៀន Excel ដោយសេរី ងាយស្រួល ជាមួយឧទាហរណ៍ច្បាស់លាស់ ។</p>
                        <p>គ្រប់មាតិកាត្រូវបានសរសេរ និងបកប្រែជាភាសាខ្មែរ ដើម្បីឱ្យអ្នករៀន Excel ដោយស្រួល ដោយមិនចាំបាច់ ស្ទាត់ជំនាញភាសាអង់គ្លេសនោះទេ ។</p>
                        
                        <p>ខ្ញុំបាទ <span className="font-bold">ហួរ សុជាតិ</span> គ្រាន់តែជាបុគ្គលិកបម្រើរការងារក្នុងក្រុមហ៊ុនឯកជនមួយតែប៉ុណ្ណោះ​ ។ ដោយបង្កើត Excel-bro នេះឡើងដើម្បីជា Hobbie នៅពេលទំនេរ មិនទាន់បានគិតដល់រឿងប្រាក់ចំណូលនោះទេ ។</p>
                        
                        <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200 text-center">
                            {[['៥០០+', 'រូបមន្ត'], ['២០០+', 'វីដេអូ'], ['១០០+', 'អត្ថបទ']].map(([num, label]) => (
                                <div key={label}>
                                <div className="text-2xl font-bold text-brand">{num}</div>
                                <div className="text-xs text-gray-500 mt-1">{label}</div>
                                </div>
                            ))}
                        </div>
                        
                         <p>ដោយគ្រប់មាតិកា ផ្ដោតលើ ភាពច្បាស់លាស់ មេរៀននិងវីដេអូខ្លីៗ និងឧទាហរណ៍ជាក់ស្ដែង ។ គ្រប់ការណែនាំ ត្រូវបានសាកល្បង ហើយបញ្ជាក់ដោយ Excel version ផ្សេងៗ ។</p>
                    </div>
                </div>
            </div>
        </PageShell>
    )
}