export const metadata = {
  title: 'Editorial Board — REGSM Publishing',
  description: 'Meet the editorial board members of Regional Science Media journals.',
}

export default function EditorialBoardPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative text-white pt-16 pb-20"
        style={{
          backgroundColor: '#1e3a8a',
        }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-blue-300/80 mb-4">Our Team</span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4 max-w-2xl">Editorial Board</h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-blue-100/80 leading-relaxed mb-8">
            Meet the team behind Regional Science Media journals.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none">
            <div className="space-y-2 text-sm text-[#374151] leading-relaxed">
              <p><strong className="text-gray-900">Editor-in-Chief:</strong> TBD</p>
              <p><strong className="text-gray-900">Managing Editor:</strong> TBD</p>
              <p><strong className="text-gray-900">Administrative Manager:</strong> Pacifique Niyodushima – Center of Excellence in Biodiversity and Natural Resource Management, Rwanda</p>
              <p><strong className="text-gray-900">Production Editor:</strong> Dr. Methode Majyambere – College of Science and Technology, University of Rwanda</p>
              <p><strong className="text-gray-900">Journal's Editor (African Environment and Wildlife):</strong> TBD</p>
              <p><strong className="text-gray-900">Journal's Editor (Theriologica Africana):</strong> TBD</p>
              <p><strong className="text-gray-900">Journal's Editor (Issues and Perspectives on African Science):</strong> TBD</p>
              
              <p className="pt-4"><strong className="text-gray-900">Members of the Editorial Board:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-0">
                <li>Mapendo Mindje – College of Agriculture, Forestry and Food Science, University of Rwanda</li>
                <li>Leonce Ngirinshuti – College of Veterinary Medicine and Animal Sciences, University of Rwanda</li>
                <li>Edmond Twagirayezu – Center of Excellence in Biodiversity and Natural Resource Management, Rwanda</li>
                <li>More TBD</li>
              </ul>
              
              <p className="pt-4"><strong className="text-gray-900">Technical Advisors:</strong> TBD</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
