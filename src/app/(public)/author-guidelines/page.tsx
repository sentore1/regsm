import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Author Guidelines — REGSM Publishing',
  description: 'Complete author guidelines for submitting to REGSM journals — manuscript preparation, formatting, referencing, and submission guidelines.',
}

export default async function AuthorGuidelinesPage() {
  const sb = await createClient()
  const { data: journals } = await sb
    .from('journals')
    .select('id, slug, name, short_name, issn, cover_color, accent_color, scope, impact_factor, frequency, publication_types')
    .eq('active', true)
    .order('name')

  const jrnls = journals ?? []

  return (
    <>
      {/* Hero */}
      <section className="relative text-white pt-16 pb-20"
        style={{
          backgroundColor: '#1e3a8a',
        }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-blue-300/80 mb-4">Authors</span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4 max-w-2xl">General Guidelines</h1>
          <p className="max-w-xl text-sm sm:text-[15px] text-blue-100/80 leading-relaxed mb-8">
            Complete guidelines for preparing and submitting manuscripts to Regional Research Media journals.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none">
            
            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Introduction</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              The journals under Regional Research Media (RSM) allocate sufficient time for manuscript review. As a result, an article can be published within six months of first submission, depending on manuscript quality, author responses, reviewer availability, and other factors. RSM journals do not charge a submission fee. The article processing charge is waived for all manuscripts during the two-year transition period. We will announce any changes on the website. During this period, the journals will publish no more than 10 manuscripts per issue, with two issues per year. After the journals become sustainable, the publication rate will increase to four or more issues, and the number of papers will depend on handling capacity.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">RSM Journals</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Instructions specific to each journal are available on the journal's page. Most article-length guidelines apply to Original Articles and Review Articles. For other article types, consult the journal page.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Number of Authors</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              While encouraging collaborative publication, we limit authors to 15 to support ongoing research across fields. If more than 15 authors are planned, the corresponding author should assess each contribution and acknowledge all relevant contributions in the Acknowledgment section.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Language Requirements</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              The manuscript must be in English only. American English or British English may be used, but the choice must remain consistent throughout. The distinction between American and British English is limited to spelling, not terminology.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Plagiarism and Copyright</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Authors should ensure that statements are paraphrased appropriately. If plagiarism is detected, the authors will be informed so they can revise the document before it proceeds. Copyrights for all resources used in the publication must be respected, either by including proper ownership information or by requesting permission to use others' resources.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Artificial Intelligence</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              The use of artificial intelligence (AI) generally conflicts with the principles of RSM journals. AI used to write on behalf of the author is not acceptable. Using AI as a search engine is at the author's discretion, as long as the sources used are mainstream and searchable. If AI is used as part of the methods, this must be explicitly stated, and the editorial board may judge whether it is acceptable; feedback will be given to the authors, with recommendations where necessary. Any undisclosed use of AI beyond a search engine will lead to immediate rejection.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Publication Ethics</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Our journals respect publication ethics and will maintain this practice. Authors should demonstrate honesty, transparency, and accountability, among other qualities. Any malpractice that infringes on publication ethics will be sanctioned. When necessary, published articles found ineligible for publication will be retracted. Small errors or faults noticed after publication will be corrected by a corrigendum.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Anonymous Review</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              For quality control before submission for review, the manuscript will undergo single-blind peer review. After a decision is made or recommendations are provided, the manuscript will proceed to double-blind review. Three to four authors will then be assigned to conduct the first thorough review.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Quality of References</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              To ensure high-quality research, peer-reviewed articles will take precedence and should be prioritized whenever possible. Articles from journals indexed in Scopus and/or the Web of Science will be most commendable. If a reference is of substandard scientific relevance or quality, the editors will point this out to the authors at the first revision and recommend alternatives. Unpublished reports are not encouraged as references; this includes report types, protocols, field manuals, and unpublished books. If these documents must be used, they will be tagged in the manuscript text and in the reference list as unpublished. Essential books must have globally recognized scientific application, records, or relevance if the publisher is not recognized in standard scientific contexts. Recent publications will be prioritized; this does not prevent the use of older references when they are the only ones available or contain the most relevant information on a topic, such as new species descriptions or foundational descriptions of a scientific theory.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Figures and Photos</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Figures and photos must be of good quality for publication. Photos must be original and unmodified. Because image quality depends on the application used and the content, images can be generated in standard formats such as PNG, TIF, JPEG, or SVG. Quality will depend on the author's review to determine whether zooming in twice still produces high-quality images without pixelation. If an original photo is changed or modified for any reason through photo edits or AI tools beyond cropping, please state the tool used and provide the unmodified original photos so that reviewers or the editor can check whether the photo has not significantly lost its originality. Any change to the original coloration in photos must also be mentioned in the photo caption.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Article Length</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              The article length will depend on the type, quality, components, or amount of the study. The maximum number of words from the Introduction to the Acknowledgments (all parts before the References), excluding tables and captions, should not exceed 6,000 words for Original Articles and 8,000 for Review Articles. If the article needs to be longer, consult the editorial board through the Editor-in-Chief for a decision.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Abstract</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              The abstract should be 150-200 words and unstructured. It should be adapted to the research context and should include a background, an understanding of the problem or issue to be addressed with a clear indication of a gap to be filled or a contribution to be made, a summary of methods, a summary of key results, and implications or recommendations from the study. We discourage starting the abstract immediately with the aim or objective.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Initial Submission Format</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Prepare your first manuscript draft for submission in the following style: Times New Roman, size = 12, spacing = 2. Keep space between paragraphs (at your convenience, between 6 and 12). Write your text in non-justified form throughout, including tables and references. The only text color needed in your manuscript is black, often recorded as "Automatic". Do not write anything in all caps except acronyms; otherwise, use sentence case. No bolding, italicizing, or underlining of text is allowed except for scientific names (genus and species). The only allowed text adjustment is in a table when it is too long to fit on a few pages or along the length of the table. Two options are available: reduce the text to 11 or 11.5 (no smaller) and use 1.5 spacing, or apply both if necessary. All pages of the original manuscript must be in portrait format.
            </p>
            <p className="text-[#374151] leading-relaxed mb-4">
              When a table, or rarely a figure, cannot fit on a portrait page, the authors will refer to it in the text but supply it either in landscape form at the end of the article or as a separate file during submission. All tables and figures, including their captions, will be supplied at the end of the article to be submitted—first list all the figures, then the tables after. Fit everything on a standard A4 page, using default margins (e.g., 1 inch or 2.54 cm on all four sides: top, bottom, left, and right) for Word 2016. For original papers, the articles must include Introduction, Methods, Results, Discussion, and Conclusions. Only second-level titles will be provided in Original Papers and Reviews. All the second-level titles will be italicized rather than numbered or underlined. The reference style for initial submission is APA style 7th edition (refer to https://apastyle.apa.org/) both in the text and for the list of references.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Supplementary Material, Open Resources, and Preprints</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Supplementary materials are encouraged as necessary and may constitute a substantial part of your work. Please supply them as needed or if recommended by the reviewers. Some supplementary materials may be prepared but not intended for publication; these should also be supplied during submission and tagged accordingly. However, reviewers and editors may suggest including them if they find them suitable for publication. Open data access is important; raw data can be shared on Figshare, Zenodo, or repositories such as Dryad. However, if important data are available as supplementary material, this may be more efficient for our journal. If such data have already been shared, this must be indicated in the submission. The same applies to preprints: if a preprint exists, this must be indicated. If it is not mentioned and is found, this can lead to rejection.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Submission</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              Submissions are accepted online only via a link on the journal website. There will be no solicited submissions. Submissions by email are not accepted. If there is a topic of interest, it may be proposed as a Special Issue to be advertised at the journal's discretion. By submitting to any of our journals, authors confirm that their article is not under consideration elsewhere for publication. The manuscript is either being submitted for the first time to our journals, or it has been decided and is being considered for another journal. Voluntary retraction of a paper under review is not acceptable; the editorial team may examine a written claim. If RSM journals begin charging a fee, retracting a paper under review may incur a retraction fee.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Permits and Ethical Compliance</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              All Original Articles and experimental research studies require endorsement from a research institution, academic institution, research permit-granting body, or research ethics committee. When a research permit or ethics approval number applies, it will be indicated in the initial submission. When the institution or other relevant body issues or authorizes research without documentation of approval, indicating the correct name of the endorsing or granting body is sufficient. Indeed, research conducted under a research institution is plausible, and some research studies endorsed by academic departments may not be associated with research permits. However, whenever a research permit or ethics approval is involved, please state it. It is also convenient to list more than one entity endorsing the research work. The author will be accountable for the accuracy and correctness of the information.
            </p>

            <h2 className="text-2xl font-bold text-[#111827] mt-10 mb-4">Research Impact Policy</h2>
            <p className="text-[#374151] leading-relaxed mb-4">
              This policy of the RSM journals aims to encourage researchers to value past research efforts that have not been recognized in formal scientific literature. Under this policy, researchers are encouraged to replicate research deemed important but never published, using the same methods or upgraded ones to achieve more significant results, with the intention of publishing them. If such is the case, this will also be part of the problem statement, and the past research will be cited as unpublished. The journals consider data from more than 6 years ago valid. This does not apply to data intentionally planned for long intervals, such as climate data or observations of changes in a scientific subject of interest over long intervals. However, any important and informative yet unpublished data from any period can be incorporated into review articles, where applicable, provided they have been critically analyzed and tailored to the research question under study.
            </p>

          </div>
        </div>
      </section>

      {/* Choose journal */}
      <section id="journals" className="bg-[#f7f8fa] border-t border-gray-200/60 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">Portfolio</span>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">Choose the right journal</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {jrnls.map(j => {
              const pubTypes: string[] = Array.isArray(j.publication_types) ? j.publication_types : []
              return (
                <div key={j.id} className="bg-white rounded-xl border border-gray-200/75 overflow-hidden">
                  <div className="h-16 flex items-center justify-center relative" style={{ backgroundColor: j.cover_color }}>
                    <span className="relative text-white font-bold text-sm">{j.short_name}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-[#111827] mb-1 leading-snug">{j.name}</h3>
                    <p className="text-xs text-[#9ca3af] mb-1">
                      {j.issn ? `ISSN ${j.issn}` : ''}
                      {j.issn && j.impact_factor ? ' · ' : ''}
                      {j.impact_factor ? `IF ${j.impact_factor}` : ''}
                      {j.frequency ? ` · ${j.frequency}` : ''}
                    </p>
                    {pubTypes.length > 0 && (
                      <p className="text-[11px] text-emerald-700 font-medium mb-2">{pubTypes.join(', ')}</p>
                    )}
                    <p className="text-xs text-[#6b7280] leading-relaxed line-clamp-3 mb-4">{j.scope}</p>
                    <Link href={`/journals/${j.slug}/submit`}
                      className="block text-center text-xs font-semibold text-white py-2 rounded-lg transition-colors"
                      style={{ backgroundColor: j.accent_color }}>
                      Submit to {j.short_name}
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
